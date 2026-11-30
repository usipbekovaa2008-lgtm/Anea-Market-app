import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';

// Figma: My Cart / Favourite — ортадағы тақырып және астындағы сызық
export default function TabTitle({ title }: { title: string }) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    paddingTop: 14,
    paddingBottom: 26,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: { textAlign: 'center', fontSize: 20, fontWeight: '700', color: COLORS.dark },
});
