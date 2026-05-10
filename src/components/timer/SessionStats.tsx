'use client';
import { Flame, Clock, Target } from 'lucide-react';
import { useTimerStore } from '@/store/useTimerStore';
import { formatMinutes } from '@/lib/utils';

export function SessionStats() {
  const { stats, sessionCount } = useTimerStore();

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-1.5 text-[var(--app-text-muted)]">
        <Target size={13} className="text-[var(--app-accent)]" />
        <span className="text-xs">{stats.todaySessions} sessions</span>
      </div>
      <div className="w-px h-3 bg-[var(--app-border-strong)]" />
      <div className="flex items-center gap-1.5 text-[var(--app-text-muted)]">
        <Clock size={13} className="text-[var(--app-accent)]" />
        <span className="text-xs">{formatMinutes(stats.todayMinutes)}</span>
      </div>
      {stats.currentStreak > 0 && (
        <>
          <div className="w-px h-3 bg-[var(--app-border-strong)]" />
          <div className="flex items-center gap-1.5 text-[var(--app-text-muted)]">
            <Flame size={13} className="text-orange-400" />
            <span className="text-xs">{stats.currentStreak} day streak</span>
          </div>
        </>
      )}
    </div>
  );
}
