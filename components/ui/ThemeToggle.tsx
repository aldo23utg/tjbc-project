'use client';

import { useSyncExternalStore } from 'react';
import { useTheme, type Theme } from '@/components/providers/ThemeProvider';

const choices: { value: Theme; label: string; ariaLabel: string }[] = [
  { value: 'light', label: 'Light', ariaLabel: 'Mode Terang' },
  { value: 'dark', label: 'Dark', ariaLabel: 'Mode Gelap' },
  { value: 'system', label: 'System', ariaLabel: 'Ikuti Sistem' },
];

const emptySubscribe = () => () => {};

interface ThemeToggleProps {
  variant?: 'desktop' | 'mobile' | 'icon';
}

export function ThemeToggle({ variant = 'desktop' }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (variant === 'icon') {
    const isDark = mounted ? resolvedTheme === 'dark' : false;
    const handleToggle = () => {
      setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    };

    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={
          isDark
            ? 'Tema gelap aktif, klik untuk ubah ke tema terang'
            : 'Tema terang aktif, klik untuk ubah ke tema gelap'
        }
        title={isDark ? 'Tema Gelap' : 'Tema Terang'}
        className="inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-full border border-slate-900/[0.07] dark:border-white/[0.12] bg-slate-900/[0.05] dark:bg-white/[0.08] text-light-on-surface dark:text-dark-on-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:bg-slate-900/[0.09] dark:hover:bg-white/[0.14] hover:text-light-primary dark:hover:text-dark-accent-blue active:translate-y-[1px] active:scale-95 active:shadow-[inset_0_2px_4px_rgba(10,25,47,0.18)] dark:active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.7)] transition-all duration-state-change ease-state-change cursor-pointer"
      >
        {!mounted ? (
          <span className="w-4 h-4 md:w-5 md:h-5 block" aria-hidden="true" />
        ) : isDark ? (
          <svg
            className="w-4 h-4 md:w-5 md:h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          <svg
            className="w-4 h-4 md:w-5 md:h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        )}
      </button>
    );
  }

  const activeTheme: Theme = mounted ? theme : 'system';

  if (variant === 'mobile') {
    return (
      <div
        role="group"
        aria-label="Pengaturan Tema Seluler"
        className="grid grid-cols-3 p-1 rounded-sm border border-light-border dark:border-dark-border bg-light-surface-secondary dark:bg-dark-surface-secondary"
      >
        {choices.map((item) => {
          const isActive = activeTheme === item.value;
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => setTheme(item.value)}
              aria-label={item.ariaLabel}
              aria-pressed={isActive}
              className={`py-2 rounded-sm font-mono text-mono-sm uppercase text-center transition-colors duration-state-change cursor-pointer ${
                isActive
                  ? 'bg-light-surface-card dark:bg-dark-surface-card text-light-primary dark:text-dark-accent-blue'
                  : 'text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Pengaturan Tema"
      className="inline-flex items-center p-0.5 rounded-sm border border-light-border dark:border-dark-border bg-light-surface-secondary dark:bg-dark-surface-secondary"
    >
      {choices.map((item) => {
        const isActive = activeTheme === item.value;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => setTheme(item.value)}
            aria-label={item.ariaLabel}
            aria-pressed={isActive}
            className={`px-2.5 py-1.5 rounded-sm font-mono text-mono-sm uppercase transition-colors duration-state-change cursor-pointer ${
              isActive
                ? 'bg-light-surface-card dark:bg-dark-surface-card text-light-primary dark:text-dark-accent-blue'
                : 'text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
