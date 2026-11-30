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
import { CATEGORIES, type Category } from '../data/products';

const GAP = 15;

// Figma: Explore — «Find Products», іздеу, түрлі түсті санат карточкалары (2 баған)
export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const { width } = useWindowDimensions();
  const cardWidth = (width - SPACING.screen * 2 - GAP) / 2;

  const q = query.trim().toLowerCase();
  const categories = q
    ? CATEGORIES.filter(c => c.name.toLowerCase().includes(q))
    : CATEGORIES;

  const renderItem = ({ item }: { item: Category }) => (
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
      <Text style={styles.title}>Find Products</Text>
      <SearchBar value={query} onChangeText={setQuery} style={styles.search} />
      <FlatList
        data={categories}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>Nothing found</Text>}
      />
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
  search: { marginHorizontal: SPACING.screen, marginTop: 28 },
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
