import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router, type Href } from 'expo-router';
import {
  Bell,
  ChevronRight,
  CircleQuestionMark,
  CreditCard,
  IdCard,
  Info,
  LogOut,
  MapPin,
  Pencil,
  ShoppingBag,
  Ticket,
  type LucideIcon,
} from 'lucide-react-native';
import { COLORS, RADIUS, SPACING } from '../theme';
import { useApp } from '../context/AppContext';

// Href берілмесе — бөлім әлі дайын емес
const ITEMS: { label: string; Icon: LucideIcon; href?: Href }[] = [
  { label: 'Orders', Icon: ShoppingBag },
  { label: 'My Details', Icon: IdCard },
  { label: 'Delivery Address', Icon: MapPin, href: '/select-location' },
  { label: 'Payment Methods', Icon: CreditCard },
  { label: 'Promo Code', Icon: Ticket },
  { label: 'Notifications', Icon: Bell },
  { label: 'Help', Icon: CircleQuestionMark },
  { label: 'About', Icon: Info },
];

// Figma: Account — аватар, аты, email, бөлімдер тізімі, Log Out
export default function AccountScreen() {
  const { state, update } = useApp();
  const name = state.user?.name || 'Guest';
  const email = state.user?.email ?? '';

  const handleLogout = () => {
    update({ user: null });
    router.replace('/login');
  };

  const open = (item: (typeof ITEMS)[number]) => {
    if (item.href) router.push(item.href);
    else Alert.alert(item.label, 'This section will be available soon.');
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.profileText}>
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>
                {name}
              </Text>
              <Pencil size={16} color={COLORS.primary} strokeWidth={2.2} />
            </View>
            {!!email && <Text style={styles.email}>{email}</Text>}
          </View>
        </View>

        {ITEMS.map(item => (
          <TouchableOpacity
            key={item.label}
            style={styles.row}
            activeOpacity={0.7}
            onPress={() => open(item)}
          >
            <item.Icon size={22} color={COLORS.dark} strokeWidth={2} />
            <Text style={styles.rowText}>{item.label}</Text>
            <ChevronRight size={22} color={COLORS.dark} strokeWidth={2.2} />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.logout} activeOpacity={0.8} onPress={handleLogout}>
          <LogOut size={22} color={COLORS.primary} strokeWidth={2.2} style={styles.logoutIcon} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  content: { paddingBottom: 25 },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: SPACING.screen,
    paddingTop: 20,
    paddingBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 27,
    backgroundColor: 'rgba(83,177,117,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 26, fontWeight: '700', color: COLORS.primary },
  profileText: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { flexShrink: 1, fontSize: 20, fontWeight: '700', color: COLORS.dark },
  email: { marginTop: 4, fontSize: 16, color: COLORS.gray },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginHorizontal: SPACING.screen,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowText: { flex: 1, fontSize: 18, fontWeight: '600', color: COLORS.dark },
  logout: {
    height: 67,
    marginHorizontal: SPACING.screen,
    marginTop: 50,
    borderRadius: RADIUS.button,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutIcon: { position: 'absolute', left: 25 },
  logoutText: { fontSize: 18, fontWeight: '600', color: COLORS.primary },
});
