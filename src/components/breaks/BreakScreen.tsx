'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { getBreakContent } from '@/lib/islamicContent';
import { useSettingsStore } from '@/store/useSettingsStore';
import type { TimerMode } from '@/types';

interface BreakScreenProps {
  mode: TimerMode;
  visible: boolean;
}

export function BreakScreen({ mode, visible }: BreakScreenProps) {
  const { app } = useSettingsStore();
  const [index, setIndex] = useState(0);
  const [content, setContent] = useState(() => getBreakContent(0));

  const didShowRef = useRef(false);
  useEffect(() => {
    if (visible && !didShowRef.current) {
      didShowRef.current = true;
      setContent(getBreakContent(index));
    }
    if (!visible) didShowRef.current = false;
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  const next = () => {
    const i = index + 1;
    setIndex(i);
    setContent(getBreakContent(i));
  };

  const typeLabel: Record<string, string> = {
    dhikr: 'Dhikr', quran: 'Quran', hadith: 'Hadith', dua: "Du'a",
  };
  const typeColor: Record<string, string> = {
    dhikr: 'var(--app-accent)', quran: '#3ABFB0', hadith: '#6A8EC8', dua: '#A87D10',
  };
  const color = typeColor[content.type] ?? 'var(--app-accent)';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-30 flex flex-col items-center justify-center px-6"
          style={{ background: 'var(--app-bg)', backdropFilter: 'blur(0px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="max-w-md w-full text-center space-y-6"
          >
            {/* Type tag */}
            <span
              className="inline-block text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
              style={{ background: `${color}18`, color }}
            >
              {typeLabel[content.type]}
            </span>

            {/* Arabic */}
            {content.arabic && app.showArabicText && (
              <p className="font-arabic text-3xl leading-loose text-[var(--app-text)]">
                {content.arabic}
              </p>
            )}

            {/* Transliteration */}
            {content.transliteration && app.showTransliteration && (
              <p className="text-sm italic text-[var(--app-text-muted)]">
                {content.transliteration}
              </p>
            )}

            {/* Translation */}
            {app.showTranslation && (
              <p className="text-base text-[var(--app-text)] leading-relaxed">
                &ldquo;{content.translation}&rdquo;
              </p>
            )}

            {/* Source */}
            {content.source && (
              <p className="text-xs text-[var(--app-text-subtle)]">— {content.source}</p>
            )}

            {/* Break label */}
            <div className="flex items-center justify-center gap-2 pt-2">
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: mode === 'shortBreak' ? '#3ABFB0' : '#6A8EC8' }}
              />
              <span className="text-xs text-[var(--app-text-subtle)]">
                {mode === 'shortBreak' ? 'Short break' : 'Long break'}
              </span>
            </div>

            {/* Next */}
            <button
              onClick={next}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--app-text-subtle)] hover:text-[var(--app-text-muted)] transition-colors cursor-pointer mt-2"
            >
              <RefreshCw size={11} /> Another
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
