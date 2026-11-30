import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { ChevronDown } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import BlurBackground from '../components/BlurBackground';
import MapIllustration from '../components/MapIllustration';
import { BackButton, PrimaryButton } from '../components/Buttons';

const ZONES = ['Almaty', 'Astana', 'Shymkent', 'Karaganda', 'Aktobe'];
const AREAS: Record<string, string[]> = {
  Almaty: ['Bostandyk', 'Medeu', 'Almaly', 'Auezov'],
  Astana: ['Yesil', 'Nura', 'Saryarka', 'Almaty district'],
  Shymkent: ['Al-Farabi', 'Enbekshi', 'Abay'],
  Karaganda: ['Kazybek bi', 'Alikhan Bokeikhan'],
  Aktobe: ['Astana district', 'Almaty district'],
};

type DropdownProps = {
  label: string;
  value: string;
  placeholder: string;
  options: string[];
  open: boolean;
  onToggle: () => void;
  onSelect: (v: string) => void;
};

function Dropdown({ label, value, placeholder, options, open, onToggle, onSelect }: DropdownProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.select} activeOpacity={0.7} onPress={onToggle}>
        <Text style={[styles.selectText, !value && styles.placeholder]}>{value || placeholder}</Text>
        <ChevronDown size={20} color={COLORS.gray} strokeWidth={2.2} />
      </TouchableOpacity>
      {open && (
        <View style={styles.options}>
          {options.map((o) => (
            <TouchableOpacity key={o} style={styles.option} onPress={() => onSelect(o)}>
              <Text style={[styles.optionText, o === value && styles.optionActive]}>{o}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

// Figma: Select Location — карта суреті, Your Zone / Your Area, Submit
export default function SelectLocationScreen() {
  const { state, update } = useApp();
  const [zone, setZone] = useState(ZONES.includes(state.zone) ? state.zone : ZONES[0]);
  const [area, setArea] = useState(state.area);

  const handleSubmit = () => {
    if (!area) {
      Alert.alert('Select your area', 'Please choose your area to continue.');
      return;
    }
    update({ zone, area });
    // Account → Delivery Address арқылы ашылса, кері қайтамыз
    if (state.user) router.back();
    else router.push('/login');
  };
  const [openField, setOpenField] = useState<'zone' | 'area' | null>(null);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlurBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          <BackButton onPress={() => router.back()} />

          <View style={styles.illustration}>
            <MapIllustration />
          </View>

          <Text style={styles.title}>Select Your Location</Text>
          <Text style={styles.subtitle}>
            Switch on your location to stay in tune with{'\n'}what’s happening in your area
          </Text>

          <Dropdown
            label="Your Zone"
            value={zone}
            placeholder="Select your zone"
            options={ZONES}
            open={openField === 'zone'}
            onToggle={() => setOpenField(openField === 'zone' ? null : 'zone')}
            onSelect={(z) => {
              setZone(z);
              setArea('');
              setOpenField(null);
            }}
          />

          <Dropdown
            label="Your Area"
            value={area}
            placeholder="Types of your area"
            options={AREAS[zone]}
            open={openField === 'area'}
            onToggle={() => setOpenField(openField === 'area' ? null : 'area')}
            onSelect={(a) => {
              setArea(a);
              setOpenField(null);
            }}
          />

          <PrimaryButton
            title="Submit"
            style={styles.submit}
            onPress={handleSubmit}
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },
  safeArea: { flex: 1 },
  container: { flexGrow: 1, paddingHorizontal: SPACING.screen, paddingBottom: 30 },
  illustration: { alignItems: 'center', marginTop: 40, marginBottom: 40 },
  title: { fontSize: 26, fontWeight: '600', color: COLORS.dark, textAlign: 'center' },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 15,
    marginBottom: 100,
  },
  // Figma: өріс биіктігі 79 = атау 29 + 10 + мән 29 + 11 + сызық
  field: { marginBottom: 30 },
  label: { fontSize: 16, lineHeight: 29, fontWeight: '600', color: COLORS.gray, marginBottom: 10 },
  select: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 11,
  },
  selectText: { fontSize: 18, lineHeight: 29, fontWeight: '500', color: COLORS.dark },
  placeholder: { color: COLORS.placeholder },
  options: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    marginTop: 8,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
  },
  option: { paddingVertical: 12, paddingHorizontal: 14 },
  optionText: { fontSize: 16, color: COLORS.dark },
  optionActive: { color: COLORS.primary, fontWeight: '600' },
  submit: { marginTop: 10 },
});
