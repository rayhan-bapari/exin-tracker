import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthInput } from '@/components/auth/auth-input';
import { Brand, Colors } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';

export default function ForgotPasswordScreen() {
  const isDark = useColorScheme() === 'dark';
  const theme = Colors[isDark ? 'dark' : 'light'];
  const { sendPasswordReset } = useAuth();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    setEmailError(undefined);
    setFormError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setEmailError('Email is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Enter a valid email address.');
      return;
    }

    setSubmitting(true);
    const { error } = await sendPasswordReset(trimmedEmail);
    setSubmitting(false);

    if (error) {
      setFormError(error);
      return;
    }

    setSent(true);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flexOne}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.topBar}>
            <Pressable
              onPress={() => (router.canGoBack() ? router.back() : router.replace('/(auth)/login'))}
              style={[styles.backBtn, { backgroundColor: theme.backgroundElement }]}
              accessibilityRole="button"
              accessibilityLabel="Go back">
              <Ionicons name="chevron-back" size={20} color={theme.text} />
            </Pressable>
          </View>

          {sent ? (
            <View style={styles.sentBlock}>
              <View style={[styles.iconBadge, { backgroundColor: Brand.primarySoft }]}>
                <Ionicons name="mail-open-outline" size={32} color={Brand.primary} />
              </View>
              <Text style={[styles.title, styles.centerText, { color: theme.text }]}>
                Check Your Email
              </Text>
              <Text style={[styles.subtitle, styles.centerText, { color: theme.textSecondary }]}>
                We sent a password reset link to{' '}
                <Text style={{ color: theme.text, fontWeight: '600' }}>{email.trim()}</Text>. Open
                it on this device to choose a new password.
              </Text>

              <Pressable
                onPress={() => router.replace('/(auth)/login')}
                style={({ pressed }) => [styles.primaryBtn, styles.fullWidth, pressed && styles.pressed]}>
                <Text style={styles.primaryBtnText}>Back to Sign In</Text>
              </Pressable>

              <Pressable
                onPress={() => setSent(false)}
                style={styles.resendBtn}
                hitSlop={10}>
                <Text style={styles.resendText}>Didn&apos;t receive it? Try again</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <View style={styles.header}>
                <View style={[styles.iconBadge, { backgroundColor: Brand.primarySoft }]}>
                  <Ionicons name="key-outline" size={28} color={Brand.primary} />
                </View>
                <Text style={[styles.title, { color: theme.text }]}>Forgot Password?</Text>
                <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                  Enter the email address associated with your account and we&apos;ll send you a
                  link to reset your password.
                </Text>
              </View>

              {formError ? (
                <View
                  style={[
                    styles.errorBanner,
                    { backgroundColor: isDark ? '#2C1519' : Brand.expenseSoft },
                  ]}>
                  <Ionicons name="alert-circle" size={18} color={Brand.expense} />
                  <Text style={styles.errorBannerText}>{formError}</Text>
                </View>
              ) : null}

              <AuthInput
                label="Email Address"
                icon="mail-outline"
                placeholder="you@example.com"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (emailError) setEmailError(undefined);
                }}
                error={emailError}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="emailAddress"
              />

              <Pressable
                onPress={handleReset}
                disabled={submitting}
                style={({ pressed }) => [
                  styles.primaryBtn,
                  styles.submitSpacer,
                  pressed && styles.pressed,
                  submitting && styles.btnDisabled,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Send Reset Link">
                {submitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.primaryBtnText}>Send Reset Link</Text>
                )}
              </Pressable>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flexOne: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 28,
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  topBar: {
    paddingTop: 8,
    marginBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    marginBottom: 26,
  },
  iconBadge: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14.5,
    lineHeight: 22,
  },
  centerText: {
    textAlign: 'center',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorBannerText: {
    flex: 1,
    color: Brand.expense,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  submitSpacer: {
    marginTop: 8,
  },
  primaryBtn: {
    height: 54,
    borderRadius: 15,
    backgroundColor: Brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Brand.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
  },
  fullWidth: {
    width: '100%',
    marginTop: 24,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  btnDisabled: {
    opacity: 0.65,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  sentBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  resendBtn: {
    marginTop: 18,
  },
  resendText: {
    color: Brand.primary,
    fontSize: 14,
    fontWeight: '600',
  },
});
