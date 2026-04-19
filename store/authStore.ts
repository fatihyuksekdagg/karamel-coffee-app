import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  name: string;
  email: string;
  points: number;
  stamps: number;
  tier: 'bronze' | 'silver' | 'gold';
  memberSince: string;
  favoriteProduct: string;
  totalOrders: number;
}

const MOCK_USER: User = {
  id: '1',
  name: 'Ayşe Yılmaz',
  email: 'test@karamel.com',
  points: 850,
  stamps: 4,
  tier: 'silver',
  memberSince: 'Ocak 2024',
  favoriteProduct: 'Signature Latte',
  totalOrders: 47,
};

interface AuthStore {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loadUser: () => Promise<void>;
  updatePoints: (amount: number) => void;
  addStamp: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isLoggedIn: false,
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 1200));
    if (email === 'test@karamel.com' && password === '123456') {
      await AsyncStorage.setItem('user', JSON.stringify(MOCK_USER));
      set({ user: MOCK_USER, isLoggedIn: true, isLoading: false });
      return true;
    }
    set({ isLoading: false });
    return false;
  },

  logout: async () => {
    await AsyncStorage.removeItem('user');
    set({ user: null, isLoggedIn: false });
  },

  loadUser: async () => {
    const stored = await AsyncStorage.getItem('user');
    if (stored) {
      set({ user: JSON.parse(stored), isLoggedIn: true });
    }
  },

  updatePoints: (amount) => {
    const { user } = get();
    if (!user) return;
    const updated = { ...user, points: user.points + amount };
    set({ user: updated });
    AsyncStorage.setItem('user', JSON.stringify(updated));
  },

  addStamp: () => {
    const { user } = get();
    if (!user) return;
    const stamps = user.stamps >= 5 ? 0 : user.stamps + 1;
    const updated = { ...user, stamps };
    set({ user: updated });
    AsyncStorage.setItem('user', JSON.stringify(updated));
  },
}));
