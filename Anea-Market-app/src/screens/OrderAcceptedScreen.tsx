import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, SPACING } from '../theme';
import BlurBackground from '../components/BlurBackground';
import { PrimaryButton } from '../components/Buttons';
import { OrderAcceptedIllustration } from '../components/Illustrations';

// Figma: order accepted — жасыл белгі, «Your Order has been accepted», Track Order, Back to home
export default function OrderAcceptedScreen() {
  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlurBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <OrderAcceptedIllustration />
          <Text style={styles.title}>Your Order has been{'\n'}accepted</Text>
          <Text style={styles.subtitle}>
            Your items have been placed and are on{'\n'}their way to being processed
          </Text>
        </View>
        <PrimaryButton
          title="Track Order"
          onPress={() => Alert.alert('Track Order', 'Order tracking will be available soon.')}
        />
        <TouchableOpacity style={styles.secondary} onPress={() => router.replace('/shop')}>
          <Text style={styles.secondaryText}>Back to home</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  safeArea: { flex: 1, paddingHorizontal: SPACING.screen, paddingBottom: 10 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: {
    marginTop: 65,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '600',
    color: COLORS.dark,
    textAlign: 'center',
  },
  subtitle: { marginTop: 20, fontSize: 16, lineHeight: 21, color: COLORS.gray, textAlign: 'center' },
  secondary: { height: 67, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { fontSize: 18, fontWeight: '600', color: COLORS.dark },
});
