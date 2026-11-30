import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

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
  update: (patch: Partial<AppState>) => void;
}

const STORAGE_KEY = 'nectar';

const defaultState: AppState = {
  phone: '',
  zone: 'Almaty',
  area: '',
  user: null,
};

function loadState(): AppState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState;
  } catch {
    return defaultState;
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const update = (patch: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...patch }));
  };

  return (
    <AppContext.Provider value={{ state, update }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp тек AppProvider ішінде қолданылады');
  return ctx;
}