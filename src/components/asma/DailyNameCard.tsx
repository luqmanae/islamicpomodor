'use client';
import { useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Sparkles, ChevronLeft, ChevronRight, Sun, Heart } from 'lucide-react';
import { asmaulHusna, getNameIndexForDate } from '@/lib/asmaulHusna';
import { useSettingsStore } from '@/store/useSettingsStore';
import { cn } from '@/lib/utils';

// Never-changing subscription: today's index only needs to be read once per
// client render, not observed for external changes.
const emptySubscribe = () => () => {};

/**
 * Daily Name of Allah (Asma-ul-Husna) widget.
 *
 * Shows the name assigned to today (cycling systematically through all 99),
 * with an expandable reflection: explanation, daily-life connections, one
 * small action, and a short du'a. Users can browse other names with the
 * arrows; a "Today" chip returns them to the current day's name.
 *
 * Display of Arabic / transliteration / translation follows the same app
 * settings the rest of the app uses (showArabicText, etc.).
 */
export function DailyNameCard() {
  const { app } = useSettingsStore();
  const [expanded, setExpanded] = useState(false);
  // Offset from today's name (0 = today). Lets the user browse without
  // losing the "systematic daily" default.
  const [offset, setOffset] = useState(0);

  // Today's name depends on the user's LOCAL date, which can differ from the
  // server's. useSyncExternalStore returns -1 for the SSR/first-paint snapshot
  // and the real index on the client, reconciling both without a hydration
  // mismatch.
  const todayIndex = useSyncExternalStore(
    emptySubscribe,
    () => getNameIndexForDate(),
    () => -1,
  );
  const mounted = todayIndex !== -1;

  const len = asmaulHusna.length;
  const index = mounted ? (((todayIndex + offset) % len) + len) % len : 0;
  const name = asmaulHusna[index];
  const isToday = offset === 0;

  const showArabic = app.showArabicText;
  const showTranslit = app.showTransliteration;
  const showTranslation = app.showTranslation;

  const step = (dir: number) => {
    setOffset((o) => o + dir);
    setExpanded(true);
  };

  return (
    <div className="surface-card overflow-hidden">
      {/* Header — always visible */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-start gap-3 p-4 text-left cursor-pointer"
        aria-expanded={expanded}
      >
        <div
          className="mt-0.5 w-8 h-8 shrink-0 rounded-[var(--radius-sm)] flex items-center justify-center"
          style={{ background: 'var(--app-accent-muted)' }}
        >
          <Sparkles size={15} className="text-[var(--app-accent)]" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-[var(--app-text-subtle)]">
              Name of Allah
            </span>
            {mounted && (
              <span
                className={cn(
                  'inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full',
                  isToday
                    ? 'bg-[var(--app-accent-muted)] text-[var(--app-accent)]'
                    : 'text-[var(--app-text-subtle)]'
                )}
              >
                {isToday && <Sun size={9} />}
                {isToday ? 'Today' : `#${name.number}`}
              </span>
            )}
          </div>

          {/* Name line */}
          <div className="flex items-baseline gap-2 flex-wrap">
            {showArabic && (
              <span className="font-arabic text-xl text-[var(--app-text)] leading-tight">
                {name.arabic}
              </span>
            )}
            {showTranslit && (
              <span className="text-sm font-semibold text-[var(--app-text)]">
                {name.transliteration}
              </span>
            )}
          </div>
          {showTranslation && (
            <p className="text-xs text-[var(--app-text-muted)] mt-0.5">{name.meaning}</p>
          )}
        </div>

        {expanded ? (
          <ChevronUp size={15} className="text-[var(--app-text-subtle)] mt-1 shrink-0" />
        ) : (
          <ChevronDown size={15} className="text-[var(--app-text-subtle)] mt-1 shrink-0" />
        )}
      </button>

      {/* Expanded reflection */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-4 border-t border-[var(--app-border)] pt-3">
              {/* Reference */}
              <p className="text-[11px] italic text-[var(--app-text-subtle)]">
                Reference: {name.reference}
              </p>

              {/* Explanation */}
              <p className="text-sm text-[var(--app-text-muted)] leading-relaxed">
                {name.explanation}
              </p>

              {/* Daily-life connection — the core section */}
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-[var(--app-text-subtle)] mb-1.5">
                  In your day
                </h4>
                <ul className="space-y-2">
                  {name.dailyLife.map((scenario, i) => (
                    <li key={i} className="flex gap-2 text-sm text-[var(--app-text-muted)] leading-relaxed">
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                        style={{ background: 'var(--app-accent)' }}
                      />
                      <span>{scenario}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* One small action */}
              <div
                className="rounded-[var(--radius-md)] p-3"
                style={{ background: 'var(--app-accent-muted)' }}
              >
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-[var(--app-accent)] mb-1 flex items-center gap-1.5">
                  <Heart size={11} /> One small action today
                </h4>
                <p className="text-sm text-[var(--app-text)] leading-relaxed">{name.action}</p>
              </div>

              {/* Du'a / dhikr */}
              <div className="text-center py-1">
                {showArabic && (
                  <p className="font-arabic text-lg text-[var(--app-text)] leading-loose mb-1">
                    {name.dua.arabic}
                  </p>
                )}
                {showTranslit && (
                  <p className="text-xs text-[var(--app-text-muted)] italic">
                    {name.dua.transliteration}
                  </p>
                )}
                {showTranslation && (
                  <p className="text-xs text-[var(--app-text-subtle)] mt-1">
                    &ldquo;{name.dua.translation}&rdquo;
                  </p>
                )}
              </div>

              {/* Browse controls */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => step(-1)}
                  className="inline-flex items-center gap-1 text-xs text-[var(--app-text-muted)] hover:text-[var(--app-text)] transition-colors cursor-pointer"
                >
                  <ChevronLeft size={13} /> Previous
                </button>
                {!isToday && (
                  <button
                    onClick={() => setOffset(0)}
                    className="inline-flex items-center gap-1 text-xs text-[var(--app-accent)] hover:opacity-80 transition-opacity cursor-pointer"
                  >
                    <Sun size={12} /> Today
                  </button>
                )}
                <button
                  onClick={() => step(1)}
                  className="inline-flex items-center gap-1 text-xs text-[var(--app-text-muted)] hover:text-[var(--app-text)] transition-colors cursor-pointer"
                >
                  Next <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
