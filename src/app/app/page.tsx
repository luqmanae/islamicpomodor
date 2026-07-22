'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Moon, Sun, Laptop } from 'lucide-react';
import Link from 'next/link';
import { usePomodoro } from '@/hooks/usePomodoro';
import { usePrayerTimes } from '@/hooks/usePrayerTimes';
import { useSettingsStore } from '@/store/useSettingsStore';
import { TimerRing } from '@/components/timer/TimerRing';
import { SessionControls } from '@/components/timer/SessionControls';
import { ModeTabs } from '@/components/timer/ModeTabs';
import { TaskList } from '@/components/timer/TaskList';
import { SessionStats } from '@/components/timer/SessionStats';
import { PrayerWidget } from '@/components/prayer/PrayerWidget';
import { DailyNameCard } from '@/components/asma/DailyNameCard';
import { PrayerAlert } from '@/components/prayer/PrayerAlert';
import { BreakScreen } from '@/components/breaks/BreakScreen';
import { SettingsDrawer } from '@/components/settings/SettingsDrawer';
import { Button } from '@/components/ui/Button';

export default function AppPage() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { app, timer, setTheme } = useSettingsStore();
  const { mode, status, secondsLeft, sessionCount, start, pause, reset, skip, switchMode } = usePomodoro();
  usePrayerTimes();

  const totalSeconds =
    mode === 'focus'
      ? timer.focusDuration * 60
      : mode === 'shortBreak'
      ? timer.shortBreakDuration * 60
      : timer.longBreakDuration * 60;

  const isBreak = mode !== 'focus';
  const showBreakScreen = isBreak && status === 'running';

  const cycleTheme = () => {
    const order = ['light', 'dark', 'auto'] as const;
    const idx = order.indexOf(app.theme);
    setTheme(order[(idx + 1) % 3]);
  };

  const ThemeIcon = app.theme === 'dark' ? Moon : app.theme === 'light' ? Sun : Laptop;

  return (
    <div className="min-h-dvh flex flex-col relative overflow-hidden" style={{ background: 'var(--app-bg)' }}>
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-30" style={{ background: 'var(--app-accent-muted)' }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: 'var(--app-prayer-bg)' }} />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'var(--app-accent)' }}>
            <span className="text-[var(--app-accent-fg)] text-xs font-bold">FB</span>
          </div>
          <span className="text-sm font-semibold text-[var(--app-text)] opacity-80 group-hover:opacity-100 transition-opacity hidden sm:block">
            FocusBarakah
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="icon" size="sm" onClick={cycleTheme} className="p-2" title="Toggle theme">
            <ThemeIcon size={15} />
          </Button>
          <Button variant="icon" size="sm" onClick={() => setSettingsOpen(true)} className="p-2" title="Settings">
            <Settings size={15} />
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex items-start justify-center px-4 pb-10">
        <div className="w-full max-w-md space-y-5 pt-2">
          {/* Mode tabs */}
          <div className="flex justify-center">
            <ModeTabs mode={mode} onChange={switchMode} />
          </div>

          {/* Timer card */}
          <motion.div layout className="surface-card p-8 flex flex-col items-center gap-6">
            <TimerRing
              secondsLeft={secondsLeft}
              totalSeconds={totalSeconds}
              mode={mode}
              status={status}
            />
            <SessionControls
              status={status}
              onStart={start}
              onPause={pause}
              onReset={reset}
              onSkip={skip}
            />
            <SessionStats />
          </motion.div>

          {/* Session dots */}
          <div className="flex items-center justify-center gap-2">
            {Array.from({ length: timer.longBreakInterval }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                style={{
                  background:
                    i < sessionCount % timer.longBreakInterval
                      ? 'var(--app-accent)'
                      : 'var(--app-border-strong)',
                }}
              />
            ))}
            <span className="text-[10px] text-[var(--app-text-subtle)] ml-1">
              {(sessionCount % timer.longBreakInterval) + 1} / {timer.longBreakInterval}
            </span>
          </div>

          {/* Prayer widget */}
          <PrayerWidget />

          {/* Daily Name of Allah */}
          <DailyNameCard />

          {/* Task list */}
          <div className="surface-card p-4">
            <TaskList />
          </div>

          {/* Quran quote */}
          {!isBreak && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-2"
            >
              <p className="font-arabic text-lg text-[var(--app-text-muted)]">
                وَقُلْ رَبِّ زِدْنِي عِلْمًا
              </p>
              <p className="text-xs text-[var(--app-text-subtle)] mt-1">
                &ldquo;My Lord, increase me in knowledge&rdquo; — Quran 20:114
              </p>
            </motion.div>
          )}
        </div>
      </main>

      {/* Break overlay */}
      <BreakScreen mode={mode} visible={showBreakScreen} />

      {/* Prayer alert */}
      <PrayerAlert onPause={pause} />

      {/* Settings drawer */}
      <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
