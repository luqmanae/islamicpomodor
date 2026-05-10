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
    <div className="flex items-center gap-1 p-1 bg-[var(--app-surface-2)] rounded-[var(--radius-lg)] border border-[var(--app-border)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'relative px-4 py-1.5 text-sm font-medium rounded-[var(--radius-md)] transition-colors duration-150 cursor-pointer outline-none',
            mode === tab.id
              ? 'text-[var(--app-accent)]'
              : 'text-[var(--app-text-muted)] hover:text-[var(--app-text)]'
          )}
        >
          {mode === tab.id && (
            <motion.span
              layoutId="tab-bg"
              className="absolute inset-0 rounded-[var(--radius-md)] bg-[var(--app-surface)] shadow-sm border border-[var(--app-border)]"
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            />
          )}
          <span className="relative z-10">{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
