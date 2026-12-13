import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Brand } from '@/constants/theme';

export type WelcomeSlideVariant = 'overview' | 'analytics' | 'budgets' | 'sync';

interface PhoneMockupPreviewProps {
  variant: WelcomeSlideVariant;
  isDark?: boolean;
}

export function PhoneMockupPreview({ variant, isDark = false }: PhoneMockupPreviewProps) {
  const { width } = useWindowDimensions();
  const phoneWidth = Math.min(Math.max(width * 0.62, 224), 268);
  const phoneHeight = Math.round(phoneWidth * 1.42);
  const fadeTarget = isDark ? '#0B0C14' : '#FFFFFF';
  const fadeMid = isDark ? 'rgba(11, 12, 20, 0.88)' : 'rgba(255, 255, 255, 0.90)';
  const fadeTransparent = isDark ? 'rgba(11, 12, 20, 0)' : 'rgba(255, 255, 255, 0)';

  return (
    <View style={[styles.wrapper, { height: phoneHeight + 16 }]}>
      {/* Phone Frame */}
      <View
        style={[
          styles.phoneBezel,
          {
            width: phoneWidth,
            height: phoneHeight,
            borderColor: isDark ? '#2D3047' : '#18181B',
            backgroundColor: isDark ? '#151726' : '#FFFFFF',
          },
        ]}>
        {/* Phone Screen Content */}
        <View style={[styles.phoneScreen, { backgroundColor: isDark ? '#111320' : '#FFFFFF' }]}>
          {variant === 'overview' && <OverviewScreen isDark={isDark} />}
          {variant === 'analytics' && <AnalyticsScreen isDark={isDark} />}
          {variant === 'budgets' && <BudgetsScreen isDark={isDark} />}
          {variant === 'sync' && <SyncScreen isDark={isDark} />}

          {/* Soft Fade-out at Bottom of Phone */}
          <LinearGradient
            colors={[fadeTransparent, fadeMid, fadeTarget]}
            locations={[0, 0.58, 1]}
            style={styles.bottomFade}
            pointerEvents="none"
          />
        </View>
      </View>

      {/* Floating Overlapping Insight Card */}
      <View
        style={[
          styles.floatingCard,
          {
            width: Math.min(phoneWidth * 0.94, 246),
            right: Math.max((width - phoneWidth) * 0.12, 6),
            backgroundColor: isDark ? '#1A1D31' : '#FFFFFF',
            borderColor: isDark ? '#2B2F4A' : '#F1F2F7',
          },
        ]}>
        {variant === 'overview' && <OverviewFloatingCard isDark={isDark} />}
        {variant === 'analytics' && <AnalyticsFloatingCard isDark={isDark} />}
        {variant === 'budgets' && <BudgetsFloatingCard isDark={isDark} />}
        {variant === 'sync' && <SyncFloatingCard isDark={isDark} />}
      </View>
    </View>
  );
}

function StatusBarHeader() {
  return (
    <View style={styles.statusBar}>
      <Text style={styles.statusTime}>9:41</Text>
      <View style={styles.dynamicIsland} />
      <View style={styles.statusIcons}>
        <Ionicons name="cellular" size={9} color="#FFFFFF" />
        <Ionicons name="wifi" size={9} color="#FFFFFF" />
        <View style={styles.batteryPill}>
          <Text style={styles.batteryText}>80</Text>
        </View>
      </View>
    </View>
  );
}

function OverviewScreen({ isDark }: { isDark: boolean }) {
  const quickActions = [
    { icon: 'add' as const, label: 'Income' },
    { icon: 'receipt-outline' as const, label: 'Bills' },
    { icon: 'wallet-outline' as const, label: 'Savings' },
    { icon: 'card-outline' as const, label: 'Cards' },
  ];

  return (
    <View style={styles.screenFill}>
      <LinearGradient
        colors={['#6265FF', '#4648F6', '#3739DC']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroHeader}>
        <StatusBarHeader />

        {/* Profile & Bell Row */}
        <View style={styles.profileRow}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={13} color="#4648F6" />
          </View>
          <View style={styles.greetingCenter}>
            <Text style={styles.greetingSmall}>Good Day!</Text>
            <Text style={styles.greetingName}>Alex Morgan</Text>
          </View>
          <View style={styles.bellButton}>
            <Ionicons name="notifications-outline" size={12} color="#FFFFFF" />
            <View style={styles.bellDot} />
          </View>
        </View>

        {/* Balance */}
        <View style={styles.balanceSection}>
          <View style={styles.balanceLabelRow}>
            <Text style={styles.balanceLabel}>Account Balance</Text>
            <Ionicons name="eye-outline" size={10} color="rgba(255,255,255,0.85)" />
          </View>
          <Text style={styles.balanceValue}>$ 12,540.00</Text>
          <Text style={styles.accountNo}>Wallet •••• 3569</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.headerActions}>
          <View style={styles.headerActionBtn}>
            <Ionicons name="arrow-down-outline" size={10} color="#FFFFFF" />
            <Text style={styles.headerActionText}>Add Income</Text>
          </View>
          <View style={styles.headerActionBtn}>
            <Ionicons name="arrow-up-outline" size={10} color="#FFFFFF" />
            <Text style={styles.headerActionText}>Add Expense</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Body below Header */}
      <View style={styles.phoneBody}>
        <View
          style={[
            styles.miniBanner,
            { backgroundColor: isDark ? '#1B1E32' : '#F8F9FD' },
          ]}>
          <View style={styles.warningBadge}>
            <Ionicons name="sparkles" size={11} color="#F59E0B" />
          </View>
          <View style={styles.flexOne}>
            <Text style={[styles.miniBannerTitle, { color: isDark ? '#F3F4F6' : '#111827' }]}>
              Smart Summary
            </Text>
            <Text style={styles.miniBannerSub} numberOfLines={1}>
              Monthly savings up by 18%
            </Text>
          </View>
        </View>

        <Text style={[styles.quickTitle, { color: isDark ? '#E5E7EB' : '#111827' }]}>
          Quick Actions
        </Text>
        <View style={styles.quickGrid}>
          {quickActions.map((item) => (
            <View
              key={item.label}
              style={[
                styles.quickTile,
                { backgroundColor: isDark ? '#1E213A' : Brand.primarySoft },
              ]}>
              <Ionicons name={item.icon} size={13} color={Brand.primary} />
              <Text
                style={[styles.quickLabel, { color: isDark ? '#D1D5DB' : '#374151' }]}
                numberOfLines={1}>
                {item.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function OverviewFloatingCard({ isDark }: { isDark: boolean }) {
  return (
    <View>
      <View style={styles.floatRow}>
        <View style={[styles.floatIconBox, { backgroundColor: Brand.incomeSoft }]}>
          <Ionicons name="cash-outline" size={15} color={Brand.income} />
        </View>
        <View style={styles.flexOne}>
          <Text style={[styles.floatTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Income
          </Text>
          <Text style={styles.floatSub} numberOfLines={1}>
            $750.00 more than last month
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={13} color="#9CA3AF" />
      </View>

      <View
        style={[
          styles.floatDivider,
          { backgroundColor: isDark ? '#282C45' : '#F1F2F7' },
        ]}
      />

      <View style={styles.floatRow}>
        <View style={[styles.floatIconBox, { backgroundColor: Brand.purpleSoft }]}>
          <Ionicons name="receipt-outline" size={15} color={Brand.purple} />
        </View>
        <View style={styles.flexOne}>
          <Text style={[styles.floatTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Bills &amp; Utilities
          </Text>
          <Text style={styles.floatSub} numberOfLines={1}>
            14 bills tracked this month
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={13} color="#9CA3AF" />
      </View>
    </View>
  );
}

function AnalyticsScreen({ isDark }: { isDark: boolean }) {
  const bars = [
    { label: 'M', inc: 42, exp: 22 },
    { label: 'T', inc: 58, exp: 34 },
    { label: 'W', inc: 36, exp: 26 },
    { label: 'T', inc: 68, exp: 30 },
    { label: 'F', inc: 54, exp: 20 },
    { label: 'S', inc: 48, exp: 28 },
  ];

  return (
    <View style={styles.screenFill}>
      <LinearGradient
        colors={['#6265FF', '#4648F6', '#3739DC']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroHeader}>
        <StatusBarHeader />
        <Text style={styles.slideHeaderTag}>Cashflow Analytics</Text>
        <Text style={styles.balanceValue}>+$ 2,930.00</Text>
        <View style={styles.metricPillRow}>
          <View style={styles.metricPill}>
            <View style={[styles.metricDot, { backgroundColor: '#4ADE80' }]} />
            <Text style={styles.metricPillText}>In $4,850</Text>
          </View>
          <View style={styles.metricPill}>
            <View style={[styles.metricDot, { backgroundColor: '#FCA5A5' }]} />
            <Text style={styles.metricPillText}>Out $1,920</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.phoneBody}>
        <Text style={[styles.quickTitle, { color: isDark ? '#E5E7EB' : '#111827' }]}>
          Weekly Breakdown
        </Text>
        <View style={styles.chartRow}>
          {bars.map((b, idx) => (
            <View key={`${b.label}-${idx}`} style={styles.chartCol}>
              <View style={styles.chartBarPair}>
                <View style={[styles.barInc, { height: b.inc }]} />
                <View style={[styles.barExp, { height: b.exp }]} />
              </View>
              <Text style={styles.chartDay}>{b.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function AnalyticsFloatingCard({ isDark }: { isDark: boolean }) {
  return (
    <View>
      <View style={styles.floatRow}>
        <View style={[styles.floatIconBox, { backgroundColor: Brand.incomeSoft }]}>
          <Ionicons name="arrow-down" size={14} color={Brand.income} />
        </View>
        <View style={styles.flexOne}>
          <Text style={[styles.floatTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Salary Deposit
          </Text>
          <Text style={styles.floatSub}>Today • Income</Text>
        </View>
        <Text style={[styles.amountPositive]}>+$3,200</Text>
      </View>

      <View
        style={[
          styles.floatDivider,
          { backgroundColor: isDark ? '#282C45' : '#F1F2F7' },
        ]}
      />

      <View style={styles.floatRow}>
        <View style={[styles.floatIconBox, { backgroundColor: Brand.expenseSoft }]}>
          <Ionicons name="arrow-up" size={14} color={Brand.expense} />
        </View>
        <View style={styles.flexOne}>
          <Text style={[styles.floatTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Groceries
          </Text>
          <Text style={styles.floatSub}>Today • Expense</Text>
        </View>
        <Text style={[styles.amountNegative]}>-$64.50</Text>
      </View>
    </View>
  );
}

function BudgetsScreen({ isDark }: { isDark: boolean }) {
  return (
    <View style={styles.screenFill}>
      <LinearGradient
        colors={['#6265FF', '#4648F6', '#3739DC']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroHeader}>
        <StatusBarHeader />
        <Text style={styles.slideHeaderTag}>Monthly Savings Goal</Text>
        <Text style={styles.balanceValue}>$ 8,400</Text>
        <Text style={styles.accountNo}>84% of $10,000 target reached</Text>
        <View style={styles.goalTrack}>
          <View style={[styles.goalFill, { width: '84%' }]} />
        </View>
      </LinearGradient>

      <View style={styles.phoneBody}>
        <Text style={[styles.quickTitle, { color: isDark ? '#E5E7EB' : '#111827' }]}>
          Active Budgets
        </Text>
        <View style={styles.budgetItem}>
          <View style={styles.budgetRow}>
            <Text style={[styles.budgetName, { color: isDark ? '#E5E7EB' : '#374151' }]}>
              Food &amp; Dining
            </Text>
            <Text style={styles.budgetPct}>42%</Text>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: isDark ? '#232642' : '#EEF0FF' }]}>
            <View style={[styles.progressBar, { width: '42%', backgroundColor: Brand.primary }]} />
          </View>
        </View>
      </View>
    </View>
  );
}

function BudgetsFloatingCard({ isDark }: { isDark: boolean }) {
  return (
    <View>
      <View style={styles.floatRow}>
        <View style={[styles.floatIconBox, { backgroundColor: Brand.primarySoft }]}>
          <Ionicons name="shield-checkmark-outline" size={15} color={Brand.primary} />
        </View>
        <View style={styles.flexOne}>
          <Text style={[styles.floatTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Emergency Fund
          </Text>
          <Text style={styles.floatSub}>On track • +$450 / month</Text>
        </View>
        <Ionicons name="chevron-forward" size={13} color="#9CA3AF" />
      </View>

      <View
        style={[
          styles.floatDivider,
          { backgroundColor: isDark ? '#282C45' : '#F1F2F7' },
        ]}
      />

      <View style={styles.floatRow}>
        <View style={[styles.floatIconBox, { backgroundColor: Brand.warningSoft }]}>
          <Ionicons name="pie-chart-outline" size={15} color={Brand.warning} />
        </View>
        <View style={styles.flexOne}>
          <Text style={[styles.floatTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Monthly Budget
          </Text>
          <Text style={styles.floatSub}>$620 remaining safely</Text>
        </View>
        <Ionicons name="chevron-forward" size={13} color="#9CA3AF" />
      </View>
    </View>
  );
}

function SyncScreen({ isDark }: { isDark: boolean }) {
  return (
    <View style={styles.screenFill}>
      <LinearGradient
        colors={['#6265FF', '#4648F6', '#3739DC']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.heroHeader, styles.syncHeaderCenter]}>
        <StatusBarHeader />
        <View style={styles.brandBadgeWrap}>
          <Image
            source={require('@/assets/images/icon.png')}
            style={styles.brandIconImg}
            contentFit="cover"
          />
        </View>
        <Text style={styles.syncTitle}>ExIn Cloud Sync</Text>
        <Text style={styles.syncSubtitle}>Encrypted &amp; backed up in real time</Text>
      </LinearGradient>

      <View style={styles.phoneBody}>
        <View
          style={[
            styles.miniBanner,
            { backgroundColor: isDark ? '#1B1E32' : '#F8F9FD' },
          ]}>
          <View style={[styles.warningBadge, { backgroundColor: Brand.incomeSoft }]}>
            <Ionicons name="cloud-done" size={11} color={Brand.income} />
          </View>
          <View style={styles.flexOne}>
            <Text style={[styles.miniBannerTitle, { color: isDark ? '#F3F4F6' : '#111827' }]}>
              Multi-Device Ready
            </Text>
            <Text style={styles.miniBannerSub}>iOS, Android &amp; Web</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function SyncFloatingCard({ isDark }: { isDark: boolean }) {
  return (
    <View>
      <View style={styles.floatRow}>
        <View style={[styles.floatIconBox, { backgroundColor: Brand.primarySoft }]}>
          <Ionicons name="mail-outline" size={15} color={Brand.primary} />
        </View>
        <View style={styles.flexOne}>
          <Text style={[styles.floatTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Email &amp; Password
          </Text>
          <Text style={styles.floatSub}>Custom sign up &amp; recovery</Text>
        </View>
        <Ionicons name="checkmark-circle" size={15} color={Brand.income} />
      </View>

      <View
        style={[
          styles.floatDivider,
          { backgroundColor: isDark ? '#282C45' : '#F1F2F7' },
        ]}
      />

      <View style={styles.floatRow}>
        <View style={[styles.floatIconBox, { backgroundColor: '#FEE2E2' }]}>
          <Ionicons name="logo-google" size={14} color="#EA4335" />
        </View>
        <View style={styles.flexOne}>
          <Text style={[styles.floatTitle, { color: isDark ? '#F9FAFB' : '#111827' }]}>
            Google Sign-In
          </Text>
          <Text style={styles.floatSub}>One-tap secure access</Text>
        </View>
        <Ionicons name="checkmark-circle" size={15} color={Brand.income} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  phoneBezel: {
    borderRadius: 34,
    borderWidth: 6,
    overflow: 'hidden',
    shadowColor: '#2E3192',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.14,
    shadowRadius: 28,
    elevation: 10,
  },
  phoneScreen: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  screenFill: {
    flex: 1,
  },
  heroHeader: {
    paddingTop: 8,
    paddingHorizontal: 14,
    paddingBottom: 14,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    width: '100%',
  },
  statusTime: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  dynamicIsland: {
    width: 48,
    height: 12,
    borderRadius: 999,
    backgroundColor: '#0F1016',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  batteryPill: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 3,
    paddingHorizontal: 3,
    paddingVertical: 0.5,
  },
  batteryText: {
    fontSize: 7,
    fontWeight: '800',
    color: '#18181B',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  avatarCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greetingCenter: {
    alignItems: 'center',
  },
  greetingSmall: {
    color: 'rgba(255,255,255,0.78)',
    fontSize: 8,
    fontWeight: '500',
  },
  greetingName: {
    color: '#FFFFFF',
    fontSize: 10.5,
    fontWeight: '700',
  },
  bellButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 5,
    right: 6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FF4D4F',
  },
  balanceSection: {
    marginBottom: 10,
  },
  balanceLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 9,
    fontWeight: '500',
  },
  balanceValue: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  accountNo: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 8.5,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 8,
    paddingVertical: 7,
  },
  headerActionText: {
    color: '#FFFFFF',
    fontSize: 8.5,
    fontWeight: '600',
  },
  phoneBody: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  miniBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    borderRadius: 10,
    marginBottom: 10,
  },
  warningBadge: {
    width: 22,
    height: 22,
    borderRadius: 8,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniBannerTitle: {
    fontSize: 9.5,
    fontWeight: '700',
  },
  miniBannerSub: {
    fontSize: 8,
    color: '#9CA3AF',
    marginTop: 1,
  },
  quickTitle: {
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 8,
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 6,
  },
  quickTile: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  quickLabel: {
    fontSize: 7.5,
    fontWeight: '600',
  },
  bottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 92,
  },
  floatingCard: {
    position: 'absolute',
    bottom: 44,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 11,
    shadowColor: '#1E1F4B',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 12,
  },
  floatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  floatIconBox: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatTitle: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  floatSub: {
    fontSize: 9.5,
    color: '#6B7280',
    marginTop: 1,
  },
  floatDivider: {
    height: 1,
    marginVertical: 9,
  },
  flexOne: {
    flex: 1,
  },
  slideHeaderTag: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 9.5,
    fontWeight: '600',
    marginBottom: 4,
  },
  metricPillRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  metricPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  metricDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  metricPillText: {
    color: '#FFFFFF',
    fontSize: 8.5,
    fontWeight: '600',
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 82,
    paddingTop: 6,
  },
  chartCol: {
    alignItems: 'center',
    gap: 4,
  },
  chartBarPair: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  barInc: {
    width: 7,
    borderRadius: 4,
    backgroundColor: Brand.primary,
  },
  barExp: {
    width: 7,
    borderRadius: 4,
    backgroundColor: '#C7CAFF',
  },
  chartDay: {
    fontSize: 8,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  amountPositive: {
    fontSize: 11,
    fontWeight: '700',
    color: Brand.income,
  },
  amountNegative: {
    fontSize: 11,
    fontWeight: '700',
    color: Brand.expense,
  },
  goalTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.22)',
    marginTop: 10,
    overflow: 'hidden',
  },
  goalFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#4ADE80',
  },
  budgetItem: {
    gap: 5,
  },
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  budgetName: {
    fontSize: 9.5,
    fontWeight: '600',
  },
  budgetPct: {
    fontSize: 9.5,
    fontWeight: '700',
    color: Brand.primary,
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 999,
  },
  syncHeaderCenter: {
    alignItems: 'center',
    paddingBottom: 18,
  },
  brandBadgeWrap: {
    width: 54,
    height: 54,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
    marginTop: 4,
    marginBottom: 8,
  },
  brandIconImg: {
    width: '100%',
    height: '100%',
  },
  syncTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  syncSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 8.5,
    marginTop: 2,
  },
});
