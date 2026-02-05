import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface SettingsState {
   is24Hour: boolean;
   showSeconds: boolean;
   textColor: string;
   themeId: string;

   toggleFormat: () => void;
   toggleSeconds: () => void;
   setTextColor: (color: string) => void;
   setThemeId: (id: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
   persist(
      (set) => ({
         is24Hour: true,
         showSeconds: true,
         textColor: '#FFFFFF',
         themeId: 'deepSpace',

         toggleFormat: () => set((state) => ({ is24Hour: !state.is24Hour })),
         toggleSeconds: () => set((state) => ({ showSeconds: !state.showSeconds })),
         setTextColor: (color) => set({ textColor: color }),
         setThemeId: (id) => set({ themeId: id }),
      }),
      {
         name: 'settings-storage',
         storage: createJSONStorage(() => AsyncStorage),
      }
   )
);