import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { COLORS, RADIUS } from '../theme';

// Figma: 353×67 жасыл батырма («Get Started», «Submit», «Log In»)
export function PrimaryButton({
  title,
  onPress,
  style,
}: {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}) {
  return (
    <TouchableOpacity style={[styles.primary, style]} activeOpacity={0.85} onPress={onPress}>
      <Text style={styles.primaryText}>{title}</Text>
    </TouchableOpacity>
  );
}

// Figma: 67×67 жасыл дөңгелек «›» батырма (Number, Verification)
export function NextButton({ onPress, style }: { onPress: () => void; style?: ViewStyle }) {
  return (
    <TouchableOpacity style={[styles.next, style]} activeOpacity={0.85} onPress={onPress}>
      <ChevronRight size={26} color={COLORS.white} strokeWidth={2.5} />
    </TouchableOpacity>
  );
}

// Figma: жоғарғы сол жақтағы «‹» белгісі
export function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.back} onPress={onPress} hitSlop={12}>
      <ChevronLeft size={26} color={COLORS.dark} strokeWidth={2.2} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  primary: {
    height: 67,
    borderRadius: RADIUS.button,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { fontSize: 18, fontWeight: '600', color: COLORS.buttonText },
  next: {
    width: 67,
    height: 67,
    borderRadius: 34,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  back: { alignSelf: 'flex-start', marginLeft: -6, marginTop: 12 },
});
