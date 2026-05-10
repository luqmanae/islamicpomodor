'use client';
import { create } from 'zustand';
import type { PrayerTimes } from '@/types';

interface PrayerState {
  prayerTimes: PrayerTimes | null;
  nextPrayer: { name: string; arabicName: string; minutesUntil: number } | null;
  location: { lat: number; lng: number; city?: string } | null;
  loading: boolean;
  error: string | null;
  setPrayerTimes: (times: PrayerTimes) => void;
  setNextPrayer: (p: PrayerState['nextPrayer']) => void;
  setLocation: (loc: PrayerState['location']) => void;
  setLoading: (v: boolean) => void;
  setError: (e: string | null) => void;
}

export const usePrayerStore = create<PrayerState>((set) => ({
  prayerTimes: null,
  nextPrayer: null,
  location: null,
  loading: false,
  error: null,
  setPrayerTimes: (prayerTimes) => set({ prayerTimes }),
  setNextPrayer: (nextPrayer) => set({ nextPrayer }),
  setLocation: (location) => set({ location }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
