'use client';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Set your intention',
    description: 'Add tasks and set your focus goal. Begin with bismillah — every session starts with purpose.',
    arabic: 'بِسْمِ اللَّهِ',
  },
  {
    number: '02',
    title: 'Focus deeply',
    description: 'The 25-minute timer keeps you on track. Ambient sounds keep distractions away. Prayer times stay visible.',
    arabic: 'وَقُلْ رَبِّ زِدْنِي عِلْمًا',
  },
  {
    number: '03',
    title: 'Reflect on breaks',
    description: 'Every break shows an Ayah, Hadith, or Athkar. Your rest is spiritually nourishing, not just idle.',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
  },
  {
    number: '04',
    title: 'Pray on time',
    description: 'Notified before every Salah. Pause, pray, and resume where you left off. Barakah in every session.',
    arabic: 'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6" style={{ background: 'var(--app-surface-2)' }}>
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
            How it works
          </span>
          <h2 className="text-4xl font-bold text-[var(--app-text)] tracking-tight">
            Deep Work. Grounded by Faith.
          </h2>
          <p className="mt-4 text-lg text-[var(--app-text-muted)] max-w-2xl mx-auto">
            Four simple steps to a more intentional, productive, and spiritually connected day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px border-t border-dashed border-[var(--app-border-strong)] z-0" />
              )}
              <div className="relative z-10 surface-card p-5 h-full">
                <div
                  className="text-xs font-bold mb-3 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--app-accent)', color: 'var(--app-accent-fg)' }}
                >
                  {step.number}
                </div>
                <h3 className="text-sm font-semibold text-[var(--app-text)] mb-2">{step.title}</h3>
                <p className="text-xs text-[var(--app-text-muted)] leading-relaxed mb-3">{step.description}</p>
                <p className="font-arabic text-base text-[var(--app-text-muted)] opacity-60">{step.arabic}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
