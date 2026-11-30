import React from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { MapPin } from 'lucide-react-native';
import { COLORS, RADIUS, SPACING } from '../theme';
import CarrotLogo from '../components/CarrotLogo';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import {
  BANNER,
  BEST_SELLING,
  EXCLUSIVE_OFFER,
  GROCERIES,
  GROCERY_CHIPS,
  type Product,
} from '../data/products';

const goToExplore = () => router.navigate('/explore');

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity onPress={goToExplore} hitSlop={10}>
        <Text style={styles.seeAll}>See all</Text>
      </TouchableOpacity>
    </View>
  );
}

function ProductRow({ data }: { data: Product[] }) {
  return (
    <FlatList
      horizontal
      data={data}
      keyExtractor={item => item.id}
      renderItem={({ item }) => <ProductCard product={item} />}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    />
  );
}

// Figma: Home Screen — логотип, мекенжай, іздеу, баннер, Exclusive Offer, Best Selling, Groceries
export default function HomeScreen() {
  const { state } = useApp();
  const { width } = useWindowDimensions();
  const bannerWidth = width - SPACING.screen * 2;
  const location = [state.zone, state.area].filter(Boolean).join(', ');

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.logo}>
          <CarrotLogo size={30} />
        </View>

        {!!location && (
          <View style={styles.location}>
            <MapPin size={18} color={COLORS.location} fill={COLORS.location} stroke={COLORS.white} />
            <Text style={styles.locationText}>{location}</Text>
          </View>
        )}

        <SearchBar style={styles.search} onPress={goToExplore} />

        <Image
          source={BANNER}
          style={[styles.banner, { width: bannerWidth, height: (bannerWidth * 351) / 1111 }]}
          resizeMode="contain"
        />

        <SectionHeader title="Exclusive Offer" />
        <ProductRow data={EXCLUSIVE_OFFER} />

        <SectionHeader title="Best Selling" />
        <ProductRow data={BEST_SELLING} />

        <SectionHeader title="Groceries" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          {GROCERY_CHIPS.map(chip => (
            <View key={chip.id} style={[styles.chip, { backgroundColor: chip.background }]}>
              <Image source={chip.image} style={styles.chipImage} resizeMode="contain" />
              <Text style={styles.chipText}>{chip.name}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={styles.groceries}>
          <ProductRow data={GROCERIES} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  content: { paddingBottom: 25 },
  logo: { alignItems: 'center', marginTop: 14 },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  locationText: { fontSize: 18, fontWeight: '600', color: COLORS.location },
  search: { marginHorizontal: SPACING.screen, marginTop: 20 },
  banner: { alignSelf: 'center', marginTop: 20, borderRadius: 8 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.screen,
    marginTop: 30,
    marginBottom: 20,
  },
  sectionTitle: { fontSize: 24, fontWeight: '600', color: COLORS.dark },
  seeAll: { fontSize: 16, fontWeight: '600', color: COLORS.primary },
  row: { paddingHorizontal: SPACING.screen, gap: 15 },
  chip: {
    width: 248,
    height: 105,
    borderRadius: RADIUS.card,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 17,
    gap: 15,
  },
  chipImage: { width: 72, height: 72 },
  chipText: { fontSize: 20, fontWeight: '600', color: COLORS.chipText },
  groceries: { marginTop: 20 },
});
