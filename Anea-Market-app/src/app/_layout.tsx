import { Stack } from 'expo-router';
import { AppProvider } from '@/context/AppContext';

// Figma ретімен: Splash → Onboarding → Sign In → Number → Verification → Select Location → Login
// → (tabs): Shop, Explore, Cart, Favourite, Account; одан әрі Product Detail, санат (Beverages)
export default function RootLayout() {
  return (
    <AppProvider>
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="filters" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="order-accepted" options={{ animation: 'fade', gestureEnabled: false }} />
      </Stack>
    </AppProvider>
  );
}
