import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { COLORS } from '../theme';
import CarrotLogo from '../components/CarrotLogo';

// Figma: Splash — жасыл фон, ортада ақ «nectar» логотипі
export default function SplashScreen() {
  const { state, ready } = useApp();

  useEffect(() => {
    if (!ready) return;
    // Бұрын кірген болса — бірден Home, әйтпесе Onboarding
    const timer = setTimeout(
      () => router.replace(state.user ? '/shop' : '/onboarding'),
      2000,
    );
    return () => clearTimeout(timer);
  }, [ready, state.user]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.logoRow}>
        <CarrotLogo size={64} color={COLORS.white} />
        <View>
          <Text style={styles.brand}>nectar</Text>
          <Text style={styles.tagline}>online groceriet</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  brand: {
    fontSize: 64,
    fontWeight: '500',
    color: COLORS.white,
    letterSpacing: 0.5,
    lineHeight: 66,
  },
  tagline: {
    fontSize: 14,
    color: COLORS.white,
    letterSpacing: 5.6,
    textAlign: 'center',
    marginTop: -4,
  },
});
