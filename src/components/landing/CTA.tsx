'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="surface-card p-12 text-center relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 landing-hero-gradient pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl opacity-30" style={{ background: 'var(--app-accent-muted)' }} />

          <div className="relative z-10">
            <p className="font-arabic text-2xl text-[var(--app-text-muted)] mb-2">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
            <p className="text-xs text-[var(--app-text-subtle)] mb-8">In the name of Allah, the Most Gracious, the Most Merciful</p>

            <h2 className="text-4xl font-bold text-[var(--app-text)] tracking-tight mb-4">
              Start focusing with intention
            </h2>
            <p className="text-lg text-[var(--app-text-muted)] mb-8 max-w-md mx-auto">
              Free forever. No account needed. Just open the app and begin. Barakah awaits.
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="/app"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-[var(--radius-lg)] text-base font-semibold transition-all hover:opacity-90 active:scale-[0.97] shadow-lg"
                style={{ background: 'var(--app-accent)', color: 'var(--app-accent-fg)' }}
              >
                Open FocusBarakah
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="flex items-center justify-center gap-6 mt-8">
              {['Free to use', 'No sign-up', 'Works offline'].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-xs text-[var(--app-text-muted)]">
                  <span className="text-[var(--app-accent)]">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
