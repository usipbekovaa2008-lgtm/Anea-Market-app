import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Check, Eye, EyeOff } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import BlurBackground from '../components/BlurBackground';
import CarrotLogo from '../components/CarrotLogo';
import { PrimaryButton } from '../components/Buttons';
import { useApp } from '../context/AppContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Figma: Sign Up — Username / Email (✓) / Password, Terms, Sign Up, «Already have an account?»
export default function SignupScreen() {
  const { update } = useApp();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const emailValid = EMAIL_REGEX.test(email.trim());

  const handleSignup = () => {
    if (!username.trim() || !emailValid || password.length < 6) {
      Alert.alert(
        'Check your details',
        'Enter a username, a valid email and a password of at least 6 characters.',
      );
      return;
    }
    update({ user: { name: username.trim(), email: email.trim() } });
    router.replace('/home');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlurBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logo}>
            <CarrotLogo size={56} />
          </View>

          <Text style={styles.title}>Sign Up</Text>
          <Text style={styles.subtitle}>Enter your credentials to continue</Text>

          <Text style={styles.label}>Username</Text>
          <TextInput
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoComplete="username"
            style={styles.input}
            selectionColor={COLORS.primary}
          />

          <Text style={styles.label}>Email</Text>
          <View style={styles.row}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              style={[styles.input, styles.inputWithIcon]}
              selectionColor={COLORS.primary}
            />
            {emailValid && (
              <View style={styles.icon}>
                <Check size={22} color={COLORS.primary} strokeWidth={2.5} />
              </View>
            )}
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.row}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              style={[styles.input, styles.inputWithIcon]}
              selectionColor={COLORS.primary}
            />
            <TouchableOpacity
              style={styles.icon}
              onPress={() => setShowPassword(v => !v)}
              hitSlop={10}
            >
              {showPassword ? (
                <Eye size={22} color={COLORS.gray} />
              ) : (
                <EyeOff size={22} color={COLORS.gray} />
              )}
            </TouchableOpacity>
          </View>

          <Text style={styles.terms}>
            By continuing you agree to our{' '}
            <Text style={styles.link}>Terms of Service</Text> and{' '}
            <Text style={styles.link}>Privacy Policy</Text>.
          </Text>

          <PrimaryButton title="Sign Up" onPress={handleSignup} />

          <View style={styles.bottomRow}>
            <Text style={styles.bottomText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.link}>Log In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  safeArea: { flex: 1 },
  container: { flexGrow: 1, paddingHorizontal: SPACING.screen, paddingBottom: 30 },
  logo: { alignItems: 'center', marginTop: 33, marginBottom: 100 },
  title: { fontSize: 26, lineHeight: 29, fontWeight: '600', color: COLORS.dark },
  subtitle: { fontSize: 16, color: COLORS.gray, marginTop: 15, marginBottom: 40 },
  // Figma: өріс 79 = атау 29 + 10 + енгізу 40 (мәтін 29 + 11 + сызық)
  label: { fontSize: 16, lineHeight: 29, fontWeight: '600', color: COLORS.gray, marginBottom: 10 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.dark,
    height: 40,
    paddingTop: 0,
    paddingBottom: 11,
    paddingHorizontal: 0,
    marginBottom: 30,
  },
  row: { justifyContent: 'center' },
  inputWithIcon: { paddingRight: 40 },
  icon: { position: 'absolute', right: 0, top: 4 },
  terms: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 24,
    letterSpacing: 0.7,
    marginTop: -10,
    marginBottom: 30,
  },
  link: { color: COLORS.primary, fontSize: 14, fontWeight: '600', letterSpacing: 0.7 },
  bottomRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
  bottomText: { color: COLORS.dark, fontSize: 14, fontWeight: '500', letterSpacing: 0.7 },
});
