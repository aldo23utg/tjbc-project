'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ADMIN_NAV_ITEMS } from '@/lib/admin/navigation';
import type { AdminNavItem } from '@/lib/admin/types';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function NavIcon({ icon }: { icon: AdminNavItem['icon'] }) {
  switch (icon) {
    case 'dashboard':
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case 'layanan':
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 12h6M9 16h4" strokeLinecap="round" />
        </svg>
      );
    case 'karir':
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'pengaturan':
      return (
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-deep-navy/60 transition-opacity duration-drawer-slide lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        aria-label="Sidebar Admin"
        className={`fixed inset-y-0 left-0 z-50 w-64 h-screen flex flex-col border-r border-deep-navy-border bg-deep-navy text-on-deep-navy transition-transform duration-drawer-slide ease-drawer-slide lg:z-40 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 shrink-0 px-5 flex items-center justify-between border-b border-deep-navy-border">
          <Link href="/admin" onClick={onClose} className="flex items-center gap-3">
            <span className="inline-flex items-baseline gap-0.5 font-display text-headline-md tracking-tight text-on-deep-navy">
              <span>TJBC</span>
              <span className="text-dark-accent-blue">.</span>
            </span>
            <span className="px-2 py-0.5 rounded-sm border border-deep-navy-border font-mono text-mono-sm uppercase text-deep-navy-muted">
              ADMIN
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="lg:hidden p-1.5 rounded-sm border border-deep-navy-border text-deep-navy-muted hover:text-on-deep-navy cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" strokeLinecap="square" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="px-3 font-mono text-mono-sm uppercase text-deep-navy-muted">
              MENU UTAMA
            </span>

            <nav className="space-y-1" aria-label="Navigasi Admin">
              {ADMIN_NAV_ITEMS.map((item, idx) => {
                const isActive =
                  item.href === '/admin'
                    ? pathname === '/admin'
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                      isActive
                        ? 'bg-brand-blue text-on-brand-blue'
                        : 'text-deep-navy-muted hover:bg-dark-surface-secondary hover:text-on-deep-navy'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <NavIcon icon={item.icon} />
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={`font-mono text-mono-sm ${
                        isActive ? 'text-on-brand-blue/80' : 'text-deep-navy-muted/60'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="md:hidden px-3 pt-4 border-t border-deep-navy-border flex flex-col gap-2.5">
            <span className="font-mono text-mono-sm uppercase text-deep-navy-muted">
              TAMPILAN TEMA
            </span>
            <ThemeToggle variant="mobile" />
          </div>
        </div>

        <div className="shrink-0 p-4 border-t border-deep-navy-border">
          <Link
            href="/"
            className="flex items-center justify-between px-3 py-2.5 rounded-sm border border-deep-navy-border font-label text-label-lg text-deep-navy-muted hover:text-on-deep-navy hover:border-dark-accent-blue transition-colors duration-state-change"
          >
            <span>Lihat Website Publik</span>
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </aside>
    </>
  );
}
