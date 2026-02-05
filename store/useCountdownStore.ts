import { create } from 'zustand';

interface CountdownState {
   mode: 'clock' | 'countdown';
   status: 'idle' | 'running' | 'paused' | 'finished';
   remainingSeconds: number;
   totalSeconds: number;
   setMode: (mode: 'clock' | 'countdown') => void;
   startCountdown: (hours: number, minutes: number) => void;
   tick: () => void;
   stopCountdown: () => void;
   resetCountdown: () => void;
   finishCountdown: () => void;
}

export const useCountdownStore = create<CountdownState>((set, get) => ({
   mode: 'clock',
   status: 'idle',
   remainingSeconds: 0,
   totalSeconds: 0,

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

   resetCountdown: () => set((state) => ({
      status: 'running',
      remainingSeconds: state.totalSeconds
   })),

   finishCountdown: () => set({ status: 'finished' }),
}));