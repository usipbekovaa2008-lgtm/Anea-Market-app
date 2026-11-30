import { ImageSourcePropType } from 'react-native';

// Figma «Online Groceries App UI» бойынша үлгі деректер (Home, Explore, Beverages).
// Суреттер Figma-дан 3x PNG болып экспортталған: assets/images/products/.

export type CategoryId =
  | 'fruits'
  | 'oil'
  | 'meat'
  | 'bakery'
  | 'dairy'
  | 'beverages';

// Figma: Filters экранындағы топтар
export type FilterKind = 'eggs' | 'noodles' | 'chips' | 'fastfood';

export interface Product {
  id: string;
  name: string;
  unit: string; // «7pcs, Price»
  price: number;
  image: ImageSourcePropType;
  category: CategoryId;
  description: string;
  kind?: FilterKind;
  brand?: string;
}

export const FILTER_KINDS: { id: FilterKind; label: string }[] = [
  { id: 'eggs', label: 'Eggs' },
  { id: 'noodles', label: 'Noodles & Pasta' },
  { id: 'chips', label: 'Chips & Crisps' },
  { id: 'fastfood', label: 'Fast Food' },
];

export const BRANDS = ['Individual Collection', 'Cocola', 'Ifad', 'Kazi Farmas'];

export interface Filters {
  kinds: FilterKind[];
  brands: string[];
}

export const NO_FILTERS: Filters = { kinds: [], brands: [] };

export const filtersCount = (f: Filters) => f.kinds.length + f.brands.length;

// Таңдалған топ/бренд болса, тек соларға сәйкес тауарлар қалады
export const applyFilters = (products: Product[], f: Filters) =>
  products.filter(
    p =>
      (f.kinds.length === 0 || (!!p.kind && f.kinds.includes(p.kind))) &&
      (f.brands.length === 0 || (!!p.brand && f.brands.includes(p.brand))),
  );

export interface Category {
  id: CategoryId;
  title: string; // Explore-дағы карточка атауы (жол ауысуымен)
  name: string; // экран тақырыбы
  image: ImageSourcePropType;
  color: string; // Figma: фон түсі (мөлдірлігімен бірге төменде қолданылады)
  background: string;
  border: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'organic-bananas',
    name: 'Organic Bananas',
    unit: '7pcs, Price',
    price: 4.99,
    image: require('../../assets/images/products/bananas.png'),
    category: 'fruits',
    description:
      'Bananas are a good source of potassium and fibre. A quick, natural snack for any time of the day.',
  },
  {
    id: 'red-apple',
    name: 'Natural Red Apple',
    unit: '1kg, Price',
    price: 4.99,
    image: require('../../assets/images/products/apple.png'),
    category: 'fruits',
    description:
      'Apples are nutritious. Apples may be good for weight loss. Apples may be good for your heart. As part of a healthful and varied diet.',
  },
  {
    id: 'bell-pepper-red',
    name: 'Bell Pepper Red',
    unit: '1kg, Price',
    price: 4.99,
    image: require('../../assets/images/products/pepper.png'),
    category: 'fruits',
    description: 'Sweet, crunchy red peppers. Great raw in salads or roasted.',
  },
  {
    id: 'ginger',
    name: 'Ginger',
    unit: '250gm, Price',
    price: 4.99,
    image: require('../../assets/images/products/ginger.png'),
    category: 'fruits',
    description: 'Fresh ginger root with a warm, spicy flavour for tea and cooking.',
  },
  {
    id: 'beef-bone',
    name: 'Beef Bone',
    unit: '1kg, Price',
    price: 4.99,
    image: require('../../assets/images/products/beef.png'),
    category: 'meat',
    description: 'Beef bones for rich broths and soups.',
  },
  {
    id: 'broiler-chicken',
    name: 'Broiler Chicken',
    unit: '1kg, Price',
    price: 4.99,
    image: require('../../assets/images/products/chicken.png'),
    category: 'meat',
    description: 'Whole fresh chicken, ready for roasting or grilling.',
  },
  {
    id: 'diet-coke',
    name: 'Diet Coke',
    unit: '355ml, Price',
    price: 1.99,
    image: require('../../assets/images/products/diet-coke.png'),
    category: 'beverages',
    description: 'Sugar-free cola in a 355 ml can.',
  },
  {
    id: 'sprite-can',
    name: 'Sprite Can',
    unit: '325ml, Price',
    price: 1.5,
    image: require('../../assets/images/products/sprite.png'),
    category: 'beverages',
    description: 'Lemon-lime soft drink in a 325 ml can.',
  },
  {
    id: 'apple-grape-juice',
    name: 'Apple & Grape Juice',
    unit: '2L, Price',
    price: 15.99,
    image: require('../../assets/images/products/apple-grape-juice.png'),
    category: 'beverages',
    description: 'Apple and grape juice blend in a 2 litre bottle.',
  },
  {
    id: 'orange-juice',
    name: 'Orange Juice',
    unit: '2L, Price',
    price: 15.99,
    image: require('../../assets/images/products/orange-juice.png'),
    category: 'beverages',
    description: 'Orange juice in a 2 litre bottle.',
  },
  {
    id: 'coca-cola-can',
    name: 'Coca Cola Can',
    unit: '325ml, Price',
    price: 4.99,
    image: require('../../assets/images/products/coca-cola.png'),
    category: 'beverages',
    description: 'Classic cola in a 325 ml can.',
  },
  {
    id: 'pepsi-can',
    name: 'Pepsi Can',
    unit: '330ml, Price',
    price: 4.99,
    image: require('../../assets/images/products/pepsi.png'),
    category: 'beverages',
    description: 'Cola in a 330 ml can.',
  },
  // Figma: Search («Egg» іздеуі)
  {
    id: 'egg-chicken-red',
    name: 'Egg Chicken Red',
    unit: '4pcs, Price',
    price: 1.99,
    image: require('../../assets/images/products/egg-red.png'),
    category: 'dairy',
    kind: 'eggs',
    brand: 'Kazi Farmas',
    description: 'Fresh brown chicken eggs from local farms.',
  },
  {
    id: 'egg-chicken-white',
    name: 'Egg Chicken White',
    unit: '180g, Price',
    price: 1.5,
    image: require('../../assets/images/products/egg-white.png'),
    category: 'dairy',
    kind: 'eggs',
    brand: 'Kazi Farmas',
    description: 'Fresh white chicken eggs.',
  },
  {
    id: 'egg-pasta',
    name: 'Egg Pasta',
    unit: '30gm, Price',
    price: 15.99,
    image: require('../../assets/images/products/egg-pasta.png'),
    category: 'bakery',
    kind: 'noodles',
    brand: 'Ifad',
    description: 'Egg pasta shells that cook in minutes.',
  },
  {
    id: 'egg-noodles',
    name: 'Egg Noodles',
    unit: '2L, Price',
    price: 15.99,
    image: require('../../assets/images/products/egg-noodles.png'),
    category: 'bakery',
    kind: 'noodles',
    brand: 'Cocola',
    description: 'Thin egg noodles for soups and stir-fries.',
  },
  {
    id: 'mayonnaise-eggless',
    name: 'Mayonnaise Eggless',
    unit: '325ml, Price',
    price: 4.99,
    image: require('../../assets/images/products/mayonnaise.png'),
    category: 'oil',
    brand: 'Individual Collection',
    description: 'Creamy eggless mayonnaise.',
  },
  {
    id: 'egg-noodles-classic',
    name: 'Egg Noodles Classic',
    unit: '330ml, Price',
    price: 4.99,
    image: require('../../assets/images/products/egg-noodles-2.png'),
    category: 'bakery',
    kind: 'noodles',
    brand: 'Cocola',
    description: 'Classic dried egg noodles.',
  },
];

// Figma: Explore — 6 санат, әрқайсысының өз түсі
export const CATEGORIES: Category[] = [
  {
    id: 'fruits',
    title: 'Fresh Fruits\n& Vegetable',
    name: 'Fruits & Vegetables',
    image: require('../../assets/images/products/cat-fruits.png'),
    color: '#53B175',
    background: 'rgba(83,177,117,0.10)',
    border: 'rgba(83,177,117,0.70)',
  },
  {
    id: 'oil',
    title: 'Cooking Oil\n& Ghee',
    name: 'Cooking Oil & Ghee',
    image: require('../../assets/images/products/cat-oil.png'),
    color: '#F8A44C',
    background: 'rgba(248,164,76,0.10)',
    border: 'rgba(248,164,76,0.70)',
  },
  {
    id: 'meat',
    title: 'Meat & Fish',
    name: 'Meat & Fish',
    image: require('../../assets/images/products/cat-meat.png'),
    color: '#F7A593',
    background: 'rgba(247,165,147,0.25)',
    border: '#F7A593',
  },
  {
    id: 'bakery',
    title: 'Bakery & Snacks',
    name: 'Bakery & Snacks',
    image: require('../../assets/images/products/cat-bakery.png'),
    color: '#D3B0E0',
    background: 'rgba(211,176,224,0.25)',
    border: '#D3B0E0',
  },
  {
    id: 'dairy',
    title: 'Dairy & Eggs',
    name: 'Dairy & Eggs',
    image: require('../../assets/images/products/cat-dairy.png'),
    color: '#FDE598',
    background: 'rgba(253,229,152,0.25)',
    border: '#FDE598',
  },
  {
    id: 'beverages',
    title: 'Beverages',
    name: 'Beverages',
    image: require('../../assets/images/products/cat-beverages.png'),
    color: '#B7DFF5',
    background: 'rgba(183,223,245,0.25)',
    border: '#B7DFF5',
  },
];

// Home: Groceries бөліміндегі шағын санаттар (Pulses, Rice)
export const GROCERY_CHIPS = [
  {
    id: 'pulses',
    name: 'Pulses',
    image: require('../../assets/images/products/pulses.png'),
    background: 'rgba(248,164,76,0.15)',
  },
  {
    id: 'rice',
    name: 'Rice',
    image: require('../../assets/images/products/rice.png'),
    background: 'rgba(83,177,117,0.15)',
  },
];

export const BANNER = require('../../assets/images/products/banner.png');

const byId = (ids: string[]) =>
  ids.map(id => PRODUCTS.find(p => p.id === id)).filter((p): p is Product => !!p);

// Home бөлімдері Figma ретімен
export const EXCLUSIVE_OFFER = byId(['organic-bananas', 'red-apple', 'bell-pepper-red']);
export const BEST_SELLING = byId(['bell-pepper-red', 'ginger', 'organic-bananas']);
export const GROCERIES = byId(['beef-bone', 'broiler-chicken', 'organic-bananas']);

export const getProduct = (id: string) => PRODUCTS.find(p => p.id === id);
export const getCategory = (id: string) => CATEGORIES.find(c => c.id === id);
export const productsInCategory = (id: string) => PRODUCTS.filter(p => p.category === id);
export const searchProducts = (query: string) => {
  const q = query.trim().toLowerCase();
  return q ? PRODUCTS.filter(p => p.name.toLowerCase().includes(q)) : [];
};

// Checkout: жеткізу тәсілдері және промокодтар
export const DELIVERY_METHODS = [
  { id: 'standard', label: 'Standard', fee: 0 },
  { id: 'express', label: 'Express', fee: 2 },
];
export const PROMO_CODES = [{ id: 'SAVE10', label: 'SAVE10 · 10% off', percent: 10 }];

export const formatPrice = (price: number) => `$${price.toFixed(2)}`;
