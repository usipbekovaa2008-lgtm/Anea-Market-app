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
}

interface AppContextValue {
  state: AppState;
  ready: boolean; // AsyncStorage-тен жүктеліп болды ма
  update: (patch: Partial<AppState>) => void;
}

const STORAGE_KEY = 'nectar';

const defaultState: AppState = {
  phone: '',
  zone: 'Almaty',
  area: '',
  user: null,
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

  return (
    <AppContext.Provider value={{ state, ready, update }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp тек AppProvider ішінде қолданылады');
  return ctx;
}
