import { Stack } from 'expo-router';
import { AppProvider } from '@/context/AppContext';

// Figma ретімен: Splash → Onboarding → Sign In → Number → Verification → Select Location → Login → Home
export default function RootLayout() {
  return (
    <AppProvider>
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="home" options={{ animation: 'fade' }} />
      </Stack>
    </AppProvider>
  );
}
