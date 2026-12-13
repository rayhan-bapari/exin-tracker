import { Session, User } from '@supabase/supabase-js';
import { makeRedirectUri } from 'expo-auth-session';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { isSupabaseConfigured, supabase } from '@/lib/supabase';

WebBrowser.maybeCompleteAuthSession();

interface AuthActionResult {
  error?: string;
  needsEmailConfirmation?: boolean;
}

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  isConfigured: boolean;
  isRecoveryMode: boolean;
  signInWithEmail: (email: string, password: string) => Promise<AuthActionResult>;
  signUpWithEmail: (params: {
    fullName: string;
    email: string;
    password: string;
  }) => Promise<AuthActionResult>;
  signInWithGoogle: () => Promise<AuthActionResult>;
  sendPasswordReset: (email: string) => Promise<AuthActionResult>;
  updatePassword: (newPassword: string) => Promise<AuthActionResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function extractAuthParamsFromUrl(url: string) {
  const params: Record<string, string> = {};
  const [withoutHash, hashPart] = url.split('#');
  const queryPart = withoutHash.includes('?') ? withoutHash.split('?')[1] : '';

  const parseSegment = (segment: string) => {
    if (!segment) return;
    for (const pair of segment.split('&')) {
      const [rawKey, rawVal] = pair.split('=');
      if (rawKey) {
        params[decodeURIComponent(rawKey)] = decodeURIComponent(rawVal ?? '');
      }
    }
  };

  parseSegment(queryPart);
  parseSegment(hashPart ?? '');
  return params;
}

async function createSessionFromUrl(url: string): Promise<{ isRecovery: boolean; error?: string }> {
  const params = extractAuthParamsFromUrl(url);
  const isRecovery = params.type === 'recovery' || url.includes('reset-password');

  if (params.error_description || params.error) {
    return {
      isRecovery,
      error: params.error_description || params.error,
    };
  }

  if (params.code) {
    const { error } = await supabase.auth.exchangeCodeForSession(params.code);
    if (error) return { isRecovery, error: error.message };
    return { isRecovery };
  }

  if (params.access_token && params.refresh_token) {
    const { error } = await supabase.auth.setSession({
      access_token: params.access_token,
      refresh_token: params.refresh_token,
    });
    if (error) return { isRecovery, error: error.message };
    return { isRecovery };
  }

  return { isRecovery };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [isRecoveryMode, setIsRecoveryMode] = useState(false);

  const handleIncomingUrl = useCallback(async (url: string | null) => {
    if (!url || !isSupabaseConfigured) return;
    if (!url.includes('auth/callback') && !url.includes('reset-password')) return;

    const { isRecovery, error } = await createSessionFromUrl(url);
    if (!error && isRecovery) {
      setIsRecoveryMode(true);
      router.replace('/(auth)/reset-password');
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (mounted) {
          setSession(data.session ?? null);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setIsLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession ?? null);
      if (event === 'PASSWORD_RECOVERY') {
        setIsRecoveryMode(true);
        router.replace('/(auth)/reset-password');
      } else if (event === 'SIGNED_OUT') {
        setIsRecoveryMode(false);
      }
    });

    Linking.getInitialURL().then((initialUrl) => {
      handleIncomingUrl(initialUrl);
    });

    const urlSub = Linking.addEventListener('url', ({ url }) => {
      handleIncomingUrl(url);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
      urlSub.remove();
    };
  }, [handleIncomingUrl]);

  const ensureConfigured = (): AuthActionResult | null => {
    if (!isSupabaseConfigured) {
      return {
        error:
          'Supabase is not configured yet. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to your .env file (or GitHub Secrets for APK builds).',
      };
    }
    return null;
  };

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      const configError = ensureConfigured();
      if (configError) return configError;

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) return { error: error.message };
      return {};
    },
    []
  );

  const signUpWithEmail = useCallback(
    async ({
      fullName,
      email,
      password,
    }: {
      fullName: string;
      email: string;
      password: string;
    }): Promise<AuthActionResult> => {
      const configError = ensureConfigured();
      if (configError) return configError;

      const redirectTo = makeRedirectUri({
        scheme: 'exintracker',
        path: 'auth/callback',
      });

      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          emailRedirectTo: redirectTo,
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (error) return { error: error.message };

      const needsEmailConfirmation = !data.session;
      return { needsEmailConfirmation };
    },
    []
  );

  const signInWithGoogle = useCallback(async (): Promise<AuthActionResult> => {
    const configError = ensureConfigured();
    if (configError) return configError;

    const redirectTo = makeRedirectUri({
      scheme: 'exintracker',
      path: 'auth/callback',
    });

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        skipBrowserRedirect: Platform.OS !== 'web',
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    });

    if (error) return { error: error.message };
    if (Platform.OS === 'web') return {};

    if (!data?.url) {
      return { error: 'Unable to start Google sign-in flow.' };
    }

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);

    if (result.type === 'cancel' || result.type === 'dismiss') {
      return { error: 'Google sign-in was cancelled.' };
    }

    if (result.type === 'success' && result.url) {
      const { error: sessionError } = await createSessionFromUrl(result.url);
      if (sessionError) return { error: sessionError };
      return {};
    }

    return { error: 'Google sign-in did not complete. Please try again.' };
  }, []);

  const sendPasswordReset = useCallback(async (email: string): Promise<AuthActionResult> => {
    const configError = ensureConfigured();
    if (configError) return configError;

    const redirectTo = makeRedirectUri({
      scheme: 'exintracker',
      path: 'auth/reset-password',
    });

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo,
    });

    if (error) return { error: error.message };
    return {};
  }, []);

  const updatePassword = useCallback(async (newPassword: string): Promise<AuthActionResult> => {
    const configError = ensureConfigured();
    if (configError) return configError;

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) return { error: error.message };
    setIsRecoveryMode(false);
    return {};
  }, []);

  const signOut = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setSession(null);
      return;
    }
    await supabase.auth.signOut();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        isLoading,
        isConfigured: isSupabaseConfigured,
        isRecoveryMode,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        sendPasswordReset,
        updatePassword,
        signOut,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
