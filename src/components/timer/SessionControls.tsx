'use client';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward } from 'lucide-react';
import type { TimerStatus } from '@/types';

interface SessionControlsProps {
  status: TimerStatus;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export function SessionControls({ status, onStart, onPause, onSkip }: SessionControlsProps) {
  const isRunning = status === 'running';

  return (
    <div className="flex items-center gap-5">
      {/* Skip — subtle */}
      <motion.button
        whileHover={{ opacity: 1 }}
        onClick={onSkip}
        className="text-[var(--app-text-subtle)] hover:text-[var(--app-text-muted)] transition-colors cursor-pointer opacity-60"
        title="Skip"
      >
        <SkipForward size={18} />
      </motion.button>

      {/* Main play/pause */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={isRunning ? onPause : onStart}
        className="w-14 h-14 rounded-full flex items-center justify-center text-[var(--app-accent-fg)] cursor-pointer transition-opacity hover:opacity-90"
        style={{ background: 'var(--app-accent)' }}
        aria-label={isRunning ? 'Pause' : 'Start'}
      >
        {isRunning
          ? <Pause size={22} fill="currentColor" />
          : <Play size={22} fill="currentColor" className="translate-x-0.5" />}
      </motion.button>

      {/* Invisible spacer to keep play button centered */}
      <div className="w-[18px] opacity-0 pointer-events-none">
        <SkipForward size={18} />
      </div>
    </div>
  );
}
