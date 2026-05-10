export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'break';

export type Theme = 'light' | 'dark' | 'auto';

export type AccentColor = 'sand' | 'olive' | 'navy' | 'gold' | 'rose' | 'teal';

export type BackgroundScene =
  | 'none'
  | 'rain'
  | 'mosque'
  | 'nightSky'
  | 'library'
  | 'desert'
  | 'lofi'
  | 'ottoman';

export type AmbientSound =
  | 'none'
  | 'rain'
  | 'cafe'
  | 'oud'
  | 'birds'
  | 'whitenoise';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  pomodorosPlanned: number;
  pomodorosCompleted: number;
  createdAt: number;
}

export interface TimerSettings {
  focusDuration: number;       // minutes
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;   // after N sessions
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  tickSound: boolean;
}

export interface AppSettings {
  theme: Theme;
  accentColor: AccentColor;
  background: BackgroundScene;
  ambientSound: AmbientSound;
  ambientVolume: number;       // 0-1
  notificationsEnabled: boolean;
  prayerNotifications: boolean;
  minutesBeforePrayerAlert: number;
  masjidMode: boolean;
  calculationMethod: number;   // Aladhan method ID
  showArabicText: boolean;
  showTransliteration: boolean;
  showTranslation: boolean;
  language: 'en' | 'ar';
}

export interface PrayerTime {
  name: string;
  arabicName: string;
  time: string;       // "HH:mm"
  timestamp: number;  // Unix ms
}

export interface PrayerTimes {
  fajr: PrayerTime;
  sunrise: PrayerTime;
  dhuhr: PrayerTime;
  asr: PrayerTime;
  maghrib: PrayerTime;
  isha: PrayerTime;
  date: string;
}

export interface IslamicContent {
  type: 'dhikr' | 'quran' | 'hadith' | 'dua';
  arabic?: string;
  transliteration?: string;
  translation: string;
  source?: string;
}

export interface FocusSession {
  id: string;
  date: string;       // YYYY-MM-DD
  duration: number;   // minutes
  completed: boolean;
  taskId?: string;
}

export interface DailyStats {
  date: string;
  sessionsCompleted: number;
  totalFocusMinutes: number;
  streak: number;
}

export interface UserStats {
  totalSessions: number;
  totalFocusMinutes: number;
  currentStreak: number;
  longestStreak: number;
  todaySessions: number;
  todayMinutes: number;
  sessions: FocusSession[];
}
