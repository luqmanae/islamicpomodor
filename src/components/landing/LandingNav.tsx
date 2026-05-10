'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div className={cn(
        'mx-auto max-w-5xl px-6 flex items-center justify-between transition-all duration-300',
        scrolled && 'bg-[var(--app-glass)] backdrop-blur-xl rounded-[var(--radius-xl)] border border-[var(--app-border)] shadow-[var(--shadow-soft)] max-w-4xl'
      )}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--app-accent)' }}>
            <span className="text-[var(--app-accent-fg)] text-sm font-bold">FB</span>
          </div>
          <span className="text-base font-bold text-[var(--app-text)]">FocusBarakah</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {['Features', 'How it works', 'Testimonials'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="text-sm text-[var(--app-text-muted)] hover:text-[var(--app-text)] transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="/app"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-md)] text-sm font-medium transition-all hover:opacity-90 active:scale-[0.97]"
          style={{ background: 'var(--app-accent)', color: 'var(--app-accent-fg)' }}
        >
          Start Focusing
        </a>
      </div>
    </motion.header>
  );
}
