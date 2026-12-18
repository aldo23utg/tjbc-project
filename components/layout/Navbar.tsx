'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const NAV_ITEMS = [
  { href: '/', label: 'Beranda', code: '01', exact: true },
  { href: '/layanan', label: 'Layanan', code: '02', exact: false },
  { href: '/karir', label: 'Karir', code: '03', exact: false },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileCompact, setIsMobileCompact] = useState(false);
  const lastScrollYRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    lastScrollYRef.current = Math.max(window.scrollY, 0);

    const handleScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      setScrolled(currentY > 12);

      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 24) {
        setIsMobileCompact(false);
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 10 && currentY > 56) {
        setIsMobileCompact(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -10) {
        setIsMobileCompact(false);
        lastScrollYRef.current = currentY;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeDrawer = () => setIsOpen(false);

  const isRouteActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <>
      <header
        id="main-navbar"
        className="sticky top-0 z-40 w-full pt-3 md:pt-4 px-4 sm:px-6 lg:px-8 pointer-events-none"
      >
        <div
          className={`pointer-events-auto ml-auto md:mx-auto md:w-full md:max-w-7xl h-12 md:h-16 rounded-full backdrop-blur-xl backdrop-saturate-150 border flex items-center md:justify-between md:gap-4 lg:gap-6 overflow-hidden md:overflow-visible will-change-[width] transition-[width,padding,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            isMobileCompact
              ? 'w-12 pl-[5px] pr-[5px] md:pl-7 md:pr-2.5 lg:pl-8'
              : 'w-full pl-4 pr-[5px] md:pl-7 md:pr-2.5 lg:pl-8'
          } ${
            scrolled
              ? 'bg-white/78 dark:bg-dark-surface-card/78 border-white/80 dark:border-white/[0.14] ring-1 ring-slate-900/[0.09] dark:ring-white/[0.05] shadow-[0_12px_36px_rgba(10,25,47,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.12)]'
              : 'bg-white/65 dark:bg-dark-surface-card/65 border-white/70 dark:border-white/[0.10] ring-1 ring-slate-900/[0.06] dark:ring-white/[0.04] shadow-[0_8px_28px_rgba(10,25,47,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.09)]'
          }`}
        >
          <Link
            href="/"
            className={`inline-flex items-baseline gap-0.5 whitespace-nowrap font-display text-title-md md:text-headline-md tracking-tight text-light-on-surface dark:text-dark-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-full transition-[max-width,padding,opacity,transform] ease-[cubic-bezier(0.32,0.72,0,1)] ${
              isMobileCompact
                ? 'max-w-0 px-0 opacity-0 -translate-x-2 scale-90 duration-200 delay-0 overflow-hidden pointer-events-none md:max-w-none md:px-1 md:opacity-100 md:translate-x-0 md:scale-100 md:overflow-visible md:pointer-events-auto'
                : 'max-w-[140px] px-1 opacity-100 translate-x-0 scale-100 duration-400 delay-150 md:max-w-none md:delay-0'
            }`}
            aria-label="Beranda TJBC"
            onClick={closeDrawer}
          >
            <span>TJBC</span>
            <span className="text-light-primary dark:text-dark-accent-blue">.</span>
          </Link>

          <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-2 lg:gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = isRouteActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-5 py-2 rounded-full font-label text-label-lg select-none transition-all duration-state-change ease-state-change active:translate-y-[1.5px] active:scale-[0.96] active:bg-slate-900/[0.09] dark:active:bg-slate-950/70 active:border-slate-900/[0.12] dark:active:border-black/60 active:shadow-[inset_0_3px_6px_rgba(10,25,47,0.22),0_1px_0_rgba(255,255,255,0.85)] dark:active:shadow-[inset_0_3px_7px_rgba(0,0,0,0.85),0_1px_0_rgba(255,255,255,0.06)] ${
                    isActive
                      ? 'translate-y-[1px] scale-[0.98] text-light-primary dark:text-dark-accent-blue bg-slate-900/[0.06] dark:bg-slate-950/55 border border-slate-900/[0.10] dark:border-black/50 shadow-[inset_0_2px_4px_rgba(10,25,47,0.18),inset_0_1px_1px_rgba(10,25,47,0.10),0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[inset_0_2px_5px_rgba(0,0,0,0.75),inset_0_1px_2px_rgba(0,0,0,0.55),0_1px_0_rgba(255,255,255,0.08)]'
                      : 'border border-transparent text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-white/60 dark:hover:bg-white/[0.06] hover:border-white/70 dark:hover:border-white/[0.08] hover:shadow-[0_2px_8px_rgba(10,25,47,0.06)] dark:hover:shadow-[0_2px_8px_rgba(0,0,0,0.25)]'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto md:ml-0 flex items-center md:gap-2.5">
            <div
              className={`shrink-0 transition-[width,margin,opacity,transform] ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isMobileCompact
                  ? 'w-0 mr-0 opacity-0 translate-x-2 scale-75 duration-250 delay-0 overflow-hidden pointer-events-none md:w-auto md:mr-0 md:opacity-100 md:translate-x-0 md:scale-100 md:overflow-visible md:pointer-events-auto'
                  : 'w-9 mr-1.5 opacity-100 translate-x-0 scale-100 duration-400 delay-100 md:w-auto md:mr-0 md:delay-0'
              }`}
            >
              <ThemeToggle variant="icon" />
            </div>

            <Link
              href="/#kontak"
              className="hidden md:inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-[0_4px_14px_rgba(11,79,158,0.25)] dark:shadow-[0_4px_14px_rgba(59,130,246,0.25)] transition-all duration-state-change ease-state-change hover:bg-deep-navy dark:hover:bg-dark-accent-blue active:translate-y-[1px] active:scale-[0.97] active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.35)]"
            >
              <span>Hubungi Kami</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="md:hidden shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface shadow-[0_4px_12px_rgba(10,25,47,0.2)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:bg-light-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary active:translate-y-[1px] active:scale-95 active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.4)] transition-all duration-state-change cursor-pointer"
              aria-label="Buka menu navigasi"
              aria-controls="mobile-drawer"
              aria-expanded={isOpen}
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <path d="M4.5 6.5h11M4.5 10h11M4.5 13.5h11" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 z-50 bg-deep-navy/45 backdrop-blur-xs transition-opacity duration-drawer-slide md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      {/* Mobile Sidebar Drawer */}
      <aside
        id="mobile-drawer"
        className={`fixed inset-y-3 right-3 z-50 w-72 max-w-[calc(100vw-1.5rem)] rounded-3xl bg-white/85 dark:bg-dark-surface-card/85 backdrop-blur-xl backdrop-saturate-150 border border-white/70 dark:border-white/[0.12] shadow-[0_16px_48px_rgba(10,25,47,0.18)] dark:shadow-[0_20px_56px_rgba(0,0,0,0.65)] transform transition-transform duration-drawer-slide ease-drawer-slide flex flex-col justify-between p-5 overflow-y-auto md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-[calc(100%+1.5rem)]'
        }`}
        aria-label="Menu Seluler"
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between pb-3.5 border-b border-light-border/70 dark:border-dark-border/70">
            <span className="font-display text-title-md text-light-on-surface dark:text-dark-on-surface">
              TJBC<span className="text-light-primary dark:text-dark-accent-blue">.</span>
            </span>
            <button
              type="button"
              onClick={closeDrawer}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-slate-900/[0.08] dark:border-white/[0.12] bg-white/55 dark:bg-white/[0.06] text-light-on-surface dark:text-dark-on-surface active:translate-y-[1px] active:scale-95 active:shadow-[inset_0_2px_4px_rgba(10,25,47,0.18)] dark:active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.7)] transition-all duration-state-change cursor-pointer"
              aria-label="Tutup menu"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M3 3l10 10M13 3L3 13" strokeLinecap="square" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-col gap-1.5" aria-label="Navigasi Seluler">
            {NAV_ITEMS.map((item) => {
              const isActive = isRouteActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeDrawer}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-2.5 rounded-full font-label text-[15px] leading-5 font-semibold flex items-center justify-between transition-all duration-state-change active:translate-y-[1px] active:scale-[0.98] active:bg-slate-900/[0.09] dark:active:bg-slate-950/70 active:shadow-[inset_0_3px_6px_rgba(10,25,47,0.2)] dark:active:shadow-[inset_0_3px_7px_rgba(0,0,0,0.8)] ${
                    isActive
                      ? 'translate-y-[1px] text-light-primary dark:text-dark-accent-blue bg-slate-900/[0.06] dark:bg-slate-950/55 border border-slate-900/[0.10] dark:border-black/50 shadow-[inset_0_2px_4px_rgba(10,25,47,0.18),0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[inset_0_2px_5px_rgba(0,0,0,0.75),0_1px_0_rgba(255,255,255,0.08)]'
                      : 'border border-transparent text-light-on-surface dark:text-dark-on-surface hover:bg-white/60 dark:hover:bg-white/[0.06]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] leading-4">{item.code}</span>
                </Link>
              );
            })}
            <Link
              href="/#kontak"
              onClick={closeDrawer}
              className="px-4 py-2.5 rounded-full border border-transparent font-label text-[15px] leading-5 font-semibold text-light-on-surface dark:text-dark-on-surface flex items-center justify-between transition-all duration-state-change hover:bg-white/60 dark:hover:bg-white/[0.06] active:translate-y-[1px] active:scale-[0.98] active:bg-slate-900/[0.09] dark:active:bg-slate-950/70 active:shadow-[inset_0_3px_6px_rgba(10,25,47,0.2)] dark:active:shadow-[inset_0_3px_7px_rgba(0,0,0,0.8)]"
            >
              <span>Hubungi Kami</span>
              <span className="font-mono text-[11px] leading-4">04</span>
            </Link>
          </nav>
        </div>

        {/* Bottom Controls: Theme Toggle & Help Center Card */}
        <div className="mt-6 flex flex-col gap-3">
          <div className="px-4 py-2.5 rounded-2xl border border-slate-900/[0.08] dark:border-white/[0.10] bg-white/55 dark:bg-white/[0.04] flex items-center justify-between gap-3">
            <span className="font-label text-[14px] leading-5 font-semibold text-light-on-surface dark:text-dark-on-surface">
              Tema Tampilan
            </span>
            <ThemeToggle variant="icon" />
          </div>

          {/* Help Center Card */}
          <div className="p-4 rounded-2xl border border-slate-900/[0.08] dark:border-white/[0.10] bg-white/55 dark:bg-white/[0.04] flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] leading-4 uppercase text-light-primary dark:text-dark-accent-blue">
                PUSAT BANTUAN
              </span>
              <p className="font-body text-[13px] leading-5 text-light-on-surface dark:text-dark-on-surface text-balance">
                Senin — Jumat, 08:00 — 17:00 WIB
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://wa.me/6281294007820"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] leading-4 font-semibold active:translate-y-[1px] active:scale-[0.98] transition-all duration-state-change"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+622178834510"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-slate-900/[0.08] dark:border-white/[0.12] bg-white/70 dark:bg-white/[0.06] text-light-on-surface dark:text-dark-on-surface font-label text-[13px] leading-4 font-semibold active:translate-y-[1px] active:scale-[0.98] transition-all duration-state-change"
              >
                <span>Telepon</span>
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
