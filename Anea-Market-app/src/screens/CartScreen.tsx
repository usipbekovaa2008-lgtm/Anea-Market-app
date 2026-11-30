import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { X } from 'lucide-react-native';
import { COLORS, RADIUS, SPACING } from '../theme';
import TabTitle from '../components/TabTitle';
import QuantityStepper from '../components/QuantityStepper';
import CheckoutSheet, { type CheckoutResult } from '../components/CheckoutSheet';
import OrderFailedModal from '../components/OrderFailedModal';
import { PrimaryButton } from '../components/Buttons';
import { useApp } from '../context/AppContext';
import { formatPrice, getProduct, type Product } from '../data/products';

type CartLine = { product: Product; quantity: number };

// Figma: My Cart — тауарлар тізімі, саны, «Go to Checkout»; одан Checkout, error, order accepted
export default function CartScreen() {
  const { state, update, setCartQuantity } = useApp();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const lines: CartLine[] = Object.entries(state.cart)
    .map(([id, quantity]) => ({ product: getProduct(id), quantity }))
    .filter((l): l is CartLine => !!l.product);
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);

  const handlePlaceOrder = ({ deliveryId }: CheckoutResult) => {
    setCheckoutOpen(false);
    if (!deliveryId) {
      setFailure('Please select a delivery method and try again.');
      return;
    }
    update({ cart: {} });
    router.push('/order-accepted');
  };

  const renderItem = ({ item }: { item: CartLine }) => (
    <View style={styles.item}>
      <TouchableOpacity
        style={styles.imageBox}
        onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.product.id } })}
      >
        <Image source={item.product.image} style={styles.image} resizeMode="contain" />
      </TouchableOpacity>
      <View style={styles.info}>
        <View style={styles.infoTop}>
          <View style={styles.names}>
            <Text style={styles.name} numberOfLines={1}>
              {item.product.name}
            </Text>
            <Text style={styles.unit}>{item.product.unit}</Text>
          </View>
          <TouchableOpacity
            onPress={() => setCartQuantity(item.product.id, 0)}
            hitSlop={12}
            accessibilityLabel={`Remove ${item.product.name}`}
          >
            <X size={22} color={COLORS.placeholder} strokeWidth={2.2} />
          </TouchableOpacity>
        </View>
        <View style={styles.infoBottom}>
          <QuantityStepper
            value={item.quantity}
            onChange={q => setCartQuantity(item.product.id, q)}
          />
          <Text style={styles.price}>{formatPrice(item.product.price * item.quantity)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar style="dark" />
      <TabTitle title="My Cart" />

      {lines.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>Add products with the green «+» button.</Text>
          <PrimaryButton
            title="Start Shopping"
            onPress={() => router.navigate('/shop')}
            style={styles.emptyButton}
          />
        </View>
      ) : (
        <>
          <FlatList
            data={lines}
            keyExtractor={l => l.product.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.checkout}
              activeOpacity={0.85}
              onPress={() => setCheckoutOpen(true)}
            >
              <Text style={styles.checkoutText}>Go to Checkout</Text>
              <View style={styles.totalTag}>
                <Text style={styles.totalText}>{formatPrice(subtotal)}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </>
      )}

      <CheckoutSheet
        visible={checkoutOpen}
        subtotal={subtotal}
        onClose={() => setCheckoutOpen(false)}
        onPlaceOrder={handlePlaceOrder}
      />
      <OrderFailedModal
        visible={!!failure}
        message={failure ?? ''}
        onClose={() => setFailure(null)}
        onRetry={() => {
          setFailure(null);
          setCheckoutOpen(true);
        }}
        onBackHome={() => {
          setFailure(null);
          router.navigate('/shop');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  list: { paddingHorizontal: SPACING.screen, paddingBottom: 10 },
  item: {
    flexDirection: 'row',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 30,
  },
  imageBox: { width: 70, justifyContent: 'center' },
  image: { width: 70, height: 65 },
  info: { flex: 1 },
  infoTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  names: { flex: 1 },
  name: { fontSize: 16, fontWeight: '700', letterSpacing: 0.1, color: COLORS.dark },
  unit: { marginTop: 5, fontSize: 14, fontWeight: '500', color: COLORS.gray },
  infoBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  price: { fontSize: 18, fontWeight: '600', letterSpacing: 0.1, color: COLORS.dark },
  footer: { paddingHorizontal: SPACING.screen, paddingVertical: 15 },
  checkout: {
    height: 67,
    borderRadius: RADIUS.button,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: { fontSize: 18, fontWeight: '600', color: COLORS.offWhite },
  totalTag: {
    position: 'absolute',
    right: 25,
    backgroundColor: '#489E67',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  totalText: { fontSize: 12, fontWeight: '600', color: COLORS.offWhite },
  emptyBox: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SPACING.screen },
  emptyTitle: { fontSize: 22, fontWeight: '600', color: COLORS.dark },
  emptyText: { marginTop: 10, fontSize: 16, color: COLORS.gray, textAlign: 'center' },
  emptyButton: { alignSelf: 'stretch', marginTop: 30 },
});
