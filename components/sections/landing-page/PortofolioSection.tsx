'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DEFAULT_LANDING_CONTENT } from '@/lib/cms/defaults';
import type { LandingCmsContent } from '@/lib/cms/types';

gsap.registerPlugin(ScrollTrigger);

function getInitials(author: string) {
  return author
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

interface PortofolioSectionProps {
  data?: LandingCmsContent['portofolio'];
}

export default function PortofolioSection({
  data = DEFAULT_LANDING_CONTENT.portofolio,
}: PortofolioSectionProps) {
  const container = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews =
    data.reviews.length > 0 ? data.reviews : DEFAULT_LANDING_CONTENT.portofolio.reviews;
  const safeActiveIndex = activeIndex % reviews.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anim-port', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.1,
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

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const visibleCount = Math.min(3, reviews.length);
  const visibleTestimonials = Array.from({ length: visibleCount }, (_, offset) => ({
    item: reviews[(safeActiveIndex + offset) % reviews.length],
    displayNumber: ((safeActiveIndex + offset) % reviews.length) + 1,
  }));

  return (
    <section
      ref={container}
      id="portofolio"
      className="bg-light-surface-secondary/75 dark:bg-dark-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-3">
        <div className="rounded-[28px] lg:rounded-[36px] bg-light-surface-card dark:bg-dark-surface-card border border-light-border/90 dark:border-dark-border shadow-[0_12px_40px_rgba(11,79,158,0.06)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.42)] p-6 sm:p-8 lg:p-12">
          <div className="anim-port">
            <span className="font-mono text-mono-sm uppercase tracking-[0.14em] font-semibold text-light-primary dark:text-dark-accent-blue">
              PORTOFOLIO &amp; ULASAN KLIEN
            </span>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7 xl:gap-8 items-stretch anim-port">
            {visibleTestimonials.map(({ item, displayNumber }, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className={`${idx > 0 ? 'hidden lg:flex' : 'flex'} max-w-2xl lg:max-w-none w-full mx-auto flex-col items-center`}
              >
                <div className="relative w-full pt-5 flex-1 flex flex-col">
                  <div className="relative flex-1 flex items-center justify-center rounded-[28px] sm:rounded-[32px] rounded-br-[8px] bg-white border border-light-border/90 dark:border-white/20 shadow-[0_16px_44px_rgba(11,79,158,0.08)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.45)] px-6 sm:px-8 pt-10 sm:pt-12 pb-20 sm:pb-24 text-center">
                    <div
                      className="absolute -top-5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-light-primary to-[#1E6FD9] text-white font-mono text-mono-md font-semibold shadow-[0_6px_16px_rgba(11,79,158,0.28)]"
                      aria-hidden="true"
                    >
                      {displayNumber}
                    </div>

                    <blockquote className="font-body text-[15px] leading-[1.7] text-light-on-surface-muted text-pretty">
                      &ldquo;{item.review}&rdquo;
                    </blockquote>
                  </div>

                  <div className="relative z-10 -mt-14 sm:-mt-16 mx-auto w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-full bg-white p-2.5 shadow-[0_10px_28px_rgba(11,79,158,0.10)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
                    <div className="w-full h-full rounded-full border-[1.5px] border-dashed border-light-primary/45 p-2">
                      <div
                        className="w-full h-full rounded-full bg-gradient-to-br from-light-primary/15 to-light-primary/[0.04] flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-light-primary">
                          {getInitials(item.nama)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 text-center flex flex-col items-center gap-1">
                  <span className="font-display text-[20px] sm:text-headline-md font-bold text-light-on-surface dark:text-dark-on-surface">
                    {item.nama}
                  </span>
                  <span className="font-label text-[13px] sm:text-label-lg font-semibold text-light-primary dark:text-dark-accent-blue">
                    {item.pekerjaan}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {item.instansi.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 sm:mt-10 flex items-center justify-end gap-4 anim-port">
            <span className="font-mono text-mono-sm text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
              {String(safeActiveIndex + 1).padStart(2, '0')} /{' '}
              {String(reviews.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Testimoni sebelumnya"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-secondary text-light-on-surface dark:text-dark-on-surface shadow-[0_2px_8px_rgba(10,25,47,0.04)] transition-all duration-state-change hover:border-light-primary dark:hover:border-dark-accent-blue hover:bg-light-primary hover:text-white dark:hover:bg-dark-primary dark:hover:text-white active:translate-y-[1px] active:scale-95 cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path
                    d="M13 8H3M7 4L3 8l4 4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Testimoni berikutnya"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-secondary text-light-on-surface dark:text-dark-on-surface shadow-[0_2px_8px_rgba(10,25,47,0.04)] transition-all duration-state-change hover:border-light-primary dark:hover:border-dark-accent-blue hover:bg-light-primary hover:text-white dark:hover:bg-dark-primary dark:hover:text-white active:translate-y-[1px] active:scale-95 cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
