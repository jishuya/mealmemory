import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAuthStore = create((set) => ({
  // State
  user: null,
  token: null,
  isLoggedIn: false,
  isLoading: false,

  // Actions
  setUser: (user) => set({ user, isLoggedIn: !!user }),

  setToken: async (token) => {
    if (token) {
      await AsyncStorage.setItem('token', token);
    } else {
      await AsyncStorage.removeItem('token');
    }
    set({ token });
  },

  login: async (user, token) => {
    await AsyncStorage.setItem('token', token);
    set({ user, token, isLoggedIn: true });
  },

  logout: async () => {
    await AsyncStorage.removeItem('token');
    set({ user: null, token: null, isLoggedIn: false });
  },

  loadToken: async () => {
    set({ isLoading: true });
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        set({ token });
      }
    } catch (error) {
      console.error('Failed to load token:', error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
