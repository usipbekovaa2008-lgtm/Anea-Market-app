import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { COLORS, SPACING } from '../theme';
import BlurBackground from '../components/BlurBackground';
import { BackButton, NextButton } from '../components/Buttons';

// Figma: Verification — «Enter your 4-digit code», Code өрісі, «Resend Code», жасыл дөңгелек батырма
export default function VerificationScreen({ route, navigation }: any) {
  const phone: string = route?.params?.phone ?? '';
  const [code, setCode] = useState('');

  const handleNext = () => {
    if (code.length < 4) {
      Alert.alert('Wrong code', 'Please enter the 4-digit code.');
      return;
    }
    navigation.navigate('SelectLocation');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlurBackground />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <BackButton onPress={() => navigation.goBack()} />

          <Text style={styles.title}>Enter your 4-digit code</Text>

          <Text style={styles.label}>Code</Text>
          <TextInput
            value={code}
            onChangeText={(t) => setCode(t.replace(/\D/g, ''))}
            placeholder="- - - -"
            placeholderTextColor={COLORS.dark}
            keyboardType="number-pad"
            maxLength={4}
            style={styles.input}
            autoFocus
            selectionColor={COLORS.primary}
          />

          <View style={styles.bottomRow}>
            <TouchableOpacity
              onPress={() => Alert.alert('Code sent', `A new code was sent to ${phone || 'your number'}.`)}
            >
              <Text style={styles.resend}>Resend Code</Text>
            </TouchableOpacity>
            <NextButton onPress={handleNext} />
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  safeArea: { flex: 1 },
  container: { flex: 1, paddingHorizontal: SPACING.screen, paddingBottom: 24 },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 65,
    marginBottom: 28,
  },
  label: { fontSize: 16, fontWeight: '600', color: COLORS.gray, marginBottom: 10 },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    fontSize: 18,
    fontWeight: '500',
    letterSpacing: 6,
    color: COLORS.dark,
    paddingVertical: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  resend: { color: COLORS.primary, fontSize: 18, fontWeight: '500' },
});
