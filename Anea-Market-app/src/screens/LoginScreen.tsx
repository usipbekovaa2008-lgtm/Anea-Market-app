import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Eye, EyeOff } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import BlurBackground from '../components/BlurBackground';
import CarrotLogo from '../components/CarrotLogo';
import { PrimaryButton } from '../components/Buttons';

// Figma: Login — ортада сәбіз, Email / Password, Forgot Password?, Log In, Signup
export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password) {
      Alert.alert('Fill in all fields', 'Please enter your email and password.');
      return;
    }
    Alert.alert('Welcome!', 'You have logged in successfully.');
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

          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Enter your emails and password</Text>

          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            style={styles.input}
            selectionColor={COLORS.primary}
          />

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              style={[styles.input, styles.passwordInput]}
              selectionColor={COLORS.primary}
            />
            <TouchableOpacity
              style={styles.eye}
              onPress={() => setShowPassword((v) => !v)}
              hitSlop={10}
            >
              {showPassword ? (
                <Eye size={22} color={COLORS.gray} />
              ) : (
                <EyeOff size={22} color={COLORS.gray} />
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.forgot}
            onPress={() => Alert.alert('Reset password', 'Instructions were sent to your email.')}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <PrimaryButton title="Log In" onPress={handleLogin} />

          <View style={styles.bottomRow}>
            <Text style={styles.bottomText}>Don’t have an account? </Text>
            <TouchableOpacity onPress={() => Alert.alert('Signup', 'Sign up screen is coming soon.')}>
              <Text style={styles.bottomLink}>Signup</Text>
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
  logo: { alignItems: 'center', marginTop: 50, marginBottom: 100 },
  title: { fontSize: 26, fontWeight: '600', color: COLORS.dark },
  subtitle: { fontSize: 16, color: COLORS.gray, marginTop: 15, marginBottom: 40 },
  label: { fontSize: 16, fontWeight: '600', color: COLORS.gray, marginBottom: 6 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.dark,
    paddingVertical: 10,
    marginBottom: 30,
  },
  passwordRow: { justifyContent: 'center' },
  passwordInput: { paddingRight: 40 },
  eye: { position: 'absolute', right: 0, top: 12 },
  forgot: { alignSelf: 'flex-end', marginTop: -10, marginBottom: 30 },
  forgotText: { color: COLORS.dark, fontSize: 14, fontWeight: '500' },
  bottomRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
  bottomText: { color: COLORS.dark, fontSize: 14, fontWeight: '600' },
  bottomLink: { color: COLORS.primary, fontSize: 14, fontWeight: '600' },
});
