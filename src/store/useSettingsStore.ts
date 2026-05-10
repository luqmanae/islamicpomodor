'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppSettings, TimerSettings, AccentColor, Theme, BackgroundScene, AmbientSound } from '@/types';

interface SettingsState {
  app: AppSettings;
  timer: TimerSettings;
  setTheme: (theme: Theme) => void;
  setAccentColor: (color: AccentColor) => void;
  setBackground: (bg: BackgroundScene) => void;
  setAmbientSound: (sound: AmbientSound) => void;
  setAmbientVolume: (vol: number) => void;
  setMasjidMode: (v: boolean) => void;
  setTimerSetting: <K extends keyof TimerSettings>(key: K, value: TimerSettings[K]) => void;
  setAppSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
}

const defaultApp: AppSettings = {
  theme: 'auto',
  accentColor: 'sand',
  background: 'none',
  ambientSound: 'none',
  ambientVolume: 0.4,
  notificationsEnabled: true,
  prayerNotifications: true,
  minutesBeforePrayerAlert: 10,
  masjidMode: false,
  calculationMethod: 2,
  showArabicText: true,
  showTransliteration: true,
  showTranslation: true,
  language: 'en',
};

const defaultTimer: TimerSettings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartFocus: false,
  tickSound: false,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      app: defaultApp,
      timer: defaultTimer,
      setTheme: (theme) => set((s) => ({ app: { ...s.app, theme } })),
      setAccentColor: (accentColor) => set((s) => ({ app: { ...s.app, accentColor } })),
      setBackground: (background) => set((s) => ({ app: { ...s.app, background } })),
      setAmbientSound: (ambientSound) => set((s) => ({ app: { ...s.app, ambientSound } })),
      setAmbientVolume: (ambientVolume) => set((s) => ({ app: { ...s.app, ambientVolume } })),
      setMasjidMode: (masjidMode) => set((s) => ({ app: { ...s.app, masjidMode } })),
      setTimerSetting: (key, value) =>
        set((s) => ({ timer: { ...s.timer, [key]: value } })),
      setAppSetting: (key, value) =>
        set((s) => ({ app: { ...s.app, [key]: value } })),
    }),
    { name: 'fb-settings' }
  )
);
