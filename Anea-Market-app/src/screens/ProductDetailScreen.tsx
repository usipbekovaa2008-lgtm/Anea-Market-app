import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Heart,
  Minus,
  Plus,
  Share as ShareIcon,
  Star,
} from 'lucide-react-native';
import { COLORS, RADIUS, SPACING } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import { PrimaryButton } from '../components/Buttons';
import { useApp } from '../context/AppContext';
import { formatPrice, getProduct } from '../data/products';

// Figma: Product Detail — сурет, атауы, саны, бағасы, сипаттама, Nutritions, Review, Add To Basket
export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = getProduct(id);
  const { state, addToCart, toggleFavourite } = useApp();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [quantity, setQuantity] = useState(1);
  const [detailOpen, setDetailOpen] = useState(true);

  if (!product) {
    return (
      <SafeAreaView style={styles.root}>
        <ScreenHeader onBack={() => router.back()} />
        <Text style={styles.notFound}>Product not found</Text>
      </SafeAreaView>
    );
  }

  const favourite = state.favourites.includes(product.id);
  const imageWidth = width - 85;

  const handleShare = () => {
    Share.share({ message: `${product.name} — ${formatPrice(product.price)}` }).catch(() => {});
  };

  const handleAdd = () => {
    addToCart(product.id, quantity);
    router.back();
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { paddingTop: insets.top }]}>
          <ScreenHeader
            onBack={() => router.back()}
            right={
              <TouchableOpacity onPress={handleShare} hitSlop={12} accessibilityLabel="Share">
                <ShareIcon size={22} color={COLORS.dark} strokeWidth={2} />
              </TouchableOpacity>
            }
          />
          <Image
            source={product.image}
            style={[styles.image, { width: imageWidth, height: imageWidth * 0.6 }]}
            resizeMode="contain"
          />
          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{product.name}</Text>
            <TouchableOpacity
              onPress={() => toggleFavourite(product.id)}
              hitSlop={12}
              accessibilityLabel={favourite ? 'Remove from favourites' : 'Add to favourites'}
            >
              <Heart
                size={26}
                color={favourite ? COLORS.accent : COLORS.gray}
                fill={favourite ? COLORS.accent : 'transparent'}
                strokeWidth={2}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.unit}>{product.unit}</Text>

          <View style={styles.quantityRow}>
            <TouchableOpacity
              onPress={() => setQuantity(q => Math.max(1, q - 1))}
              hitSlop={12}
              disabled={quantity <= 1}
              accessibilityLabel="Decrease quantity"
            >
              <Minus size={24} color={COLORS.disabled} strokeWidth={2.5} />
            </TouchableOpacity>
            <View style={styles.quantityBox}>
              <Text style={styles.quantity}>{quantity}</Text>
            </View>
            <TouchableOpacity
              onPress={() => setQuantity(q => q + 1)}
              hitSlop={12}
              accessibilityLabel="Increase quantity"
            >
              <Plus size={24} color={COLORS.primary} strokeWidth={2.5} />
            </TouchableOpacity>
            <Text style={styles.price}>{formatPrice(product.price * quantity)}</Text>
          </View>

          <View style={styles.divider} />
          <TouchableOpacity
            style={styles.section}
            activeOpacity={0.7}
            onPress={() => setDetailOpen(o => !o)}
          >
            <Text style={styles.sectionTitle}>Product Detail</Text>
            {detailOpen ? (
              <ChevronDown size={24} color={COLORS.dark} strokeWidth={2.2} />
            ) : (
              <ChevronUp size={24} color={COLORS.dark} strokeWidth={2.2} />
            )}
          </TouchableOpacity>
          {detailOpen && <Text style={styles.description}>{product.description}</Text>}

          <View style={styles.divider} />
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Nutritions</Text>
            <View style={styles.sectionRight}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>100gr</Text>
              </View>
              <ChevronRight size={24} color={COLORS.dark} strokeWidth={2.2} />
            </View>
          </View>

          <View style={styles.divider} />
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Review</Text>
            <View style={styles.sectionRight}>
              <View style={styles.stars}>
                {[0, 1, 2, 3, 4].map(i => (
                  <Star key={i} size={16} color={COLORS.accent} fill={COLORS.accent} />
                ))}
              </View>
              <ChevronRight size={24} color={COLORS.dark} strokeWidth={2.2} />
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 10) + 10 }]}>
        <PrimaryButton title="Add To Basket" onPress={handleAdd} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  scroll: { paddingBottom: 20 },
  notFound: { textAlign: 'center', marginTop: 40, fontSize: 16, color: COLORS.gray },
  hero: {
    backgroundColor: COLORS.surface,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    paddingBottom: 30,
    alignItems: 'center',
  },
  image: { marginTop: 20 },
  dots: { flexDirection: 'row', gap: 4, marginTop: 30 },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: COLORS.disabled },
  dotActive: { width: 16, backgroundColor: COLORS.primary },
  body: { paddingHorizontal: SPACING.screen, paddingTop: 30 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  name: { flex: 1, fontSize: 24, fontWeight: '700', letterSpacing: 0.1, color: COLORS.dark },
  unit: { marginTop: 6, fontSize: 16, fontWeight: '600', color: COLORS.gray },
  quantityRow: { flexDirection: 'row', alignItems: 'center', marginTop: 30, marginBottom: 30 },
  quantityBox: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.addButton,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
  },
  quantity: { fontSize: 18, fontWeight: '600', color: COLORS.dark },
  price: { marginLeft: 'auto', fontSize: 24, fontWeight: '700', color: COLORS.dark },
  divider: { height: 1, backgroundColor: 'rgba(226,226,226,0.7)' },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
  },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: COLORS.dark },
  sectionRight: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  description: {
    marginTop: -6,
    marginBottom: 18,
    fontSize: 13,
    lineHeight: 21,
    fontWeight: '500',
    color: COLORS.gray,
  },
  tag: { backgroundColor: COLORS.tag, borderRadius: 5, paddingHorizontal: 6, paddingVertical: 3 },
  tagText: { fontSize: 9, fontWeight: '600', color: COLORS.gray },
  stars: { flexDirection: 'row', gap: 4 },
  footer: { paddingHorizontal: SPACING.screen, paddingTop: 10, backgroundColor: COLORS.white },
});
