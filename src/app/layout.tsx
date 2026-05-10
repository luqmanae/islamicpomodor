import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';

export const metadata: Metadata = {
  title: 'FocusBarakah — Islamic Pomodoro Timer',
  description: 'Deep work grounded by faith. A spiritually-aware productivity timer for Muslims — with prayer time integration, Islamic reminders, and beautiful focus sessions.',
  keywords: ['islamic pomodoro', 'muslim productivity', 'focus timer', 'prayer times', 'barakah'],
  authors: [{ name: 'FocusBarakah' }],
  manifest: '/manifest.json',
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: 'FocusBarakah — Focus with Barakah',
    description: 'Deep Work. Grounded by Faith.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F0E8' },
    { media: '(prefers-color-scheme: dark)', color: '#18160F' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
