import React from 'react';
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { X } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import { PrimaryButton } from './Buttons';

const ILLUSTRATION = require('../../assets/images/order-failed.png');

// Figma: error — «Oops! Order Failed» қалқымалы терезесі
export default function OrderFailedModal({
  visible,
  message,
  onClose,
  onRetry,
  onBackHome,
}: {
  visible: boolean;
  message: string;
  onClose: () => void;
  onRetry: () => void;
  onBackHome: () => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      statusBarTranslucent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <TouchableOpacity style={styles.close} onPress={onClose} hitSlop={12} accessibilityLabel="Close">
            <X size={24} color={COLORS.dark} strokeWidth={2.2} />
          </TouchableOpacity>
          <Image source={ILLUSTRATION} style={styles.image} resizeMode="contain" />
          <Text style={styles.title}>Oops! Order Failed</Text>
          <Text style={styles.message}>{message}</Text>
          <PrimaryButton title="Please Try Again" onPress={onRetry} style={styles.button} />
          <TouchableOpacity style={styles.secondary} onPress={onBackHome}>
            <Text style={styles.secondaryText}>Back to home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    paddingHorizontal: SPACING.screen,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    paddingHorizontal: 26,
    paddingTop: 60,
    paddingBottom: 10,
    alignItems: 'center',
  },
  close: { position: 'absolute', top: 25, left: 25 },
  image: { width: 222, height: 222 },
  title: { marginTop: 45, fontSize: 28, fontWeight: '600', color: COLORS.dark, textAlign: 'center' },
  message: { marginTop: 18, fontSize: 16, color: COLORS.gray, textAlign: 'center', lineHeight: 21 },
  button: { alignSelf: 'stretch', marginTop: 50 },
  secondary: { height: 67, justifyContent: 'center' },
  secondaryText: { fontSize: 18, fontWeight: '600', color: COLORS.dark },
});
