'use client';
import { useEffect } from 'react';
import { useSettingsStore } from '@/store/useSettingsStore';

export function Providers({ children }: { children: React.ReactNode }) {
  const { app } = useSettingsStore();

  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = (isDark: boolean) => {
      root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    };

    if (app.theme === 'auto') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      applyTheme(mq.matches);
      const handler = (e: MediaQueryListEvent) => applyTheme(e.matches);
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    } else {
      applyTheme(app.theme === 'dark');
    }
  }, [app.theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', app.accentColor);
  }, [app.accentColor]);

  return <>{children}</>;
}
