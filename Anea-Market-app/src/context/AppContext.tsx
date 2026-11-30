import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  name: string;
  email: string;
}

export interface AppState {
  phone: string;
  zone: string;
  area: string;
  user: User | null;
  cart: Record<string, number>; // тауар id → саны
  favourites: string[]; // тауар id-лері
}

interface AppContextValue {
  state: AppState;
  ready: boolean; // AsyncStorage-тен жүктеліп болды ма
  update: (patch: Partial<AppState>) => void;
  addToCart: (productId: string, quantity?: number) => void;
  toggleFavourite: (productId: string) => void;
}

const STORAGE_KEY = 'nectar';

const defaultState: AppState = {
  phone: '',
  zone: 'Almaty',
  area: '',
  user: null,
  cart: {},
  favourites: [],
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const [ready, setReady] = useState(false);

  // Іске қосылғанда сақталған күйді оқимыз
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(saved => {
        if (saved) setState({ ...defaultState, ...JSON.parse(saved) });
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  // Күй өзгерген сайын сақтаймыз (жүктеліп болғаннан кейін ғана)
  useEffect(() => {
    if (ready) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  const update = useCallback((patch: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...patch }));
  }, []);

  const addToCart = useCallback((productId: string, quantity = 1) => {
    setState(prev => ({
      ...prev,
      cart: { ...prev.cart, [productId]: (prev.cart[productId] ?? 0) + quantity },
    }));
  }, []);

  const toggleFavourite = useCallback((productId: string) => {
    setState(prev => ({
      ...prev,
      favourites: prev.favourites.includes(productId)
        ? prev.favourites.filter(id => id !== productId)
        : [...prev.favourites, productId],
    }));
  }, []);

  return (
    <AppContext.Provider value={{ state, ready, update, addToCart, toggleFavourite }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp тек AppProvider ішінде қолданылады');
  return ctx;
}
