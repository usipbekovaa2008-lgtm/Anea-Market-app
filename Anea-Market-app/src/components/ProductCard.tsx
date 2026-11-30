import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { COLORS, RADIUS } from '../theme';
import { formatPrice, type Product } from '../data/products';
import { useApp } from '../context/AppContext';

// Figma: 173×249 тауар карточкасы — сурет, атауы, көлемі, бағасы, жасыл «+»
export default function ProductCard({ product, width = 173 }: { product: Product; width?: number }) {
  const { addToCart } = useApp();

  return (
    <TouchableOpacity
      style={[styles.card, { width }]}
      activeOpacity={0.8}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
    >
      <View style={styles.imageBox}>
        <Image source={product.image} style={styles.image} resizeMode="contain" />
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.unit}>{product.unit}</Text>
      <View style={styles.bottom}>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <TouchableOpacity
          style={styles.add}
          activeOpacity={0.85}
          onPress={() => addToCart(product.id)}
          hitSlop={6}
          accessibilityLabel={`Add ${product.name} to cart`}
        >
          <Plus size={20} color={COLORS.white} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 249,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 15,
  },
  imageBox: { height: 95, alignItems: 'center', justifyContent: 'center' },
  image: { width: '85%', height: '100%' },
  name: {
    marginTop: 15,
    fontSize: 16,
    lineHeight: 18,
    fontWeight: '700',
    letterSpacing: 0.1,
    color: COLORS.dark,
  },
  unit: { marginTop: 5, fontSize: 14, lineHeight: 18, fontWeight: '500', color: COLORS.gray },
  bottom: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: { fontSize: 18, lineHeight: 22, fontWeight: '600', letterSpacing: 0.1, color: COLORS.dark },
  add: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.addButton,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
