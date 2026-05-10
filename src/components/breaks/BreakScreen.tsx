'use client';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { getBreakContent } from '@/lib/islamicContent';
import { useSettingsStore } from '@/store/useSettingsStore';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { IslamicContent, TimerMode } from '@/types';

interface BreakScreenProps {
  mode: TimerMode;
  visible: boolean;
}

const typeLabels: Record<IslamicContent['type'], string> = {
  dhikr: 'Dhikr',
  quran: 'Quran',
  hadith: 'Hadith',
  dua: 'Du\'a',
};

const typeColors: Record<IslamicContent['type'], string> = {
  dhikr: 'var(--app-accent)',
  quran: '#3ABFB0',
  hadith: '#6A8EC8',
  dua: '#A87D10',
};

export function BreakScreen({ mode, visible }: BreakScreenProps) {
  const { app } = useSettingsStore();
  const [index, setIndex] = useState(0);
  const [content, setContent] = useState(() => getBreakContent(0));

  const nextContent = () => {
    const next = index + 1;
    setIndex(next);
    setContent(getBreakContent(next));
  };

  // Refresh content when break becomes visible
  const visibleRef = useRef(visible);
  if (visibleRef.current !== visible) {
    visibleRef.current = visible;
    if (visible) setContent(getBreakContent(index));
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-30 flex items-center justify-center"
          style={{ background: 'var(--app-overlay)', backdropFilter: 'blur(24px)' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300, delay: 0.1 }}
            className="max-w-lg w-full mx-4"
          >
            <div className="surface-card p-8 text-center relative">
              {/* Type badge */}
              <span
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-6"
                style={{ background: `${typeColors[content.type]}20`, color: typeColors[content.type] }}
              >
                {typeLabels[content.type]}
              </span>

              {/* Arabic text */}
              {content.arabic && app.showArabicText && (
                <motion.p
                  key={`arabic-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-arabic text-2xl leading-relaxed text-[var(--app-text)] mb-4"
                >
                  {content.arabic}
                </motion.p>
              )}

              {/* Transliteration */}
              {content.transliteration && app.showTransliteration && (
                <motion.p
                  key={`transliteration-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className="text-sm italic text-[var(--app-text-muted)] mb-3"
                >
                  {content.transliteration}
                </motion.p>
              )}

              {/* Translation */}
              {app.showTranslation && (
                <motion.p
                  key={`translation-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-base text-[var(--app-text)] leading-relaxed mb-2"
                >
                  &ldquo;{content.translation}&rdquo;
                </motion.p>
              )}

              {/* Source */}
              {content.source && (
                <p className="text-xs text-[var(--app-text-subtle)] mb-6">
                  — {content.source}
                </p>
              )}

              {/* Break label */}
              <div className="flex items-center gap-2 justify-center mb-6">
                <div
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: mode === 'shortBreak' ? '#3ABFB0' : '#6A8EC8' }}
                />
                <span className="text-xs text-[var(--app-text-muted)]">
                  {mode === 'shortBreak' ? 'Short Break' : 'Long Break'} — rest and reflect
                </span>
              </div>

              {/* Next content button */}
              <button
                onClick={nextContent}
                className={cn(
                  'inline-flex items-center gap-2 text-xs text-[var(--app-text-muted)] hover:text-[var(--app-accent)] transition-colors cursor-pointer'
                )}
              >
                <RefreshCw size={12} />
                Another reminder
              </button>
            </div>

            {/* Decorative geometric pattern */}
            <div className="absolute -z-10 inset-0 flex items-center justify-center pointer-events-none opacity-5">
              <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" className="text-[var(--app-accent)]" />
                <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" className="text-[var(--app-accent)]" />
                <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" className="text-[var(--app-accent)]" />
              </svg>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
