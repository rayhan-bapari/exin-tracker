import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand, Colors } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';

export default function DashboardScreen() {
  const isDark = useColorScheme() === 'dark';
  const theme = Colors[isDark ? 'dark' : 'light'];
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ||
    (user?.user_metadata?.name as string | undefined) ||
    user?.email?.split('@')[0] ||
    'User';

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    setSigningOut(false);
  };

  const quickActions = [
    { icon: 'add-circle-outline' as const, label: 'Income' },
    { icon: 'remove-circle-outline' as const, label: 'Expense' },
    { icon: 'wallet-outline' as const, label: 'Savings' },
    { icon: 'pie-chart-outline' as const, label: 'Reports' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Royal Indigo Balance Header */}
        <LinearGradient
          colors={['#6265FF', '#4648F6', '#3739DC']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}>
          <SafeAreaView edges={['top']}>
            <View style={styles.topRow}>
              <View style={styles.avatarCircle}>
                <Ionicons name="person" size={20} color={Brand.primary} />
              </View>
              <View style={styles.greetingCenter}>
                <Text style={styles.greetingSmall}>Good Day!</Text>
                <Text style={styles.greetingName} numberOfLines={1}>
                  {displayName}
                </Text>
              </View>
              <Pressable
                onPress={handleSignOut}
                disabled={signingOut}
                style={styles.iconBtn}
                accessibilityRole="button"
                accessibilityLabel="Sign Out">
                {signingOut ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
                )}
              </Pressable>
            </View>

            <View style={styles.balanceBlock}>
              <Text style={styles.balanceLabel}>Account Balance</Text>
              <Text style={styles.balanceAmount}>$ 0.00</Text>
              <Text style={styles.emailSub}>{user?.email}</Text>
            </View>

            <View style={styles.actionRow}>
              <Pressable style={styles.headerActionBtn}>
                <Ionicons name="arrow-down-outline" size={16} color="#FFFFFF" />
                <Text style={styles.headerActionText}>Add Income</Text>
              </Pressable>
              <Pressable style={styles.headerActionBtn}>
                <Ionicons name="arrow-up-outline" size={16} color="#FFFFFF" />
                <Text style={styles.headerActionText}>Add Expense</Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </LinearGradient>

        {/* Body */}
        <View style={styles.body}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
          <View style={styles.quickGrid}>
            {quickActions.map((item) => (
              <Pressable
                key={item.label}
                style={[
                  styles.quickTile,
                  { backgroundColor: isDark ? '#1B1E36' : Brand.primarySoft },
                ]}>
                <Ionicons name={item.icon} size={22} color={Brand.primary} />
                <Text style={[styles.quickLabel, { color: theme.text }]}>{item.label}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Transactions</Text>
          <View
            style={[
              styles.emptyCard,
              {
                backgroundColor: isDark ? '#151726' : '#F8F9FC',
                borderColor: theme.border,
              },
            ]}>
            <View style={[styles.emptyIcon, { backgroundColor: Brand.primarySoft }]}>
              <Ionicons name="receipt-outline" size={24} color={Brand.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No transactions yet</Text>
            <Text style={[styles.emptySub, { color: theme.textSecondary }]}>
              You&apos;re signed in! Next we&apos;ll build your Supabase transactions table,
              categories, and analytics dashboard.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  headerGradient: {
    paddingHorizontal: 22,
    paddingBottom: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 24,
  },
  avatarCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greetingCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  greetingSmall: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12.5,
  },
  greetingName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceBlock: {
    marginBottom: 22,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 13.5,
    marginBottom: 4,
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  emailSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
    marginTop: 4,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  headerActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 13,
    borderRadius: 14,
  },
  headerActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  body: {
    paddingHorizontal: 22,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 14,
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 26,
  },
  quickTile: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
  },
  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
  },
});
