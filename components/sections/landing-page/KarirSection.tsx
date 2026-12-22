'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_OPEN_POSITIONS = ['Office Boy/Girl', 'Supir', 'Satpam'];

interface KarirSectionProps {
  positions?: string[];
}

export default function KarirSection({ positions }: KarirSectionProps) {
  const openPositions =
    positions && positions.length > 0 ? positions : DEFAULT_OPEN_POSITIONS;
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anim-karir', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 85%',
            once: true,
          },
        });
      });
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      id="karir"
      className="bg-light-surface-secondary/75 dark:bg-dark-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-3">
        <div className="anim-karir relative overflow-hidden rounded-[28px] lg:rounded-[36px] bg-deep-navy/92 dark:bg-deep-navy/85 backdrop-blur-xl backdrop-saturate-150 border border-white/[0.14] ring-1 ring-inset ring-white/[0.08] shadow-[0_18px_48px_rgba(10,25,47,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] p-6 sm:p-8 lg:p-12">
          {/* Subtle glassmorphism ambient glows */}
          <div
            className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-brand-blue/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-dark-accent-blue/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-brand-blue/15"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] sm:text-mono-sm uppercase tracking-[0.14em] text-deep-navy-muted">
                REKRUTMEN RESMI
              </span>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-light-primary dark:bg-dark-primary text-white font-mono text-[11px] sm:text-mono-sm font-semibold uppercase tracking-[0.08em] shadow-[0_4px_14px_rgba(11,79,158,0.4)]">
                {String(openPositions.length).padStart(2, '0')} POSISI
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
              <div className="lg:col-span-8 flex flex-col">
                <h2 className="font-display text-[28px] leading-[1.15] tracking-[-0.02em] sm:text-headline-lg lg:text-[40px] font-bold text-white">
                  Bergabung Bersama Kami
                </h2>

                <p className="mt-3 font-body text-[15px] sm:text-body-lg text-deep-navy-muted">
                  Terbuka untuk posisi:
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                  {openPositions.map((position) => (
                    <span
                      key={position}
                      className="inline-flex items-center px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.12] backdrop-blur-md text-on-deep-navy font-label text-[13px] sm:text-label-lg font-semibold"
                    >
                      {position}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  href="/karir"
                  className="inline-flex items-center justify-center w-full lg:w-auto lg:min-w-[220px] h-12 px-8 rounded-full bg-white text-deep-navy font-label text-label-lg font-semibold shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-all duration-state-change ease-state-change hover:bg-light-surface-secondary hover:text-light-primary active:translate-y-[1px] active:scale-[0.99]"
                >
                  <span>Portal Karir</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
