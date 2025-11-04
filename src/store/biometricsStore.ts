import { create } from 'zustand';
import type { Biometrics } from '../types';
import { api } from '../lib/api';

interface BiometricsState {
  data: Biometrics | null;
  loading: boolean;
  error: string | null;
  fetchBiometrics: (pilotId: string) => Promise<void>;
  syncWearable: () => Promise<void>;
  updateManualEntry: (data: Partial<Biometrics>) => void;
}

export const useBiometricsStore = create<BiometricsState>((set) => ({
  data: null,
  loading: false,
  error: null,

  fetchBiometrics: async (pilotId: string) => {
    set({ loading: true, error: null });
    try {
      const data = await api.getBiometrics(pilotId);
      set({ data, loading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch biometrics',
        loading: false,
      });
    }
  },

  syncWearable: async () => {
    set({ loading: true, error: null });
    try {
      // Simulate wearable sync
      await new Promise((resolve) => setTimeout(resolve, 1000));
      set({ loading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : 'Sync failed',
        loading: false,
      });
    }
  },

  updateManualEntry: (data: Partial<Biometrics>) => {
    set((state) => ({
      data: state.data ? { ...state.data, ...data } : null,
    }));
  },
}));
