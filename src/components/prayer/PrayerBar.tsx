'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, RefreshCw, ChevronUp, ChevronDown } from 'lucide-react';
import { usePrayerStore } from '@/store/usePrayerStore';
import { usePrayerTimes } from '@/hooks/usePrayerTimes';
import { cn } from '@/lib/utils';

const ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;

export function PrayerBar() {
  const { prayerTimes, nextPrayer, location, loading, error } = usePrayerStore();
  const { loadPrayerTimes } = usePrayerTimes();
  const [expanded, setExpanded] = useState(false);

  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const isPast = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m < nowMins;
  };

  return (
    <div className="relative z-10 pb-safe">
      {/* Expanded prayer times tray */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto max-w-sm mb-2 px-4"
          >
            <div
              className="rounded-2xl overflow-hidden border border-[var(--app-border)] divide-y divide-[var(--app-border)]"
              style={{ background: 'var(--app-surface)' }}
            >
              {prayerTimes
                ? ORDER.map((key) => {
                    const p = prayerTimes[key];
                    const isNext = nextPrayer?.name === p.name;
                    const past = isPast(p.time);
                    return (
                      <div
                        key={key}
                        className={cn(
                          'flex items-center justify-between px-4 py-2.5',
                          isNext && 'bg-[var(--app-accent-muted)]'
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={cn(
                            'text-sm',
                            isNext ? 'font-semibold text-[var(--app-accent)]' : past ? 'text-[var(--app-text-subtle)]' : 'text-[var(--app-text)]'
                          )}>
                            {p.name}
                          </span>
                          <span className={cn(
                            'font-arabic text-base',
                            isNext ? 'text-[var(--app-accent)]' : 'text-[var(--app-text-muted)]'
                          )}>
                            {p.arabicName}
                          </span>
                        </div>
                        <span className={cn(
                          'text-sm tabular-nums',
                          isNext ? 'font-semibold text-[var(--app-accent)]' : past ? 'text-[var(--app-text-subtle)] line-through' : 'text-[var(--app-text-muted)]'
                        )}>
                          {p.time}
                        </span>
                      </div>
                    );
                  })
                : error
                ? (
                  <div className="px-4 py-4 text-center">
                    <p className="text-sm text-[var(--app-text-muted)] mb-3">{error}</p>
                    <button
                      onClick={loadPrayerTimes}
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--app-accent)] hover:opacity-80 cursor-pointer transition-opacity"
                    >
                      <RefreshCw size={12} /> Try again
                    </button>
                  </div>
                )
                : (
                  <div className="px-4 py-4 text-center text-sm text-[var(--app-text-muted)]">
                    {loading ? 'Loading prayer times…' : 'No data'}
                  </div>
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom bar */}
      <div className="flex items-center justify-center pb-5 px-4">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 cursor-pointer group"
        >
          {loading ? (
            <span className="flex items-center gap-1.5 text-xs text-[var(--app-text-subtle)]">
              <RefreshCw size={11} className="animate-spin" />
              Locating…
            </span>
          ) : error ? (
            <span className="flex items-center gap-1.5 text-xs text-orange-400 hover:opacity-80 transition-opacity">
              <MapPin size={11} />
              Allow location for prayer times
            </span>
          ) : nextPrayer ? (
            <span className="flex items-center gap-2 text-xs text-[var(--app-text-subtle)] group-hover:text-[var(--app-text-muted)] transition-colors">
              <MapPin size={11} className="opacity-60" />
              {location?.city && <span>{location.city} ·</span>}
              <span className="text-[var(--app-text-muted)] font-medium">{nextPrayer.name}</span>
              <span className="font-arabic text-sm">{nextPrayer.arabicName}</span>
              <span className="opacity-70">
                in {nextPrayer.minutesUntil < 60
                  ? `${nextPrayer.minutesUntil}m`
                  : `${Math.floor(nextPrayer.minutesUntil / 60)}h ${nextPrayer.minutesUntil % 60}m`}
              </span>
              {expanded ? <ChevronDown size={11} /> : <ChevronUp size={11} />}
            </span>
          ) : null}
        </button>
      </div>
    </div>
  );
}
