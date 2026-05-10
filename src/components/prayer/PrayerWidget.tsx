'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ChevronDown, ChevronUp, RefreshCw, AlertCircle } from 'lucide-react';
import { usePrayerStore } from '@/store/usePrayerStore';
import { usePrayerTimes } from '@/hooks/usePrayerTimes';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const prayerOrder = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;

export function PrayerWidget() {
  const { prayerTimes, nextPrayer, location, loading, error } = usePrayerStore();
  const { loadPrayerTimes } = usePrayerTimes();
  const [expanded, setExpanded] = useState(false);

  const now = new Date();
  const currentHour = now.getHours() * 60 + now.getMinutes();

  const isPastPrayer = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m < currentHour;
  };

  return (
    <div className="w-full rounded-[var(--radius-lg)] border border-[var(--app-prayer-bg)] overflow-hidden" style={{ background: 'var(--app-prayer-bg)' }}>
      {/* Header */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center gap-3 p-3.5 cursor-pointer"
      >
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className="flex items-center gap-2">
              <RefreshCw size={13} className="animate-spin text-[var(--app-prayer-text)]" />
              <span className="text-xs text-[var(--app-prayer-text)]">Loading prayer times...</span>
            </div>
          ) : error ? (
            <div className="flex items-center gap-2">
              <AlertCircle size={13} className="text-orange-400" />
              <span className="text-xs text-orange-400">Allow location for prayer times</span>
            </div>
          ) : nextPrayer ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[var(--app-prayer-text)]">
                {nextPrayer.name}
              </span>
              <span className="font-arabic text-sm text-[var(--app-prayer-text)]">{nextPrayer.arabicName}</span>
              <span className="text-xs text-[var(--app-prayer-text)] opacity-70">
                in {nextPrayer.minutesUntil < 60
                  ? `${nextPrayer.minutesUntil}m`
                  : `${Math.floor(nextPrayer.minutesUntil / 60)}h ${nextPrayer.minutesUntil % 60}m`}
              </span>
            </div>
          ) : (
            <span className="text-xs text-[var(--app-prayer-text)]">Prayer times loaded</span>
          )}
          {location?.city && (
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin size={10} className="text-[var(--app-prayer-text)] opacity-60" />
              <span className="text-[10px] text-[var(--app-prayer-text)] opacity-60">{location.city}</span>
            </div>
          )}
        </div>
        {expanded
          ? <ChevronUp size={14} className="text-[var(--app-prayer-text)] opacity-60" />
          : <ChevronDown size={14} className="text-[var(--app-prayer-text)] opacity-60" />}
      </button>

      {/* Expanded times */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="px-3.5 pb-3 border-t border-[var(--app-prayer-bg)] pt-2 space-y-1">
              {error ? (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--app-prayer-text)] opacity-70">Enable location to see prayer times</span>
                  <Button variant="ghost" size="sm" onClick={loadPrayerTimes} className="text-xs">
                    <RefreshCw size={11} /> Retry
                  </Button>
                </div>
              ) : prayerTimes ? (
                prayerOrder.map((key) => {
                  const prayer = prayerTimes[key];
                  const isNext = nextPrayer?.name === prayer.name;
                  const isPast = isPastPrayer(prayer.time);
                  return (
                    <div
                      key={key}
                      className={cn(
                        'flex items-center justify-between py-1 px-2 rounded-[var(--radius-sm)] transition-colors',
                        isNext && 'bg-[var(--app-prayer-text)]/10'
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          'text-xs font-medium',
                          isNext ? 'text-[var(--app-prayer-text)]' : isPast ? 'text-[var(--app-text-subtle)]' : 'text-[var(--app-prayer-text)] opacity-80'
                        )}>
                          {prayer.name}
                        </span>
                        <span className={cn(
                          'font-arabic text-sm',
                          isNext ? 'text-[var(--app-prayer-text)]' : 'text-[var(--app-prayer-text)] opacity-60'
                        )}>
                          {prayer.arabicName}
                        </span>
                      </div>
                      <span className={cn(
                        'text-xs tabular-nums',
                        isNext ? 'font-semibold text-[var(--app-prayer-text)]' : isPast ? 'text-[var(--app-text-subtle)] line-through' : 'text-[var(--app-prayer-text)] opacity-70'
                      )}>
                        {prayer.time}
                      </span>
                    </div>
                  );
                })
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
