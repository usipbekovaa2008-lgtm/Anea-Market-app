import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Heart, ShoppingCart, Store, TextSearch, User, type LucideIcon } from 'lucide-react-native';
import { COLORS } from '../theme';
import { useApp } from '../context/AppContext';

// Figma: төменгі мәзір — Shop, Explore, Cart, Favourite, Account
const TABS: Record<string, { label: string; Icon: LucideIcon }> = {
  shop: { label: 'Shop', Icon: Store },
  explore: { label: 'Explore', Icon: TextSearch },
  cart: { label: 'Cart', Icon: ShoppingCart },
  favourite: { label: 'Favourite', Icon: Heart },
  account: { label: 'Account', Icon: User },
};

export default function TabBar({ state, navigateToTab, insets }: BottomTabBarProps) {
  const { state: app } = useApp();
  const cartCount = Object.values(app.cart).reduce((sum, n) => sum + n, 0);

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) + 8 }]}>
      {state.routes.map((route, index) => {
        const tab = TABS[route.name];
        if (!tab) return null;
        const focused = state.index === index;
        const color = focused ? COLORS.primary : COLORS.dark;
        const badge = route.name === 'cart' && cartCount > 0 ? cartCount : 0;

        return (
          <Pressable
            key={route.key}
            style={styles.tab}
            onPress={() => !focused && navigateToTab(route.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={tab.label}
          >
            <View>
              <tab.Icon size={24} color={color} strokeWidth={2} />
              {badge > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{badge > 99 ? '99+' : badge}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.label, { color }]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    paddingTop: 15,
    paddingHorizontal: 10,
    // Figma: жоғары қарай түсетін жұмсақ көлеңке
    shadowColor: '#555E58',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.09,
    shadowRadius: 15,
    elevation: 12,
  },
  tab: { flex: 1, alignItems: 'center', gap: 5 },
  label: { fontSize: 12, fontWeight: '600' },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: COLORS.white, fontSize: 10, fontWeight: '700' },
});
