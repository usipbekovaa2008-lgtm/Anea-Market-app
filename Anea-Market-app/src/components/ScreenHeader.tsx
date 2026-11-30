import React, { type ReactNode } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';

// Figma: жоғарғы жол — сол жақта «‹», ортасында тақырып, оң жақта қосымша белгі
export default function ScreenHeader({
  title,
  onBack,
  right,
  backIcon,
}: {
  title?: string;
  onBack?: () => void;
  right?: ReactNode;
  backIcon?: ReactNode; // әдепкі «‹» орнына, мысалы Filters-тегі «✕»
}) {
  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {onBack && (
          <TouchableOpacity onPress={onBack} hitSlop={12} accessibilityLabel="Back">
            {backIcon ?? <ChevronLeft size={28} color={COLORS.dark} strokeWidth={2.2} />}
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignSelf: 'stretch',
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.screen - 6,
  },
  side: { width: 44 },
  right: { alignItems: 'flex-end' },
  title: { flex: 1, textAlign: 'center', fontSize: 20, fontWeight: '700', color: COLORS.dark },
});
