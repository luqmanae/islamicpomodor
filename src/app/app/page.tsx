'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings2, ListTodo, Moon, Sun } from 'lucide-react';
import { usePomodoro } from '@/hooks/usePomodoro';
import { usePrayerTimes } from '@/hooks/usePrayerTimes';
import { useSettingsStore } from '@/store/useSettingsStore';
import { TimerRing } from '@/components/timer/TimerRing';
import { SessionControls } from '@/components/timer/SessionControls';
import { ModeTabs } from '@/components/timer/ModeTabs';
import { TaskPanel } from '@/components/timer/TaskPanel';
import { PrayerBar } from '@/components/prayer/PrayerBar';
import { PrayerAlert } from '@/components/prayer/PrayerAlert';
import { BreakScreen } from '@/components/breaks/BreakScreen';
import { SettingsDrawer } from '@/components/settings/SettingsDrawer';

export default function AppPage() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tasksOpen, setTasksOpen] = useState(false);
  const { app, timer, setTheme } = useSettingsStore();
  const { mode, status, secondsLeft, sessionCount, start, pause, reset, skip, switchMode } = usePomodoro();
  usePrayerTimes();

  const totalSeconds =
    mode === 'focus' ? timer.focusDuration * 60
    : mode === 'shortBreak' ? timer.shortBreakDuration * 60
    : timer.longBreakDuration * 60;

  const isBreak = mode !== 'focus';
  const showBreak = isBreak && status === 'running';

  const toggleTheme = useCallback(() => {
    const order = ['light', 'dark', 'auto'] as const;
    setTheme(order[(order.indexOf(app.theme) + 1) % 3]);
  }, [app.theme, setTheme]);

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: 'var(--app-bg)' }}>

      {/* Top bar — minimal floating icons */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-5 pt-5">
        <span className="text-xs font-semibold tracking-widest uppercase opacity-30 text-[var(--app-text)] select-none">
          FocusBarakah
        </span>
        <div className="flex items-center gap-1">
          <IconBtn onClick={() => setTasksOpen(true)} title="Tasks">
            <ListTodo size={16} />
          </IconBtn>
          <IconBtn onClick={toggleTheme} title="Toggle theme">
            {app.theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
          </IconBtn>
          <IconBtn onClick={() => setSettingsOpen(true)} title="Settings">
            <Settings2 size={16} />
          </IconBtn>
        </div>
      </div>

      {/* Center — timer */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        <ModeTabs mode={mode} onChange={switchMode} />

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

        {/* Session dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: timer.longBreakInterval }).map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full transition-all duration-300"
              style={{
                background: i < sessionCount % timer.longBreakInterval
                  ? 'var(--app-accent)'
                  : 'var(--app-border-strong)',
                transform: i < sessionCount % timer.longBreakInterval ? 'scale(1.2)' : 'scale(1)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom — prayer bar */}
      <PrayerBar />

      {/* Overlays */}
      <BreakScreen mode={mode} visible={showBreak} />
      <PrayerAlert onPause={pause} />

      {/* Panels */}
      <TaskPanel open={tasksOpen} onClose={() => setTasksOpen(false)} />
      <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}

function IconBtn({ children, onClick, title }: { children: React.ReactNode; onClick: () => void; title?: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="w-8 h-8 flex items-center justify-center rounded-lg text-[var(--app-text-muted)] hover:text-[var(--app-text)] hover:bg-[var(--app-surface)] transition-all duration-150 cursor-pointer"
    >
      {children}
    </button>
  );
}
