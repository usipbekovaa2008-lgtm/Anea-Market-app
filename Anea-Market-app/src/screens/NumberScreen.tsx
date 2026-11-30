import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { COLORS, SPACING } from '../theme';
import BlurBackground from '../components/BlurBackground';
import { BackButton, NextButton } from '../components/Buttons';

// Figma: Number — «Enter your mobile number», Mobile Number өрісі, жасыл дөңгелек батырма
export default function NumberScreen() {
  const { state, update } = useApp();
  const [phone, setPhone] = useState(state.phone);

  const handleNext = () => {
    if (phone.replace(/\D/g, '').length < 10) {
      Alert.alert('Check your number', 'Please enter your full mobile number.');
      return;
    }
    update({ phone: phone.trim() });
    router.push({ pathname: '/verification', params: { phone: `+7 ${phone.trim()}` } });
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
          <BackButton onPress={() => router.back()} />

          <Text style={styles.title}>Enter your mobile number</Text>

          <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.phoneRow}>
            <Text style={styles.flag}>🇰🇿</Text>
            <Text style={styles.code}>+7</Text>
            <TextInput
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              maxLength={13}
              style={styles.input}
              autoFocus
              selectionColor={COLORS.primary}
              onSubmitEditing={handleNext}
            />
          </View>

          <NextButton onPress={handleNext} style={styles.next} />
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
    lineHeight: 29,
    color: COLORS.dark,
    marginTop: 58,
    marginBottom: 28,
  },
  label: { fontSize: 16, lineHeight: 29, fontWeight: '600', color: COLORS.gray, marginBottom: 10 },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    height: 40,
    paddingBottom: 11,
  },
  flag: { fontSize: 22, marginRight: 12 },
  code: { fontSize: 18, fontWeight: '500', color: COLORS.dark, marginRight: 6 },
  input: { flex: 1, fontSize: 18, fontWeight: '500', color: COLORS.dark, paddingVertical: 0 },
  next: { alignSelf: 'flex-end', marginTop: 'auto' },
});
