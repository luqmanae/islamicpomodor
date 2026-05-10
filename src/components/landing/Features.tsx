'use client';
import { motion } from 'framer-motion';
import { Timer, Bell, BookOpen, Moon, Palette, BarChart3, Zap, Heart } from 'lucide-react';

const features = [
  {
    icon: Timer,
    title: 'Smart Pomodoro Timer',
    description: 'Beautiful focus cycles with smooth progress rings, session tracking, and auto-start options.',
    color: 'var(--app-accent)',
  },
  {
    icon: Bell,
    title: 'Prayer-Aware Sessions',
    description: 'Automatically adjusts around Salah times. Gently notified before prayer begins — "Dhuhr in 12 minutes."',
    color: '#3ABFB0',
  },
  {
    icon: BookOpen,
    title: 'Islamic Break Content',
    description: 'Rotating Athkar, Quran verses, Hadith, and Du\'a during every break. Spiritually grounding pauses.',
    color: '#6A8EC8',
  },
  {
    icon: Moon,
    title: 'Masjid Mode',
    description: 'Minimalist UI that removes all distractions. Pure focus with a calming, intentional interface.',
    color: '#A87D10',
  },
  {
    icon: Palette,
    title: 'Full Personalisation',
    description: 'Themes, accent colours, ambient sounds — Rain, Oud, Café, Birds. Make it yours.',
    color: '#C84E72',
  },
  {
    icon: BarChart3,
    title: 'Focus Analytics',
    description: 'Daily session tracking, streak system, and focus insights. Know when you work best.',
    color: '#7A9A3A',
  },
  {
    icon: Zap,
    title: 'Task Integration',
    description: 'Link Pomodoros to tasks. Track how many focus sessions each goal requires.',
    color: 'var(--app-accent)',
  },
  {
    icon: Heart,
    title: 'Spiritually Intentional',
    description: 'Every feature is designed to help you remember Allah while pursuing excellence in your work.',
    color: '#3ABFB0',
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-6">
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
            Features
          </span>
          <h2 className="text-4xl font-bold text-[var(--app-text)] tracking-tight">
            Everything you need to focus
          </h2>
          <p className="mt-4 text-lg text-[var(--app-text-muted)] max-w-2xl mx-auto">
            Built specifically for Muslim students, professionals, and creators who want to be both productive and spiritually connected.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="surface-card p-5 hover:shadow-[var(--shadow-card)] transition-shadow duration-300 group"
            >
              <div
                className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110"
                style={{ background: `${feature.color}15` }}
              >
                <feature.icon size={18} style={{ color: feature.color }} />
              </div>
              <h3 className="text-sm font-semibold text-[var(--app-text)] mb-2">{feature.title}</h3>
              <p className="text-xs text-[var(--app-text-muted)] leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
