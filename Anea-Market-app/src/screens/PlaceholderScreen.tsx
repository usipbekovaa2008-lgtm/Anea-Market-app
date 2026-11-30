import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, SPACING } from '../theme';
import { PrimaryButton } from '../components/Buttons';
import { useApp } from '../context/AppContext';

// Уақытша экрандар: Cart, Favourite, Account әлі Figma бойынша жасалмаған
function Placeholder({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar style="dark" />
      <Text style={styles.title}>{title}</Text>
      <View style={styles.center}>
        <Text style={styles.soon}>Coming soon</Text>
      </View>
      {children}
    </SafeAreaView>
  );
}

export function CartScreen() {
  return <Placeholder title="My Cart" />;
}

export function FavouriteScreen() {
  return <Placeholder title="Favourite" />;
}

export function AccountScreen() {
  const { state, update } = useApp();

  const handleLogout = () => {
    update({ user: null });
    router.replace('/login');
  };

  return (
    <Placeholder title={state.user?.name || state.user?.email || 'Account'}>
      <PrimaryButton title="Log Out" onPress={handleLogout} style={styles.button} />
    </Placeholder>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white, paddingHorizontal: SPACING.screen },
  title: { marginTop: 14, textAlign: 'center', fontSize: 20, fontWeight: '700', color: COLORS.dark },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  soon: { fontSize: 16, color: COLORS.gray },
  button: { marginBottom: 25 },
});
