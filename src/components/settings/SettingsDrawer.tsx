'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Timer, Palette, Volume2, Bell } from 'lucide-react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { Switch } from '@/components/ui/Switch';
import { Slider } from '@/components/ui/Slider';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { Theme, AccentColor, BackgroundScene, AmbientSound, AppSettings, TimerSettings as TimerSettingsType } from '@/types';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

const tabs = ['Timer', 'Appearance', 'Audio', 'Notifications'] as const;
type Tab = typeof tabs[number];

export function SettingsDrawer({ open, onClose }: SettingsDrawerProps) {
  const [tab, setTab] = useState<Tab>('Timer');
  const { app, timer, setAppSetting, setTimerSetting, setTheme, setAccentColor, setBackground, setAmbientSound, setAmbientVolume } = useSettingsStore();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 380 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-80 bg-[var(--app-surface)] border-l border-[var(--app-border)] flex flex-col shadow-[var(--shadow-elevated)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--app-border)]">
              <h2 className="text-sm font-semibold text-[var(--app-text)]">Settings</h2>
              <Button variant="icon" size="sm" onClick={onClose} className="p-1.5">
                <X size={15} />
              </Button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 px-3 py-2 border-b border-[var(--app-border)]">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={cn(
                    'flex-1 py-1.5 text-xs font-medium rounded-[var(--radius-sm)] cursor-pointer transition-colors',
                    tab === t
                      ? 'bg-[var(--app-accent-muted)] text-[var(--app-accent)]'
                      : 'text-[var(--app-text-muted)] hover:text-[var(--app-text)]'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {tab === 'Timer' && <TimerSettings timer={timer} set={setTimerSetting} />}
              {tab === 'Appearance' && (
                <AppearanceSettings
                  app={app}
                  setTheme={setTheme}
                  setAccent={setAccentColor}
                  setBackground={setBackground}
                />
              )}
              {tab === 'Audio' && (
                <AudioSettings
                  app={app}
                  setAmbientSound={setAmbientSound}
                  setAmbientVolume={setAmbientVolume}
                  setTimerSetting={setTimerSetting}
                  timer={timer}
                />
              )}
              {tab === 'Notifications' && <NotificationSettings app={app} set={setAppSetting} />}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function SettingRow({ label, children, description }: { label: string; children: React.ReactNode; description?: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <div className="text-sm text-[var(--app-text)]">{label}</div>
        {description && <div className="text-xs text-[var(--app-text-muted)] mt-0.5">{description}</div>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--app-text-subtle)] pb-1 border-b border-[var(--app-border)]">
      {children}
    </div>
  );
}

function NumberInput({ value, onChange, min, max }: { value: number; onChange: (v: number) => void; min: number; max: number }) {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      min={min}
      max={max}
      className="w-16 text-center text-sm px-2 py-1 rounded-[var(--radius-sm)] bg-[var(--app-surface-2)] border border-[var(--app-border)] text-[var(--app-text)] focus:outline-none focus:border-[var(--app-accent)]"
    />
  );
}

function TimerSettings({ timer, set }: { timer: TimerSettingsType; set: (k: keyof TimerSettingsType, v: TimerSettingsType[keyof TimerSettingsType]) => void }) {
  return (
    <div className="space-y-4">
      <SectionTitle>Session lengths (minutes)</SectionTitle>
      <SettingRow label="Focus duration">
        <NumberInput value={timer.focusDuration} onChange={(v) => set('focusDuration', v)} min={5} max={120} />
      </SettingRow>
      <SettingRow label="Short break">
        <NumberInput value={timer.shortBreakDuration} onChange={(v) => set('shortBreakDuration', v)} min={1} max={30} />
      </SettingRow>
      <SettingRow label="Long break">
        <NumberInput value={timer.longBreakDuration} onChange={(v) => set('longBreakDuration', v)} min={5} max={60} />
      </SettingRow>
      <SettingRow label="Long break every">
        <NumberInput value={timer.longBreakInterval} onChange={(v) => set('longBreakInterval', v)} min={2} max={8} />
      </SettingRow>
      <SectionTitle>Automation</SectionTitle>
      <SettingRow label="Auto-start breaks">
        <Switch checked={timer.autoStartBreaks} onChange={(v) => set('autoStartBreaks', v)} />
      </SettingRow>
      <SettingRow label="Auto-start focus">
        <Switch checked={timer.autoStartFocus} onChange={(v) => set('autoStartFocus', v)} />
      </SettingRow>
    </div>
  );
}

function AppearanceSettings({ app, setTheme, setAccent, setBackground }: { app: AppSettings; setTheme: (t: Theme) => void; setAccent: (c: AccentColor) => void; setBackground: (b: BackgroundScene) => void }) {
  const themes: { id: Theme; label: string }[] = [
    { id: 'light', label: 'Light' },
    { id: 'dark', label: 'Dark' },
    { id: 'auto', label: 'Auto' },
  ];

  const accents: { id: AccentColor; label: string; color: string }[] = [
    { id: 'sand', label: 'Sand', color: '#B08850' },
    { id: 'olive', label: 'Olive', color: '#7A9A3A' },
    { id: 'navy', label: 'Navy', color: '#2E4E8A' },
    { id: 'gold', label: 'Gold', color: '#D4A017' },
    { id: 'rose', label: 'Rose', color: '#C84E72' },
    { id: 'teal', label: 'Teal', color: '#2A9D90' },
  ];

  const backgrounds: { id: BackgroundScene; label: string }[] = [
    { id: 'none', label: 'None' },
    { id: 'rain', label: '🌧 Rain' },
    { id: 'mosque', label: '🕌 Mosque' },
    { id: 'nightSky', label: '🌙 Night Sky' },
    { id: 'library', label: '📚 Library' },
    { id: 'desert', label: '🌅 Desert' },
    { id: 'lofi', label: '☕ Lo-fi' },
    { id: 'ottoman', label: '🪔 Ottoman' },
  ];

  return (
    <div className="space-y-4">
      <SectionTitle>Theme</SectionTitle>
      <div className="flex gap-2">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={cn(
              'flex-1 py-1.5 text-xs rounded-[var(--radius-sm)] border cursor-pointer transition-colors',
              app.theme === t.id
                ? 'border-[var(--app-accent)] bg-[var(--app-accent-muted)] text-[var(--app-accent)]'
                : 'border-[var(--app-border)] text-[var(--app-text-muted)] hover:border-[var(--app-border-strong)]'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <SectionTitle>Accent color</SectionTitle>
      <div className="flex gap-2 flex-wrap">
        {accents.map((a) => (
          <button
            key={a.id}
            title={a.label}
            onClick={() => setAccent(a.id)}
            className={cn(
              'w-7 h-7 rounded-full cursor-pointer transition-all',
              app.accentColor === a.id ? 'ring-2 ring-offset-2 ring-[var(--app-text)] scale-110' : 'hover:scale-105'
            )}
            style={{ background: a.color }}
          />
        ))}
      </div>

      <SectionTitle>Background scene</SectionTitle>
      <div className="grid grid-cols-2 gap-1.5">
        {backgrounds.map((b) => (
          <button
            key={b.id}
            onClick={() => setBackground(b.id)}
            className={cn(
              'py-1.5 text-xs rounded-[var(--radius-sm)] border cursor-pointer transition-colors text-left px-2',
              app.background === b.id
                ? 'border-[var(--app-accent)] bg-[var(--app-accent-muted)] text-[var(--app-accent)]'
                : 'border-[var(--app-border)] text-[var(--app-text-muted)] hover:border-[var(--app-border-strong)]'
            )}
          >
            {b.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function AudioSettings({ app, setAmbientSound, setAmbientVolume, setTimerSetting, timer }: { app: AppSettings; setAmbientSound: (s: AmbientSound) => void; setAmbientVolume: (v: number) => void; setTimerSetting: (k: keyof TimerSettingsType, v: TimerSettingsType[keyof TimerSettingsType]) => void; timer: TimerSettingsType }) {
  const sounds: { id: AmbientSound; label: string }[] = [
    { id: 'none', label: 'None' },
    { id: 'rain', label: '🌧 Rain' },
    { id: 'cafe', label: '☕ Café' },
    { id: 'oud', label: '🎵 Oud' },
    { id: 'birds', label: '🐦 Birds' },
    { id: 'whitenoise', label: '〰 White noise' },
  ];

  return (
    <div className="space-y-4">
      <SectionTitle>Ambient sound</SectionTitle>
      <div className="grid grid-cols-2 gap-1.5">
        {sounds.map((s) => (
          <button
            key={s.id}
            onClick={() => setAmbientSound(s.id)}
            className={cn(
              'py-1.5 text-xs rounded-[var(--radius-sm)] border cursor-pointer transition-colors px-2',
              app.ambientSound === s.id
                ? 'border-[var(--app-accent)] bg-[var(--app-accent-muted)] text-[var(--app-accent)]'
                : 'border-[var(--app-border)] text-[var(--app-text-muted)] hover:border-[var(--app-border-strong)]'
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <Slider
        label="Volume"
        value={Math.round(app.ambientVolume * 100)}
        onChange={(v) => setAmbientVolume(v / 100)}
        min={0}
        max={100}
      />
      <SectionTitle>Timer sounds</SectionTitle>
      <SettingRow label="Tick sound">
        <Switch checked={timer.tickSound} onChange={(v) => setTimerSetting('tickSound', v)} />
      </SettingRow>
    </div>
  );
}

function NotificationSettings({ app, set }: { app: AppSettings; set: (k: keyof AppSettings, v: AppSettings[keyof AppSettings]) => void }) {
  return (
    <div className="space-y-4">
      <SectionTitle>Prayer reminders</SectionTitle>
      <SettingRow label="Prayer notifications">
        <Switch checked={app.prayerNotifications} onChange={(v) => set('prayerNotifications', v)} />
      </SettingRow>
      <SettingRow label="Alert before prayer (min)">
        <NumberInput value={app.minutesBeforePrayerAlert} onChange={(v) => set('minutesBeforePrayerAlert', v)} min={5} max={30} />
      </SettingRow>
      <SectionTitle>Islamic content</SectionTitle>
      <SettingRow label="Show Arabic text">
        <Switch checked={app.showArabicText} onChange={(v) => set('showArabicText', v)} />
      </SettingRow>
      <SettingRow label="Show transliteration">
        <Switch checked={app.showTransliteration} onChange={(v) => set('showTransliteration', v)} />
      </SettingRow>
      <SettingRow label="Show translation">
        <Switch checked={app.showTranslation} onChange={(v) => set('showTranslation', v)} />
      </SettingRow>
      <SectionTitle>Display</SectionTitle>
      <SettingRow label="Masjid mode" description="Minimal, distraction-free UI">
        <Switch checked={app.masjidMode} onChange={(v) => set('masjidMode', v)} />
      </SettingRow>
    </div>
  );
}
