'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X } from 'lucide-react';
import { usePrayerStore } from '@/store/usePrayerStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { soundManager } from '@/lib/soundManager';
import { Button } from '@/components/ui/Button';

interface PrayerAlertProps {
  onPause: () => void;
}

export function PrayerAlert({ onPause }: PrayerAlertProps) {
  const { nextPrayer } = usePrayerStore();
  const { app } = useSettingsStore();
  const [visible, setVisible] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    if (!nextPrayer || !app.prayerNotifications) return;
    if (nextPrayer.minutesUntil <= app.minutesBeforePrayerAlert && nextPrayer.minutesUntil > 0 && !shownRef.current) {
      shownRef.current = true;
      setVisible(true);
      soundManager?.play('notification');
    }
    if (nextPrayer.minutesUntil > app.minutesBeforePrayerAlert) {
      shownRef.current = false;
    }
  }, [nextPrayer, app.prayerNotifications, app.minutesBeforePrayerAlert]);

  if (!app.prayerNotifications || !nextPrayer) return null;

  const handlePause = () => {
    setVisible(false);
    onPause();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.97 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4"
        >
          <div className="p-4 rounded-[var(--radius-lg)] bg-[var(--app-surface)] border border-[var(--app-border)] shadow-[var(--shadow-elevated)] flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--app-prayer-bg)' }}
            >
              <Bell size={15} className="text-[var(--app-prayer-text)]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[var(--app-text)]">
                {nextPrayer.name} begins in {nextPrayer.minutesUntil} minutes
              </p>
              <p className="font-arabic text-sm text-[var(--app-prayer-text)] mt-0.5 opacity-80">
                الصلاة خير من الدنيا وما فيها
              </p>
              <div className="flex items-center gap-2 mt-2.5">
                <Button variant="soft" size="sm" onClick={handlePause}>
                  Pause for Salah
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setVisible(false)}>
                  Dismiss
                </Button>
              </div>
            </div>
            <button
              onClick={() => setVisible(false)}
              className="text-[var(--app-text-subtle)] hover:text-[var(--app-text)] cursor-pointer transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
