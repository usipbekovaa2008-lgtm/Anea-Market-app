import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { COLORS, SPACING } from '../theme';
import { IMAGES } from '../images';
import CarrotLogo from '../components/CarrotLogo';
import { PrimaryButton } from '../components/Buttons';

// Figma: Onboarding — толық экранды фото, төменде ақ логотип, «Welcome to our store», «Get Started»
export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {IMAGES.onboarding ? (
        <Image source={IMAGES.onboarding} style={StyleSheet.absoluteFill} resizeMode="cover" />
      ) : (
        // Фото қосылғанша: Figma фотосының түстеріне ұқсас градиент
        <Svg style={StyleSheet.absoluteFill}>
          <Defs>
            <LinearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#7FA383" />
              <Stop offset="0.45" stopColor="#3F5E7A" />
              <Stop offset="1" stopColor="#6B4A33" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#bg)" />
        </Svg>
      )}

      {/* Figma: фотоның төменгі жағын күңгірттейтін градиент */}
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0.45" stopColor="#000000" stopOpacity="0" />
            <Stop offset="1" stopColor="#000000" stopOpacity="0.55" />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#shade)" />
      </Svg>

      <SafeAreaView edges={['bottom']} style={styles.bottom}>
        <CarrotLogo size={56} color={COLORS.white} />
        <Text style={styles.title}>Welcome{'\n'}to our store</Text>
        <Text style={styles.subtitle}>Get your groceries in as fast as one hour</Text>
        <PrimaryButton
          title="Get Started"
          style={styles.button}
          onPress={() => router.replace('/sign-in')}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3F5E7A' },
  bottom: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: SPACING.screen + 5,
    paddingBottom: 60,
  },
  title: {
    fontSize: 48,
    fontWeight: '600',
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 44,
    marginTop: 36,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(252, 252, 252, 0.7)',
    textAlign: 'center',
    marginTop: 18,
    marginBottom: 40,
  },
  button: { alignSelf: 'stretch' },
});
