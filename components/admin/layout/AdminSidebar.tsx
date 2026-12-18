'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ADMIN_NAV_ITEMS } from '@/lib/admin/navigation';
import type { AdminNavItem, AdminUser } from '@/lib/admin/types';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  user?: AdminUser;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AD';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function formatRoleCode(role: string): string {
  return role.trim().toUpperCase().replace(/\s+/g, '_');
}

function NavIcon({ icon }: { icon: AdminNavItem['icon'] | 'portal' }) {
  switch (icon) {
    case 'dashboard':
      return (
        <svg
          className="w-[17px] h-[17px] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'layanan':
      return (
        <svg
          className="w-[17px] h-[17px] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="9" y="2.5" width="6" height="3.5" rx="1" />
          <path d="M9 4.5H7a2 2 0 0 0-2 2v12.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6.5a2 2 0 0 0-2-2h-2" />
        </svg>
      );
    case 'karir':
      return (
        <svg
          className="w-[17px] h-[17px] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="3.75" />
          <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
        </svg>
      );
    case 'konten':
      return (
        <svg
          className="w-[17px] h-[17px] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 20V9" />
        </svg>
      );
    case 'pengaturan':
      return (
        <svg
          className="w-[17px] h-[17px] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="9.5" cy="9.5" r="2.25" />
          <path d="M9.5 4.5v1.25M9.5 13.25v1.25M4.5 9.5h1.25M13.25 9.5h1.25M6 6l.9.9M12.1 12.1l.9.9M13 6l-.9.9M6.9 12.1L6 13" />
          <circle cx="16.25" cy="16.25" r="1.75" />
          <path d="M16.25 12.5v1M16.25 19v1M12.5 16.25h1M19 16.25h1M13.6 13.6l.7.7M18.2 18.2l.7.7M18.9 13.6l-.7.7M14.3 18.2l-.7.7" />
        </svg>
      );
    case 'portal':
      return (
        <svg
          className="w-[17px] h-[17px] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
        </svg>
      );
  }
}

export default function AdminSidebar({ isOpen, onClose, user }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({});

  const activeUser: AdminUser = user ?? {
    name: 'Rizky Pratama',
    email: 'admin@tjbc.co.id',
    role: 'SUPER_ADMIN',
  };

  const menuItems = ADMIN_NAV_ITEMS.filter((item) => (item.section ?? 'menu') === 'menu');
  const systemItems = ADMIN_NAV_ITEMS.filter((item) => item.section === 'sistem');

  function toggleDropdown(key: string) {
    setOpenDropdowns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  async function handleLogout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      onClose();
      router.push('/admin/login');
      router.refresh();
    } catch {
      setIsLoggingOut(false);
    }
  }

  function renderNavLink(item: AdminNavItem) {
    if (item.children && item.children.length > 0) {
      const isExpanded = Boolean(openDropdowns[item.href]);
      const hasActiveChild = item.children.some((child) =>
        child.href === item.href
          ? pathname === child.href
          : pathname === child.href || pathname.startsWith(`${child.href}/`)
      );
      const isParentHighlighted = hasActiveChild && !isExpanded;

      return (
        <div key={item.href} className="space-y-1">
          <button
            type="button"
            onClick={() => toggleDropdown(item.href)}
            aria-expanded={isExpanded}
            className={`group w-full flex items-center justify-between gap-2 px-4 py-3 rounded-full text-[13.5px] leading-5 transition-all duration-state-change cursor-pointer ${
              isParentHighlighted
                ? 'bg-[#0F1420] text-white font-semibold shadow-sm dark:bg-dark-primary dark:text-white'
                : hasActiveChild
                  ? 'bg-slate-100 text-[#0F1420] font-semibold dark:bg-dark-surface-secondary dark:text-dark-on-surface'
                  : 'text-slate-600 font-medium hover:bg-slate-100 hover:text-[#0F1420] dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-secondary dark:hover:text-dark-on-surface'
            }`}
          >
            <span className="flex items-center gap-3.5 min-w-0">
              <span
                className={
                  isParentHighlighted
                    ? 'text-white'
                    : hasActiveChild
                      ? 'text-[#0F1420] dark:text-dark-on-surface'
                      : 'text-slate-500 group-hover:text-[#0F1420] dark:text-dark-on-surface-muted dark:group-hover:text-dark-on-surface transition-colors duration-state-change'
                }
              >
                <NavIcon icon={item.icon} />
              </span>
              <span className="truncate">{item.label}</span>
            </span>

            <svg
              className={`w-4 h-4 shrink-0 transition-transform duration-state-change ${
                isExpanded ? 'rotate-180' : ''
              } ${
                isParentHighlighted
                  ? 'text-white/80'
                  : 'text-slate-400 group-hover:text-[#0F1420] dark:text-dark-on-surface-muted dark:group-hover:text-dark-on-surface'
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {isExpanded && (
            <div className="ml-6 pl-3 border-l border-slate-200 dark:border-dark-border space-y-1 py-0.5">
              {item.children.map((child) => {
                const isChildActive =
                  child.href === item.href
                    ? pathname === child.href
                    : pathname === child.href || pathname.startsWith(`${child.href}/`);

                return (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={onClose}
                    aria-current={isChildActive ? 'page' : undefined}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-full text-[13px] leading-5 transition-all duration-state-change ${
                      isChildActive
                        ? 'bg-[#0F1420] text-white font-semibold shadow-sm dark:bg-dark-primary dark:text-white'
                        : 'text-slate-600 font-medium hover:bg-slate-100 hover:text-[#0F1420] dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-secondary dark:hover:text-dark-on-surface'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isChildActive
                          ? 'bg-white'
                          : 'bg-slate-300 dark:bg-dark-border'
                      }`}
                    />
                    <span className="truncate">{child.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    const isActive =
      item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onClose}
        aria-current={isActive ? 'page' : undefined}
        className={`group flex items-center gap-3.5 px-4 py-3 rounded-full text-[13.5px] leading-5 transition-all duration-state-change ${
          isActive
            ? 'bg-[#0F1420] text-white font-semibold shadow-sm dark:bg-dark-primary dark:text-white'
            : 'text-slate-600 font-medium hover:bg-slate-100 hover:text-[#0F1420] dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-secondary dark:hover:text-dark-on-surface'
        }`}
      >
        <span
          className={
            isActive
              ? 'text-white'
              : 'text-slate-500 group-hover:text-[#0F1420] dark:text-dark-on-surface-muted dark:group-hover:text-dark-on-surface transition-colors duration-state-change'
          }
        >
          <NavIcon icon={item.icon} />
        </span>
        <span className="truncate">{item.label}</span>
      </Link>
    );
  }

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[2px] transition-opacity duration-drawer-slide lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        aria-label="Sidebar Admin"
        className={`fixed top-3 bottom-3 left-3 z-50 w-[264px] flex flex-col justify-between overflow-hidden rounded-[30px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.05)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform duration-drawer-slide ease-drawer-slide lg:top-4 lg:bottom-4 lg:left-4 lg:z-40 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-[calc(100%+1.5rem)]'
        }`}
      >
        {/* Brand Header */}
        <div className="shrink-0 px-5 pt-6 pb-3 flex items-center justify-between gap-2">
          <Link href="/admin" onClick={onClose} className="flex items-center gap-3.5 min-w-0">
            <span className="w-11 h-11 rounded-full bg-[#0F1420] dark:bg-dark-surface dark:border dark:border-dark-border text-white flex items-center justify-center shrink-0 font-display font-bold text-[18px] leading-none">
              T
            </span>
            <span className="flex flex-col gap-0.5 min-w-0">
              <span className="font-display font-bold text-[19px] leading-tight tracking-tight text-[#0F1420] dark:text-dark-on-surface">
                TJBC.
              </span>
              <span className="font-mono text-[10.5px] font-medium leading-tight uppercase tracking-[0.14em] text-[#2563EB] dark:text-dark-accent-blue truncate">
                PORTAL INTERNAL
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="lg:hidden p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-dark-on-surface dark:hover:bg-dark-surface-secondary transition-colors cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Navigation Groups */}
        <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="px-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400 dark:text-dark-on-surface-muted">
              MENU
            </span>
            <nav className="space-y-1" aria-label="Menu Utama Admin">
              {menuItems.map(renderNavLink)}
            </nav>
          </div>

          <div className="flex flex-col gap-2">
            <span className="px-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400 dark:text-dark-on-surface-muted">
              SISTEM
            </span>
            <nav className="space-y-1" aria-label="Menu Sistem Admin">
              {systemItems.map(renderNavLink)}

              <Link
                href="/"
                onClick={onClose}
                className="group flex items-center gap-3.5 px-4 py-3 rounded-full text-[13.5px] leading-5 font-medium text-slate-600 hover:bg-slate-100 hover:text-[#0F1420] dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-secondary dark:hover:text-dark-on-surface transition-all duration-state-change"
              >
                <span className="text-slate-500 group-hover:text-[#0F1420] dark:text-dark-on-surface-muted dark:group-hover:text-dark-on-surface transition-colors duration-state-change">
                  <NavIcon icon="portal" />
                </span>
                <span className="truncate">Portal Publik</span>
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom User Profile & Logout Card */}
        <div className="shrink-0 p-4 pt-2">
          <div className="rounded-[24px] bg-[#0F1420] dark:bg-[#070D18] dark:border dark:border-dark-border p-4 flex flex-col gap-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shrink-0 font-sans font-bold text-xs tracking-wider">
                {getInitials(activeUser.name)}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-sans font-semibold text-[13.5px] leading-snug text-white truncate">
                  {activeUser.name}
                </span>
                <span className="font-mono text-[10.5px] leading-tight uppercase tracking-[0.08em] text-slate-400 truncate">
                  {formatRoleCode(activeUser.role)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full py-2.5 px-4 rounded-full bg-[#1D4ED8] hover:bg-[#2563EB] active:bg-[#1E40AF] text-white font-sans font-semibold text-[12.5px] leading-none tracking-tight transition-colors duration-state-change disabled:opacity-60 cursor-pointer"
            >
              {isLoggingOut ? 'Keluar...' : 'Keluar Sesi'}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
