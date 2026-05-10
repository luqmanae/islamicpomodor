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

const SIZE = 260;
const STROKE = 3;
const RADIUS = (SIZE - STROKE * 2) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const modeColors: Record<TimerMode, string> = {
  focus: 'var(--app-accent)',
  shortBreak: '#3ABFB0',
  longBreak: '#6A8EC8',
};

export function TimerRing({ secondsLeft, totalSeconds, mode, status }: TimerRingProps) {
  const progress = (totalSeconds - secondsLeft) / totalSeconds;
  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const color = modeColors[mode];

  return (
    <div className="relative flex items-center justify-center select-none">
      <svg width={SIZE} height={SIZE} className="rotate-[-90deg]">
        {/* Track — very subtle */}
        <circle
          cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
          fill="none"
          stroke="var(--app-border)"
          strokeWidth={STROKE}
        />
        {/* Progress arc */}
        <motion.circle
          cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            filter: status === 'running' ? `drop-shadow(0 0 6px ${color}80)` : 'none',
            transition: 'filter 0.4s ease',
          }}
        />
      </svg>

      {/* Time display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
        <motion.span
          key={Math.floor(secondsLeft / 60)}
          initial={{ opacity: 0.6, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[60px] font-light tracking-tight text-[var(--app-text)] leading-none tabular-nums"
        >
          {formatTime(secondsLeft)}
        </motion.span>

        {/* Running pulse dot */}
        <AnimatedDot active={status === 'running'} color={color} />
      </div>
    </div>
  );
}

function AnimatedDot({ active, color }: { active: boolean; color: string }) {
  return (
    <div className="h-3 flex items-center">
      {active && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0.5, 1, 0.5], scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: color }}
        />
      )}
    </div>
  );
}
