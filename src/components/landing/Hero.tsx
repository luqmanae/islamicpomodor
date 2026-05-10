'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight } from 'lucide-react';
import { formatTime } from '@/lib/utils';

const DEMO_TOTAL = 25 * 60;

export function Hero() {
  const [seconds, setSeconds] = useState(DEMO_TOTAL);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) { setRunning(false); return DEMO_TOTAL; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const progress = (DEMO_TOTAL - seconds) / DEMO_TOTAL;
  const SIZE = 200;
  const STROKE = 6;
  const RADIUS = (SIZE - STROKE * 2) / 2;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <section className="relative min-h-dvh flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden landing-hero-gradient">
      {/* Decorative Islamic geometric pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -right-24 w-96 h-96 opacity-[0.06]">
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            {Array.from({ length: 8 }).map((_, i) => (
              <polygon
                key={i}
                points="200,20 380,110 380,290 200,380 20,290 20,110"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="text-[var(--app-accent)]"
                transform={`rotate(${i * 22.5} 200 200) scale(${1 - i * 0.1})`}
                style={{ transformOrigin: '200px 200px' }}
              />
            ))}
          </svg>
        </div>
        <div className="absolute bottom-1/4 -left-16 w-72 h-72 opacity-[0.05]">
          <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            {Array.from({ length: 6 }).map((_, i) => (
              <circle
                key={i}
                cx="150" cy="150" r={120 - i * 18}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="6 10"
                className="text-[var(--app-accent)]"
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Left: copy */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full mb-4"
              style={{ background: 'var(--app-accent-muted)', color: 'var(--app-accent)' }}
            >
              <span>✦</span> Prayer-aware productivity
            </span>
            <h1 className="text-5xl lg:text-6xl font-bold text-[var(--app-text)] leading-tight tracking-tight">
              Focus with{' '}
              <span className="gradient-text">Barakah</span>
            </h1>
            <p className="mt-4 text-lg text-[var(--app-text-muted)] max-w-lg leading-relaxed">
              A spiritually grounded Pomodoro timer for Muslims. Stay deeply focused while never missing Salah. Productivity that remembers Allah.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <a
              href="/app"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-lg)] text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.97] shadow-lg"
              style={{ background: 'var(--app-accent)', color: 'var(--app-accent-fg)' }}
            >
              Start for free
              <ArrowRight size={16} />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-lg)] text-sm font-medium border border-[var(--app-border-strong)] text-[var(--app-text)] hover:bg-[var(--app-surface)] transition-all"
            >
              See features
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 justify-center lg:justify-start"
          >
            {[
              { emoji: '🕌', text: 'Prayer-aware' },
              { emoji: '📿', text: 'Islamic content' },
              { emoji: '🌙', text: 'Focus + Salah balance' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-1.5 text-xs text-[var(--app-text-muted)]">
                <span>{item.emoji}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: demo timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-shrink-0"
        >
          <div className="surface-card p-8 flex flex-col items-center gap-6 shadow-[var(--shadow-elevated)]">
            {/* Timer ring */}
            <div className="relative">
              <svg width={SIZE} height={SIZE} className="rotate-[-90deg]">
                <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="var(--app-border)" strokeWidth={STROKE} />
                <motion.circle
                  cx={SIZE / 2} cy={SIZE / 2} r={RADIUS}
                  fill="none" stroke="var(--app-accent)" strokeWidth={STROKE}
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  animate={{ strokeDashoffset: dashOffset }}
                  transition={{ duration: 0.5 }}
                  style={{ filter: running ? 'drop-shadow(0 0 8px var(--app-accent))' : 'none' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-[var(--app-text)] tabular-nums">{formatTime(seconds)}</span>
                <span className="text-xs text-[var(--app-text-muted)] mt-1 uppercase tracking-widest">Focus</span>
              </div>
            </div>

            <button
              onClick={() => setRunning((v) => !v)}
              className="w-14 h-14 rounded-full flex items-center justify-center text-[var(--app-accent-fg)] transition-all hover:opacity-90 active:scale-95 cursor-pointer"
              style={{ background: 'var(--app-accent)' }}
            >
              {running ? (
                <span className="flex gap-1">
                  <span className="w-1 h-5 rounded-full bg-current" />
                  <span className="w-1 h-5 rounded-full bg-current" />
                </span>
              ) : (
                <Play size={22} fill="currentColor" className="translate-x-0.5" />
              )}
            </button>

            {/* Prayer time preview */}
            <div className="w-full p-3 rounded-[var(--radius-md)] text-center" style={{ background: 'var(--app-prayer-bg)' }}>
              <p className="text-xs font-semibold" style={{ color: 'var(--app-prayer-text)' }}>
                Asr · الصلاة خير من الدنيا وما فيها
              </p>
              <p className="text-[10px] mt-0.5 opacity-70" style={{ color: 'var(--app-prayer-text)' }}>
                In 42 minutes
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
