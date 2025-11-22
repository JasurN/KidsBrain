import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Language = 'uz' | 'ru' | 'en';

interface SettingsState {
  soundEnabled: boolean;
  musicEnabled: boolean;
  notificationsEnabled: boolean;
  language: Language;
  dailyChallengeTime: string; // HH:MM format

  // Actions
  toggleSound: () => void;
  toggleMusic: () => void;
  toggleNotifications: () => void;
  setLanguage: (lang: Language) => void;
  setDailyChallengeTime: (time: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      soundEnabled: true,
      musicEnabled: true,
      notificationsEnabled: true,
      language: 'uz',
      dailyChallengeTime: '09:00',

      toggleSound: () =>
        set((state) => ({ soundEnabled: !state.soundEnabled })),

      toggleMusic: () =>
        set((state) => ({ musicEnabled: !state.musicEnabled })),

      toggleNotifications: () =>
        set((state) => ({ notificationsEnabled: !state.notificationsEnabled })),

      setLanguage: (language) => set({ language }),

      setDailyChallengeTime: (dailyChallengeTime) => set({ dailyChallengeTime }),
    }),
    {
      name: 'kidsbrain-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useSettingsStore;
