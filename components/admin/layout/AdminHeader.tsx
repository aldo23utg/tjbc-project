'use client';

import { useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useTheme } from '@/components/providers/ThemeProvider';
import { ADMIN_NAV_ITEMS } from '@/lib/admin/navigation';
import type { AdminUser } from '@/lib/admin/types';

interface AdminHeaderProps {
  user: AdminUser;
  onOpenSidebar: () => void;
}

const emptySubscribe = () => () => {};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function AdminHeader({ user, onOpenSidebar }: AdminHeaderProps) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted ? resolvedTheme === 'dark' : false;

  const matchedChild = ADMIN_NAV_ITEMS.flatMap((item) =>
    (item.children ?? []).map((child) => ({ parentHref: item.href, child }))
  ).find(({ parentHref, child }) =>
    child.href === parentHref
      ? pathname === child.href
      : pathname === child.href || pathname.startsWith(`${child.href}/`)
  )?.child;

  const currentNav =
    matchedChild ??
    ADMIN_NAV_ITEMS.find((item) =>
      item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
    ) ??
    ADMIN_NAV_ITEMS[0];

  function handleToggleTheme() {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  }

  return (
    <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2 sm:pt-6 sm:pb-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3.5 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Buka navigasi admin"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card text-[#0F1420] dark:text-dark-on-surface shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:border-slate-300 dark:hover:border-dark-primary/50 transition-colors duration-state-change cursor-pointer shrink-0"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M3.5 6h13M3.5 10h13M3.5 14h13" strokeLinecap="round" />
          </svg>
        </button>

        <div className="flex flex-col gap-0.5 min-w-0">
          <h1 className="font-display font-bold text-xl sm:text-[26px] leading-tight tracking-[-0.02em] text-[#0F1420] dark:text-dark-on-surface truncate">
            {currentNav.label}
          </h1>
          <p className="font-body text-[13px] sm:text-[13.5px] leading-snug text-slate-500 dark:text-dark-on-surface-muted truncate">
            {currentNav.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={handleToggleTheme}
          aria-label={
            isDark
              ? 'Tema gelap aktif, klik untuk ubah ke tema terang'
              : 'Tema terang aktif, klik untuk ubah ke tema gelap'
          }
          title={isDark ? 'Ubah ke Tema Terang' : 'Ubah ke Tema Gelap'}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card text-[#0F1420] dark:text-dark-on-surface shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.25)] hover:border-slate-300 dark:hover:border-dark-primary/50 hover:text-[#1D4ED8] dark:hover:text-dark-accent-blue transition-all duration-state-change active:scale-95 cursor-pointer"
        >
          {!mounted ? (
            <span className="w-[18px] h-[18px] block" aria-hidden="true" />
          ) : isDark ? (
            <svg
              className="w-[18px] h-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg
              className="w-[18px] h-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3.5" />
              <path d="M12 2.5v2M12 19.5v2M5.28 5.28l1.42 1.42M17.3 17.3l1.42 1.42M2.5 12h2M19.5 12h2M6.7 17.3l-1.42 1.42M18.72 5.28l-1.42 1.42" />
            </svg>
          )}
        </button>

        <Link
          href="/admin/pengaturan"
          className="group inline-flex items-center gap-3 p-1.5 sm:pr-5 rounded-full border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.25)] hover:border-slate-300 dark:hover:border-dark-primary/50 transition-colors duration-state-change"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EEF2FA] dark:bg-dark-surface-secondary font-mono font-semibold text-xs uppercase tracking-wide text-[#1D4ED8] dark:text-dark-accent-blue shrink-0">
            {getInitials(user.name)}
          </span>

          <div className="hidden sm:flex flex-col items-start min-w-0">
            <span className="font-sans font-semibold text-[13.5px] leading-tight text-[#0F1420] dark:text-dark-on-surface group-hover:text-[#1D4ED8] dark:group-hover:text-dark-accent-blue transition-colors duration-state-change truncate max-w-[160px]">
              {user.name}
            </span>
            <span className="font-body text-[12px] leading-tight text-slate-500 dark:text-dark-on-surface-muted truncate max-w-[160px]">
              {user.role}
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
}
