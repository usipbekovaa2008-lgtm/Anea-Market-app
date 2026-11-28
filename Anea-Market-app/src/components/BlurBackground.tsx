import React from 'react';
import { Image, StyleSheet } from 'react-native';

// Figma: Number / Verification / Location / Login экрандарындағы бұлыңғыр түсті фон
export default function BlurBackground() {
  return (
    <Image
      source={require('../../assets/images/bg-blur.png')}
      style={StyleSheet.absoluteFill}
      resizeMode="cover"
    />
  );
}
