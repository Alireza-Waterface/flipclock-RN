import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface CountdownPreset {
   id: string;
   totalSeconds: number;
}

interface CountdownState {
   mode: 'clock' | 'countdown';
   status: 'idle' | 'running' | 'paused' | 'finished';
   remainingSeconds: number;
   totalSeconds: number;
   presets: CountdownPreset[];

   setMode: (mode: 'clock' | 'countdown') => void;
   startCountdown: (hours: number, minutes: number) => void;
   startPreset: (totalSeconds: number) => void;
   tick: () => void;
   stopCountdown: () => void;
   resetCountdown: () => void;
   finishCountdown: () => void;

   addPreset: (hours: number, minutes: number) => boolean;
   removePreset: (id: string) => void;
}

export const useCountdownStore = create<CountdownState>()(
   persist(
      (set, get) => ({
         mode: 'clock',
         status: 'idle',
         remainingSeconds: 0,
         totalSeconds: 0,
         presets: [],

         setMode: (mode) => set({ mode }),

         startCountdown: (h, m) => {
            const total = h * 3600 + m * 60;
            set({
               mode: 'countdown',
               status: 'running',
               totalSeconds: total,
               remainingSeconds: total,
            });
         },

         startPreset: (total) => {
            set({
               mode: 'countdown',
               status: 'running',
               totalSeconds: total,
               remainingSeconds: total,
            });
         },

         tick: () => {
            const { remainingSeconds, status } = get();
            if (status !== 'running') return;
            if (remainingSeconds > 0) {
               set({ remainingSeconds: remainingSeconds - 1 });
            } else {
               get().finishCountdown();
            }
         },

         stopCountdown: () => set({ mode: 'clock', status: 'idle', remainingSeconds: 0 }),
         resetCountdown: () => set((state) => ({ status: 'running', remainingSeconds: state.totalSeconds })),
         finishCountdown: () => set({ status: 'finished' }),

         addPreset: (h, m) => {
            const total = h * 3600 + m * 60;
            if (total === 0) return false;

            const exists = get().presets.some(p => p.totalSeconds === total);
            if (exists) {
               return false;
            }

            const newPreset: CountdownPreset = {
               id: Date.now().toString(),
               totalSeconds: total,
            };

            set((state) => ({
               presets: [...state.presets, newPreset]
            }));

            return true;
         },

         removePreset: (id) => {
            set((state) => ({
               presets: state.presets.filter(p => p.id !== id)
            }));
         }
      }),
      {
         name: 'countdown-storage',
         storage: createJSONStorage(() => AsyncStorage),
         partialize: (state) => ({ presets: state.presets }),
      }
   )
);