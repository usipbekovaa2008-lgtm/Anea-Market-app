import React from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router, useLocalSearchParams } from 'expo-router';
import { COLORS, SPACING } from '../theme';
import ScreenHeader from '../components/ScreenHeader';
import ProductCard from '../components/ProductCard';
import FilterButton from '../components/FilterButton';
import { useApp } from '../context/AppContext';
import { applyFilters, getCategory, productsInCategory } from '../data/products';

const GAP = 15;

// Figma: Beverages — санат тауарлары 2 бағанмен. Кез келген санат үшін ортақ экран.
export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const cardWidth = (width - SPACING.screen * 2 - GAP) / 2;

  const { state } = useApp();
  const category = getCategory(id);
  const all = productsInCategory(id);
  const products = applyFilters(all, state.filters);
  const emptyText =
    all.length === 0 ? 'No products in this category yet' : 'No products match the filters';

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />
      <ScreenHeader
        title={category?.name ?? 'Products'}
        onBack={() => router.back()}
        right={<FilterButton />}
      />
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ProductCard product={item} width={cardWidth} />}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.empty}>{emptyText}</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  list: { paddingHorizontal: SPACING.screen, paddingTop: 20, paddingBottom: 25, gap: GAP },
  column: { gap: GAP },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16, color: COLORS.gray },
});
