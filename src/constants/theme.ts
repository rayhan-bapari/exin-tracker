import '@/global.css';

import { Platform } from 'react-native';

export const Brand = {
  primary: '#4648F6',
  primaryLight: '#5D61FF',
  primaryDark: '#3335D8',
  primarySoft: '#EEF0FF',
  income: '#16A34A',
  incomeSoft: '#DCFCE7',
  expense: '#EF4444',
  expenseSoft: '#FEE2E2',
  purple: '#7C3AED',
  purpleSoft: '#F3E8FF',
  warning: '#F59E0B',
  warningSoft: '#FEF3C7',
} as const;

export const Colors = {
  light: {
    text: '#111827',
    background: '#FFFFFF',
    backgroundElement: '#F6F7FB',
    backgroundSelected: '#EEF0FF',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    card: '#FFFFFF',
    primary: Brand.primary,
  },
  dark: {
    text: '#F9FAFB',
    background: '#0B0C14',
    backgroundElement: '#151726',
    backgroundSelected: '#1F223A',
    textSecondary: '#9CA3AF',
    border: '#262940',
    card: '#151726',
    primary: Brand.primaryLight,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
