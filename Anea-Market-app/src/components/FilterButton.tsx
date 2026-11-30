import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { SlidersHorizontal } from 'lucide-react-native';
import { COLORS } from '../theme';
import { useApp } from '../context/AppContext';
import { filtersCount } from '../data/products';

// Figma: сүзгі белгісі (Beverages, Search). Таңдалған сүзгілер саны жасыл белгімен көрсетіледі.
export default function FilterButton() {
  const { state } = useApp();
  const count = filtersCount(state.filters);

  return (
    <TouchableOpacity onPress={() => router.push('/filters')} hitSlop={12} accessibilityLabel="Filters">
      <SlidersHorizontal size={22} color={COLORS.dark} strokeWidth={2} />
      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -7,
    right: -9,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 3,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: COLORS.white, fontSize: 10, fontWeight: '700' },
});
