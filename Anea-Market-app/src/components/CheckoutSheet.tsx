import React, { useState, type ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronDown, ChevronRight, X } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import { PrimaryButton } from './Buttons';
import { CardIcon } from './Illustrations';
import { DELIVERY_METHODS, PROMO_CODES, formatPrice } from '../data/products';

export interface CheckoutResult {
  deliveryId: string | null;
  total: number;
}

function Row({
  label,
  value,
  open,
  onPress,
  children,
}: {
  label: string;
  value: ReactNode;
  open?: boolean;
  onPress?: () => void;
  children?: ReactNode;
}) {
  const Chevron = open ? ChevronDown : ChevronRight;
  return (
    <View style={styles.rowWrap}>
      <TouchableOpacity style={styles.row} onPress={onPress} disabled={!onPress} activeOpacity={0.7}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.valueBox}>
          {typeof value === 'string' ? <Text style={styles.value}>{value}</Text> : value}
          <Chevron size={22} color={COLORS.dark} strokeWidth={2.2} />
        </View>
      </TouchableOpacity>
      {open && <View style={styles.options}>{children}</View>}
    </View>
  );
}

function Option({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.option} onPress={onPress}>
      <Text style={[styles.optionText, selected && styles.optionSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

// Figma: Checkout — My Cart үстінен ашылатын төменгі парақ
export default function CheckoutSheet({
  visible,
  subtotal,
  onClose,
  onPlaceOrder,
}: {
  visible: boolean;
  subtotal: number;
  onClose: () => void;
  onPlaceOrder: (result: CheckoutResult) => void;
}) {
  const insets = useSafeAreaInsets();
  const [openRow, setOpenRow] = useState<'delivery' | 'promo' | null>(null);
  const [deliveryId, setDeliveryId] = useState<string | null>(null);
  const [promoId, setPromoId] = useState<string | null>(null);

  const delivery = DELIVERY_METHODS.find(d => d.id === deliveryId);
  const promo = PROMO_CODES.find(p => p.id === promoId);
  const discount = promo ? (subtotal * promo.percent) / 100 : 0;
  const total = subtotal - discount + (delivery?.fee ?? 0);

  const toggleRow = (row: 'delivery' | 'promo') => setOpenRow(r => (r === row ? null : row));

  return (
    <Modal
      visible={visible}
      transparent
      statusBarTranslucent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close checkout" />
      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 10) + 15 }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Checkout</Text>
          <TouchableOpacity onPress={onClose} hitSlop={12} accessibilityLabel="Close">
            <X size={26} color={COLORS.dark} strokeWidth={2.2} />
          </TouchableOpacity>
        </View>

        <Row
          label="Delivery"
          value={delivery ? `${delivery.label}${delivery.fee ? ` · ${formatPrice(delivery.fee)}` : ' · Free'}` : 'Select Method'}
          open={openRow === 'delivery'}
          onPress={() => toggleRow('delivery')}
        >
          {DELIVERY_METHODS.map(d => (
            <Option
              key={d.id}
              label={`${d.label} — ${d.fee ? formatPrice(d.fee) : 'Free'}`}
              selected={d.id === deliveryId}
              onPress={() => {
                setDeliveryId(d.id);
                setOpenRow(null);
              }}
            />
          ))}
        </Row>
        <Row label="Payment" value={<CardIcon />} />
        <Row
          label="Promo Code"
          value={promo ? promo.id : 'Pick discount'}
          open={openRow === 'promo'}
          onPress={() => toggleRow('promo')}
        >
          <Option
            label="No discount"
            selected={!promoId}
            onPress={() => {
              setPromoId(null);
              setOpenRow(null);
            }}
          />
          {PROMO_CODES.map(p => (
            <Option
              key={p.id}
              label={p.label}
              selected={p.id === promoId}
              onPress={() => {
                setPromoId(p.id);
                setOpenRow(null);
              }}
            />
          ))}
        </Row>
        <Row label="Total Cost" value={formatPrice(total)} />

        <Text style={styles.terms}>
          By placing an order you agree to our{'\n'}
          <Text style={styles.termsBold}>Terms</Text> And{' '}
          <Text style={styles.termsBold}>Conditions</Text>
        </Text>

        <PrimaryButton title="Place Order" onPress={() => onPlaceOrder({ deliveryId, total })} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  sheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: SPACING.screen,
    paddingTop: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 25,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginHorizontal: -SPACING.screen,
    paddingHorizontal: SPACING.screen,
  },
  title: { fontSize: 24, fontWeight: '600', color: COLORS.dark },
  rowWrap: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  label: { fontSize: 18, fontWeight: '600', color: COLORS.gray },
  valueBox: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  value: { fontSize: 16, fontWeight: '600', color: COLORS.dark },
  options: { paddingBottom: 12, gap: 2 },
  option: { paddingVertical: 8, paddingHorizontal: 4 },
  optionText: { fontSize: 16, color: COLORS.dark },
  optionSelected: { color: COLORS.primary, fontWeight: '600' },
  terms: {
    marginTop: 20,
    marginBottom: 25,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '600',
    color: COLORS.gray,
  },
  termsBold: { color: COLORS.dark },
});
