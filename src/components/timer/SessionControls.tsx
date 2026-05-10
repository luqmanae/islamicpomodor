'use client';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { TimerStatus } from '@/types';

interface SessionControlsProps {
  status: TimerStatus;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export function SessionControls({ status, onStart, onPause, onReset, onSkip }: SessionControlsProps) {
  return (
    <div className="flex items-center gap-3">
      <Button variant="icon" size="md" onClick={onReset} className="p-2.5" title="Reset">
        <RotateCcw size={17} />
      </Button>

      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={status === 'running' ? onPause : onStart}
        className="w-16 h-16 rounded-full flex items-center justify-center text-[var(--app-accent-fg)] shadow-lg transition-all duration-200 cursor-pointer"
        style={{ background: 'var(--app-accent)' }}
        aria-label={status === 'running' ? 'Pause' : 'Start'}
      >
        {status === 'running' ? <Pause size={26} fill="currentColor" /> : <Play size={26} fill="currentColor" className="translate-x-0.5" />}
      </motion.button>

      <Button variant="icon" size="md" onClick={onSkip} className="p-2.5" title="Skip">
        <SkipForward size={17} />
      </Button>
    </div>
  );
}
