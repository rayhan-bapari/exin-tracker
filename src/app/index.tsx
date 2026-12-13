import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  PhoneMockupPreview,
  WelcomeSlideVariant,
} from '@/components/welcome/phone-mockup-preview';
import { Brand, Colors } from '@/constants/theme';

interface WelcomeSlide {
  id: string;
  variant: WelcomeSlideVariant;
  title: string;
  subtitle: string;
}

const SLIDES: WelcomeSlide[] = [
  {
    id: 'overview',
    variant: 'overview',
    title: 'Manage and Organize Your\nFinance',
    subtitle: 'Track your personal income and expenses effortlessly, save smarter, and stay in control.',
  },
  {
    id: 'analytics',
    variant: 'analytics',
    title: 'Track Every Income &\nExpense',
    subtitle: 'Log daily transactions in seconds and visualize your cashflow with clear insights.',
  },
  {
    id: 'budgets',
    variant: 'budgets',
    title: 'Set Budgets and Grow\nYour Savings',
    subtitle: 'Plan monthly limits, monitor recurring bills, and reach your financial goals faster.',
  },
  {
    id: 'sync',
    variant: 'sync',
    title: 'Synced Securely Across\nAll Devices',
    subtitle: 'Sign in with Email or Google to keep your financial records safely backed up in the cloud.',
  },
];

export default function WelcomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const theme = Colors[isDark ? 'dark' : 'light'];
  const { width } = useWindowDimensions();
  const flatListRef = useRef<FlatList<WelcomeSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / width);
      if (index >= 0 && index < SLIDES.length) {
        setActiveIndex(index);
      }
    },
    [width]
  );

  const handleDotPress = useCallback(
    (index: number) => {
      setActiveIndex(index);
      flatListRef.current?.scrollToOffset({ offset: index * width, animated: true });
    },
    [width]
  );

  const handleGetStarted = useCallback(() => {
    router.push('/(auth)/login');
  }, []);

  const renderSlide = useCallback(
    ({ item }: { item: WelcomeSlide }) => (
      <View style={[styles.slide, { width }]}>
        <View style={styles.mockupContainer}>
          <PhoneMockupPreview variant={item.variant} isDark={isDark} />
        </View>

        <View style={styles.textBlock}>
          <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            {item.subtitle}
          </Text>
        </View>
      </View>
    ),
    [isDark, theme.text, theme.textSecondary, width]
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      <View style={styles.carouselSection}>
        <FlatList
          ref={flatListRef}
          data={SLIDES}
          keyExtractor={(item) => item.id}
          renderItem={renderSlide}
          horizontal
          pagingEnabled
          bounces={false}
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
        />
      </View>

      <View style={styles.footer}>
        {/* Pagination Dots */}
        <View style={styles.dotsRow} accessibilityRole="tablist">
          {SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <Pressable
                key={slide.id}
                onPress={() => handleDotPress(index)}
                hitSlop={10}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={`Slide ${index + 1} of ${SLIDES.length}`}>
                <View
                  style={[
                    styles.dot,
                    isActive
                      ? styles.dotActive
                      : { backgroundColor: isDark ? '#343852' : '#D5D8E2' },
                  ]}
                />
              </Pressable>
            );
          })}
        </View>

        {/* Primary CTA */}
        <Pressable
          onPress={handleGetStarted}
          style={({ pressed }) => [
            styles.ctaButton,
            pressed && styles.ctaButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Get Started">
          <Text style={styles.ctaText}>Get Started</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  carouselSection: {
    flex: 1,
    justifyContent: 'center',
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  mockupContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  textBlock: {
    alignItems: 'center',
    maxWidth: 340,
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 32,
    letterSpacing: -0.4,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14.5,
    lineHeight: 22,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 8,
    alignItems: 'center',
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 999,
  },
  dotActive: {
    width: 20,
    backgroundColor: Brand.primary,
  },
  ctaButton: {
    width: '100%',
    height: 56,
    borderRadius: 16,
    backgroundColor: Brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Brand.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 8,
  },
  ctaButtonPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.985 }],
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
});
