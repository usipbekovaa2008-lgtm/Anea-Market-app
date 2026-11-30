import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import TabTitle from '../components/TabTitle';
import { PrimaryButton } from '../components/Buttons';
import { useApp } from '../context/AppContext';
import { formatPrice, getProduct, type Product } from '../data/products';

// Figma: Favorites — таңдаулы тауарлар тізімі және «Add All To Cart»
export default function FavouriteScreen() {
  const { state, addToCart } = useApp();
  const products = state.favourites
    .map(id => getProduct(id))
    .filter((p): p is Product => !!p);

  const handleAddAll = () => {
    products.forEach(p => addToCart(p.id));
    router.navigate('/cart');
  };

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.item}
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
    >
      <View style={styles.imageBox}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.names}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.unit}>{item.unit}</Text>
      </View>
      <Text style={styles.price}>{formatPrice(item.price)}</Text>
      <ChevronRight size={22} color={COLORS.dark} strokeWidth={2.2} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar style="dark" />
      <TabTitle title="Favourite" />

      {products.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No favourites yet</Text>
          <Text style={styles.emptyText}>Tap ♡ on a product page to save it here.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={products}
            keyExtractor={p => p.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
          <View style={styles.footer}>
            <PrimaryButton title="Add All To Cart" onPress={handleAddAll} />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  list: { paddingHorizontal: SPACING.screen },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 25,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  imageBox: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', marginRight: 25 },
  image: { width: 56, height: 56 },
  names: { flex: 1, marginRight: 10 },
  name: { fontSize: 16, fontWeight: '700', letterSpacing: 0.1, color: COLORS.dark },
  unit: { marginTop: 6, fontSize: 14, fontWeight: '500', color: COLORS.gray },
  price: { fontSize: 16, fontWeight: '600', color: COLORS.dark, marginRight: 12 },
  footer: { paddingHorizontal: SPACING.screen, paddingVertical: 15 },
  emptyBox: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SPACING.screen },
  emptyTitle: { fontSize: 22, fontWeight: '600', color: COLORS.dark },
  emptyText: { marginTop: 10, fontSize: 16, color: COLORS.gray, textAlign: 'center' },
});
