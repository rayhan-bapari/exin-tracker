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

export default function ResetPasswordScreen() {
  const isDark = useColorScheme() === 'dark';
  const theme = Colors[isDark ? 'dark' : 'light'];
  const { updatePassword } = useAuth();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [confirmError, setConfirmError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleUpdatePassword = async () => {
    setPasswordError(undefined);
    setConfirmError(undefined);
    setFormError(null);

    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      return;
    }

    if (confirmPassword !== password) {
      setConfirmError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const { error } = await updatePassword(password);
    setSubmitting(false);

    if (error) {
      setFormError(error);
      return;
    }

    router.replace('/(app)');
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
          <View style={styles.header}>
            <View style={[styles.iconBadge, { backgroundColor: Brand.primarySoft }]}>
              <Ionicons name="lock-open-outline" size={28} color={Brand.primary} />
            </View>
            <Text style={[styles.title, { color: theme.text }]}>Set New Password</Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              Choose a strong new password for your ExIn Tracker account.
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
            label="New Password"
            icon="lock-closed-outline"
            placeholder="At least 6 characters"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (passwordError) setPasswordError(undefined);
            }}
            error={passwordError}
            isPassword
            autoCapitalize="none"
            textContentType="newPassword"
          />

          <AuthInput
            label="Confirm New Password"
            icon="shield-checkmark-outline"
            placeholder="Re-enter your new password"
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              if (confirmError) setConfirmError(undefined);
            }}
            error={confirmError}
            isPassword
            autoCapitalize="none"
            textContentType="newPassword"
          />

          <Pressable
            onPress={handleUpdatePassword}
            disabled={submitting}
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && styles.pressed,
              submitting && styles.btnDisabled,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Update Password">
            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryBtnText}>Update Password</Text>
            )}
          </Pressable>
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
    paddingTop: 32,
    paddingBottom: 28,
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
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
  primaryBtn: {
    height: 54,
    borderRadius: 15,
    backgroundColor: Brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: Brand.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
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
});
