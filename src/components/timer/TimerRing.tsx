'use client';
import { motion } from 'framer-motion';
import { formatTime } from '@/lib/utils';
import type { TimerMode, TimerStatus } from '@/types';

interface TimerRingProps {
  secondsLeft: number;
  totalSeconds: number;
  mode: TimerMode;
  status: TimerStatus;
}

const SIZE = 280;
const STROKE = 8;
const RADIUS = (SIZE - STROKE * 2) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const modeColors: Record<TimerMode, string> = {
  focus: 'var(--app-accent)',
  shortBreak: '#3ABFB0',
  longBreak: '#6A8EC8',
};

const modeLabels: Record<TimerMode, string> = {
  focus: 'Focus',
  shortBreak: 'Short Break',
  longBreak: 'Long Break',
};

export function TimerRing({ secondsLeft, totalSeconds, mode, status }: TimerRingProps) {
  const progress = (totalSeconds - secondsLeft) / totalSeconds;
  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const color = modeColors[mode];

  return (
    <div className="relative flex items-center justify-center no-select">
      <svg
        width={SIZE}
        height={SIZE}
        className="rotate-[-90deg]"
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--app-border)"
          strokeWidth={STROKE}
        />
        {/* Progress */}
        <motion.circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ filter: status === 'running' ? `drop-shadow(0 0 8px ${color}60)` : 'none' }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          key={Math.floor(secondsLeft / 60)}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[56px] font-bold tracking-tight text-[var(--app-text)] leading-none tabular-nums"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {formatTime(secondsLeft)}
        </motion.div>
        <span className="mt-2 text-xs font-medium text-[var(--app-text-muted)] uppercase tracking-widest">
          {modeLabels[mode]}
        </span>
        {status === 'running' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="mt-1.5 w-1.5 h-1.5 rounded-full"
            style={{ background: color }}
          />
        )}
      </div>
    </div>
  );
}
