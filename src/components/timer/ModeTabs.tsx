'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { TimerMode } from '@/types';

interface ModeTabsProps {
  mode: TimerMode;
  onChange: (mode: TimerMode) => void;
}

const tabs: { id: TimerMode; label: string }[] = [
  { id: 'focus', label: 'Focus' },
  { id: 'shortBreak', label: 'Short Break' },
  { id: 'longBreak', label: 'Long Break' },
];

export function ModeTabs({ mode, onChange }: ModeTabsProps) {
  return (
    <div className="flex items-center gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'relative px-4 py-1.5 text-xs font-medium rounded-full cursor-pointer transition-colors duration-150 outline-none',
            mode === tab.id
              ? 'text-[var(--app-text)]'
              : 'text-[var(--app-text-subtle)] hover:text-[var(--app-text-muted)]'
          )}
        >
          {mode === tab.id && (
            <motion.span
              layoutId="mode-pill"
              className="absolute inset-0 rounded-full bg-[var(--app-surface)] border border-[var(--app-border)]"
              style={{ boxShadow: 'var(--shadow-soft)' }}
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            />
          )}
          <span className="relative z-10">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
