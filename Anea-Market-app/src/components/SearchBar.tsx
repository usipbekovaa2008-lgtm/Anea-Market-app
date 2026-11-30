import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View, ViewStyle } from 'react-native';
import { CircleX, Search } from 'lucide-react-native';
import { COLORS, RADIUS } from '../theme';

const PLACEHOLDER = 'Search Store';

// Figma: 364×52 сұр іздеу өрісі «Search Store».
// onPress берілсе — батырма (Home), әйтпесе — енгізу өрісі (Explore).
export default function SearchBar({
  value,
  onChangeText,
  onPress,
  style,
}: {
  value?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const icon = <Search size={20} color={COLORS.dark} strokeWidth={2.2} />;

  if (onPress) {
    return (
      <Pressable style={[styles.box, style]} onPress={onPress} accessibilityRole="search">
        {icon}
        <Text style={styles.placeholder}>{PLACEHOLDER}</Text>
      </Pressable>
    );
  }

  return (
    <View style={[styles.box, style]}>
      {icon}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={PLACEHOLDER}
        placeholderTextColor={COLORS.gray}
        style={styles.input}
        selectionColor={COLORS.primary}
        returnKeyType="search"
        autoCorrect={false}
      />
      {!!value && (
        <TouchableOpacity onPress={() => onChangeText?.('')} hitSlop={10} accessibilityLabel="Clear">
          <CircleX size={20} color={COLORS.white} fill={COLORS.disabled} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: 52,
    borderRadius: RADIUS.search,
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    gap: 10,
  },
  placeholder: { fontSize: 14, fontWeight: '600', color: COLORS.gray },
  input: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.dark, paddingVertical: 0 },
});
