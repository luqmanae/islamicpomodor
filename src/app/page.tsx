import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col" style={{ background: 'var(--app-bg)' }}>

      {/* Nav */}
      <header className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'var(--app-accent)' }}>
            <span className="text-[var(--app-accent-fg)] text-xs font-bold">FB</span>
          </div>
          <span className="text-sm font-semibold text-[var(--app-text)]">FocusBarakah</span>
        </div>
        <Link
          href="/app"
          className="text-sm font-medium text-[var(--app-text-muted)] hover:text-[var(--app-text)] transition-colors"
        >
          Open app →
        </Link>
      </header>

      {/* Hero — centered, minimal */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-10 pb-16">

        {/* Wordmark */}
        <div className="space-y-5 max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--app-text-subtle)]">
            Islamic Pomodoro Timer
          </p>
          <h1 className="text-5xl sm:text-6xl font-light text-[var(--app-text)] leading-tight tracking-tight">
            Focus with{' '}
            <span style={{ color: 'var(--app-accent)' }}>Barakah</span>
          </h1>
          <p className="text-lg text-[var(--app-text-muted)] leading-relaxed">
            A minimal Pomodoro timer that keeps you focused — and never lets you miss Salah.
          </p>
        </div>

        {/* CTA */}
        <Link
          href="/app"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.97]"
          style={{ background: 'var(--app-accent)', color: 'var(--app-accent-fg)' }}
        >
          Start focusing <ArrowRight size={16} />
        </Link>

        {/* 3 features — very minimal */}
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-[var(--app-text-muted)]">
          {[
            { icon: '🕌', text: 'Prayer-aware timer' },
            { icon: '📿', text: 'Islamic break reminders' },
            { icon: '🌙', text: 'Free · No account needed' },
          ].map((f) => (
            <span key={f.text} className="flex items-center gap-2">
              {f.icon} {f.text}
            </span>
          ))}
        </div>

        {/* Minimal demo preview */}
        <div
          className="mt-2 w-full max-w-xs rounded-2xl border border-[var(--app-border)] p-8 flex flex-col items-center gap-4"
          style={{ background: 'var(--app-surface)' }}
        >
          <span className="text-[52px] font-light tabular-nums text-[var(--app-text)]">25:00</span>
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--app-accent)' }}>
            <span className="text-[var(--app-accent-fg)] text-lg">▶</span>
          </div>
          <span className="text-xs text-[var(--app-text-subtle)]">
            🕌 Asr in 38 min
          </span>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-[var(--app-text-subtle)]">
        Built with intention · May your work be blessed
      </footer>
    </div>
  );
}
