import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Check, X } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import { PrimaryButton } from '../components/Buttons';
import { useApp } from '../context/AppContext';
import { BRANDS, FILTER_KINDS, type FilterKind } from '../data/products';

function CheckRow({ label, checked, onPress }: { label: string; checked: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      style={styles.option}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked && <Check size={16} color={COLORS.white} strokeWidth={3} />}
      </View>
      <Text style={[styles.optionText, checked && styles.optionTextChecked]}>{label}</Text>
    </TouchableOpacity>
  );
}

const toggle = <T,>(list: T[], item: T) =>
  list.includes(item) ? list.filter(x => x !== item) : [...list, item];

// Figma: Filters — Categories және Brand белгілері, Apply Filter
export default function FiltersScreen() {
  const { state, update } = useApp();
  const insets = useSafeAreaInsets();
  const [kinds, setKinds] = useState<FilterKind[]>(state.filters.kinds);
  const [brands, setBrands] = useState<string[]>(state.filters.brands);

  const handleApply = () => {
    update({ filters: { kinds, brands } });
    router.back();
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader
        title="Filters"
        onBack={() => router.back()}
        backIcon={<X size={26} color={COLORS.dark} strokeWidth={2.2} />}
      />
      <View style={styles.sheet}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.heading}>Categories</Text>
          {FILTER_KINDS.map(k => (
            <CheckRow
              key={k.id}
              label={k.label}
              checked={kinds.includes(k.id)}
              onPress={() => setKinds(v => toggle(v, k.id))}
            />
          ))}

          <Text style={[styles.heading, styles.headingBrand]}>Brand</Text>
          {BRANDS.map(b => (
            <CheckRow
              key={b}
              label={b}
              checked={brands.includes(b)}
              onPress={() => setBrands(v => toggle(v, b))}
            />
          ))}
        </ScrollView>
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 10) + 10 }]}>
          <PrimaryButton title="Apply Filter" onPress={handleApply} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  sheet: {
    flex: 1,
    marginTop: 20,
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  content: { paddingHorizontal: SPACING.screen, paddingTop: 30, paddingBottom: 20 },
  heading: { fontSize: 24, fontWeight: '600', color: COLORS.dark, marginBottom: 10 },
  headingBrand: { marginTop: 25 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  box: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: COLORS.placeholder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  optionText: { fontSize: 16, fontWeight: '500', color: COLORS.dark },
  optionTextChecked: { color: COLORS.primary },
  footer: { paddingHorizontal: SPACING.screen, paddingTop: 10 },
});
