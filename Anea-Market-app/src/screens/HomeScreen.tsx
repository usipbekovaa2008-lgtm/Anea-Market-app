import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Redirect, router } from 'expo-router';
import { MapPin } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import CarrotLogo from '../components/CarrotLogo';
import { PrimaryButton } from '../components/Buttons';
import { useApp } from '../context/AppContext';

// Уақытша Home: кірген қолданушыға сәлем және Log Out
export default function HomeScreen() {
  const { state, update } = useApp();

  if (!state.user) return <Redirect href="/login" />;

  const handleLogout = () => {
    update({ user: null });
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.center}>
        <CarrotLogo size={56} />
        <Text style={styles.title}>Сәлем, {state.user.name || state.user.email}!</Text>
        {!!state.area && (
          <View style={styles.location}>
            <MapPin size={18} color={COLORS.gray} />
            <Text style={styles.locationText}>
              {state.zone}, {state.area}
            </Text>
          </View>
        )}
      </View>
      <PrimaryButton title="Log Out" onPress={handleLogout} style={styles.button} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white, paddingHorizontal: SPACING.screen },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: COLORS.dark,
    textAlign: 'center',
    marginTop: 24,
  },
  location: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  locationText: { fontSize: 16, color: COLORS.gray },
  button: { marginBottom: 30 },
});
