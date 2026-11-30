import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { COLORS, RADIUS } from '../theme';

// Figma: My Cart — «−» 1 «+» (жиегі бар 46×46 батырмалар)
export default function QuantityStepper({
  value,
  onChange,
  min = 1,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}) {
  const canDecrease = value > min;
  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => canDecrease && onChange(value - 1)}
        disabled={!canDecrease}
        accessibilityLabel="Decrease quantity"
      >
        <Minus size={20} color={COLORS.disabled} strokeWidth={2.5} />
      </TouchableOpacity>
      <Text style={styles.value}>{value}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => onChange(value + 1)}
        accessibilityLabel="Increase quantity"
      >
        <Plus size={20} color={COLORS.primary} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  button: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.addButton,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: { width: 40, textAlign: 'center', fontSize: 16, fontWeight: '600', color: COLORS.dark },
});
