import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import TabBar from '@/components/TabBar';
import { useApp } from '@/context/AppContext';

// Төменгі мәзірі бар экрандар: Shop (Home), Explore, Cart, Favourite, Account
export default function TabsLayout() {
  const { state } = useApp();

  if (!state.user) return <Redirect href="/login" />;

  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={props => <TabBar {...props} />}>
      <Tabs.Screen name="shop" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="cart" />
      <Tabs.Screen name="favourite" />
      <Tabs.Screen name="account" />
    </Tabs>
  );
}
