import React, { useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, RADIUS, SPACING } from '../theme';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import FilterButton from '../components/FilterButton';
import { useApp } from '../context/AppContext';
import { CATEGORIES, applyFilters, searchProducts, type Category } from '../data/products';

const GAP = 15;

// Figma: Explore — «Find Products», іздеу, түрлі түсті санаттар (2 баған).
// Іздеу өрісіне мәтін енгізілсе — Figma: Search (тауарлар торы + сүзгі белгісі).
export default function ExploreScreen() {
  const { state } = useApp();
  const [query, setQuery] = useState('');
  const { width } = useWindowDimensions();
  const cardWidth = (width - SPACING.screen * 2 - GAP) / 2;
  const searching = query.trim().length > 0;
  const results = applyFilters(searchProducts(query), state.filters);

  const renderCategory = ({ item }: { item: Category }) => (
    <TouchableOpacity
      style={[
        styles.card,
        { width: cardWidth, backgroundColor: item.background, borderColor: item.border },
      ]}
      activeOpacity={0.8}
      onPress={() => router.push({ pathname: '/category/[id]', params: { id: item.id } })}
    >
      <View style={styles.imageBox}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar style="dark" />
      {!searching && <Text style={styles.title}>Find Products</Text>}
      <View style={[styles.searchRow, searching && styles.searchRowTop]}>
        <SearchBar value={query} onChangeText={setQuery} style={styles.search} />
        {searching && <FilterButton />}
      </View>

      {searching ? (
        <FlatList
          key="results"
          data={results}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <ProductCard product={item} width={cardWidth} />}
          numColumns={2}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={<Text style={styles.empty}>Nothing found</Text>}
        />
      ) : (
        <FlatList
          key="categories"
          data={CATEGORIES}
          keyExtractor={item => item.id}
          renderItem={renderCategory}
          numColumns={2}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  title: {
    marginTop: 14,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.dark,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginHorizontal: SPACING.screen,
    marginTop: 28,
  },
  searchRowTop: { marginTop: 10 },
  search: { flex: 1 },
  list: { paddingHorizontal: SPACING.screen, paddingTop: 20, paddingBottom: 25, gap: GAP },
  column: { gap: GAP },
  card: {
    height: 189,
    borderWidth: 1,
    borderRadius: RADIUS.card,
    paddingHorizontal: 10,
    paddingTop: 25,
    alignItems: 'center',
  },
  imageBox: { width: '75%', height: 80, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: '100%' },
  cardTitle: {
    marginTop: 'auto',
    marginBottom: 20,
    minHeight: 44,
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    letterSpacing: 0.1,
    color: COLORS.dark,
  },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16, color: COLORS.gray },
});
