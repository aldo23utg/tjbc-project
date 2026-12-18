'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ADMIN_NAV_ITEMS } from '@/lib/admin/navigation';
import type { AdminUser } from '@/lib/admin/types';

interface AdminHeaderProps {
  user: AdminUser;
  onOpenSidebar: () => void;
}

export default function AdminHeader({ user, onOpenSidebar }: AdminHeaderProps) {
  const pathname = usePathname();

  const currentNav =
    ADMIN_NAV_ITEMS.find((item) =>
      item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)
    ) ?? ADMIN_NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 border-b border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Buka navigasi admin"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-secondary dark:hover:bg-dark-surface-secondary transition-colors duration-state-change cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="square" />
          </svg>
        </button>

        <div className="flex items-center gap-3 min-w-0">
          <h1 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
            {currentNav.label}
          </h1>
          <span
            aria-hidden="true"
            className="hidden md:inline-block w-1 h-1 rounded-full bg-light-border dark:bg-dark-border shrink-0"
          />
          <p className="hidden md:block font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
            {currentNav.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <div className="hidden md:block">
          <ThemeToggle variant="desktop" />
        </div>

        <Link
          href="/admin/pengaturan"
          className="flex items-center gap-3 pl-3 sm:border-l border-light-border dark:border-dark-border group"
        >
          <div className="hidden sm:flex flex-col items-end">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-accent-blue transition-colors duration-state-change">
              {user.name}
            </span>
            <span className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {user.role}
            </span>
          </div>
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-border dark:border-dark-border bg-primary-container font-mono text-mono-sm uppercase text-on-primary-container">
            AD
          </span>
        </Link>
      </div>
    </header>
  );
}
