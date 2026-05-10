'use client';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Finally a Pomodoro app that doesn't make me feel guilty about stopping for Asr. The prayer alerts are seamless and the Islamic content during breaks is genuinely moving.",
    name: 'Aisha K.',
    role: 'Medical student',
    location: 'London',
  },
  {
    quote: "I've tried every productivity app. FocusBarakah is the first one that feels like it was made *for* me. The Arabic content during breaks hit different during exam season.",
    name: 'Omar S.',
    role: 'Software engineer',
    location: 'Toronto',
  },
  {
    quote: "The Masjid mode is incredible. Pure focus with no distractions, and I know my Salah times are handled. Barakah in every session is real — my productivity doubled.",
    name: 'Fatima H.',
    role: 'PhD researcher',
    location: 'Kuala Lumpur',
  },
  {
    quote: "The dhikr during breaks changed my relationship with work. I used to scroll my phone. Now I reflect. The app made me more intentional about both deen and dunya.",
    name: 'Ibrahim M.',
    role: 'Entrepreneur',
    location: 'Dubai',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
            style={{ background: 'var(--app-accent-muted)', color: 'var(--app-accent)' }}
          >
            Testimonials
          </span>
          <h2 className="text-4xl font-bold text-[var(--app-text)] tracking-tight">
            Loved by the community
          </h2>
          <p className="mt-4 text-lg text-[var(--app-text-muted)]">
            Muslims from around the world building barakah into their days.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="surface-card p-6"
            >
              <p className="text-sm text-[var(--app-text)] leading-relaxed mb-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ background: 'var(--app-accent-muted)', color: 'var(--app-accent)' }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--app-text)]">{t.name}</div>
                  <div className="text-xs text-[var(--app-text-muted)]">{t.role} · {t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
