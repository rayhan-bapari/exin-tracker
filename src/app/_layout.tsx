import { DarkTheme, DefaultTheme, Stack, ThemeProvider, router, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { AuthProvider, useAuth } from '@/context/auth-context';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { session, isLoading, isRecoveryMode } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (isLoading) return;

    const routeSegments: string[] = segments;
    const firstSegment = routeSegments[0];
    const inAppGroup = firstSegment === '(app)';
    const inResetPassword = firstSegment === '(auth)' && routeSegments[1] === 'reset-password';

    if (session && !isRecoveryMode && !inAppGroup && !inResetPassword) {
      router.replace('/(app)');
    } else if (!session && inAppGroup) {
      router.replace('/(auth)/login');
    }
  }, [session, isLoading, isRecoveryMode, segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(app)" />
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <AnimatedSplashOverlay />
        <RootNavigator />
      </AuthProvider>
    </ThemeProvider>
  );
}
