import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, RADIUS, SPACING } from '../theme';
import { IMAGES } from '../images';

// Figma: Sign In — жоғарыда азық-түлік суреті, «Get your groceries with nectar»,
// телефон жолы, «Or connect with social media», Google / Facebook
export default function SignInScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {IMAGES.signInHero ? (
          <Image source={IMAGES.signInHero} style={styles.hero} resizeMode="cover" />
        ) : (
          // Фото қосылғанша уақытша коллаж
          <View style={[styles.hero, styles.heroPlaceholder]}>
            <Text style={[styles.e, { top: 70, right: 40, fontSize: 96, transform: [{ rotate: '-20deg' }] }]}>🛍️</Text>
            <Text style={[styles.e, { top: 110, left: 120, fontSize: 64 }]}>🥩</Text>
            <Text style={[styles.e, { top: 60, left: 150, fontSize: 46 }]}>🥬</Text>
            <Text style={[styles.e, { top: 160, left: 40, fontSize: 30 }]}>🌿</Text>
            <Text style={[styles.e, { top: 190, left: 105, fontSize: 52 }]}>🥦</Text>
            <Text style={[styles.e, { top: 120, left: 70, fontSize: 28 }]}>🍅</Text>
            <Text style={[styles.e, { top: 230, left: 190, fontSize: 30 }]}>🍅</Text>
            <Text style={[styles.e, { top: 250, right: 50, fontSize: 40 }]}>🫑</Text>
            <Text style={[styles.e, { top: 290, left: 230, fontSize: 30 }]}>🥑</Text>
            <Text style={[styles.e, { top: 60, left: 60, fontSize: 24 }]}>🍆</Text>
            <Text style={[styles.e, { top: 300, left: 130, fontSize: 24 }]}>🧄</Text>
          </View>
        )}

        <View style={styles.content}>
          <Text style={styles.title}>Get your groceries{'\n'}with nectar</Text>

          <TouchableOpacity
            style={styles.phoneRow}
            activeOpacity={0.7}
            onPress={() => router.push('/number')}
          >
            <Text style={styles.flag}>🇰🇿</Text>
            <Text style={styles.code}>+7</Text>
          </TouchableOpacity>

          <Text style={styles.orText}>Or connect with social media</Text>

          <TouchableOpacity
            style={[styles.socialBtn, { backgroundColor: COLORS.google }]}
            activeOpacity={0.85}
            onPress={() => router.push('/select-location')}
          >
            <Text style={styles.socialIcon}>G</Text>
            <Text style={styles.socialBtnText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.socialBtn, { backgroundColor: COLORS.facebook }]}
            activeOpacity={0.85}
            onPress={() => router.push('/select-location')}
          >
            <Text style={styles.socialIcon}>f</Text>
            <Text style={styles.socialBtnText}>Continue with Facebook</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flexGrow: 1 },
  hero: { width: '100%', height: 374 },
  heroPlaceholder: { backgroundColor: '#FCFCFC', overflow: 'hidden' },
  e: { position: 'absolute' },
  content: { paddingHorizontal: SPACING.screen, paddingTop: 50, paddingBottom: 24 },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: COLORS.dark,
    lineHeight: 29,
    marginBottom: 30,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    height: 40,
    paddingBottom: 11,
  },
  flag: { fontSize: 22, marginRight: 12 },
  code: { fontSize: 18, lineHeight: 29, fontWeight: '500', color: COLORS.dark },
  orText: {
    textAlign: 'center',
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 40,
    marginBottom: 38,
  },
  socialBtn: {
    height: 67,
    borderRadius: RADIUS.button,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  socialIcon: {
    position: 'absolute',
    left: 36,
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.white,
  },
  socialBtnText: { color: COLORS.offWhite, fontSize: 18, fontWeight: '600' },
});
