import { create } from 'zustand';
import type { ScheduleSummary, FlightDuty } from '../types';
import { api } from '../lib/api';

interface ScheduleState {
  schedule: ScheduleSummary | null;
  duties: FlightDuty[];
  loading: boolean;
  error: string | null;
  fetchSchedule: (pilotId: string, period: string) => Promise<void>;
  fetchDuties: (pilotId: string) => Promise<void>;
  updateDuty: (dutyId: string, updates: Partial<FlightDuty>) => void;
}

export const useScheduleStore = create<ScheduleState>((set) => ({
  schedule: null,
  duties: [],
  loading: false,
  error: null,

  fetchSchedule: async (pilotId: string, period: string) => {
    set({ loading: true, error: null });
    try {
      const schedule = await api.getSchedule(pilotId, period);
      set({ schedule, duties: schedule.duties, loading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch schedule',
        loading: false,
      });
    }
  },

  fetchDuties: async (pilotId: string) => {
    set({ loading: true, error: null });
    try {
      const duties = await api.getFlightDuties(pilotId, 10);
      set({ duties, loading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : 'Failed to fetch duties',
        loading: false,
      });
    }
  },

  updateDuty: (dutyId: string, updates: Partial<FlightDuty>) => {
    set((state) => ({
      duties: state.duties.map((duty) =>
        duty.id === dutyId ? { ...duty, ...updates } : duty
      ),
    }));
  },
}));
