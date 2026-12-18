'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const layananData = [
  {
    number: '01',
    // tag: 'SOP BERSTANDAR K3',
    title: 'General Cleaning',
    description: 'Pembersihan gedung komersial 24 sektor dan properti residensial.',
    ctaLabel: 'Atur Jadwal',
    href: '/layanan',
    featured: true,
  },
  {
    number: '02',
    // tag: 'PEMELIHARAAN BERKALA',
    title: 'Perawatan Taman',
    description: 'Pemeliharaan lanskap korporat berkala kontrak 6–36 bulan.',
    ctaLabel: 'Ajukan Kontrak',
    href: '/layanan/kontrak-taman',
    featured: false,
  },
  {
    number: '03',
    // tag: 'LEGALITAS & BPJS PENUH',
    title: 'Perusahaan Alih Daya',
    description: 'Office Boy/Girl, Satpam Gada Pratama, dan Supir Perusahaan.',
    ctaLabel: 'Ajukan Kontrak',
    href: '/layanan',
    featured: false,
  },
] as const;

export default function LayananSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anim-layanan', {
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

  return (
    <section
      ref={container}
      id="layanan"
      className="bg-light-surface-secondary/75 dark:bg-dark-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-3">
        <div className="rounded-[28px] lg:rounded-[36px] bg-light-surface-card dark:bg-dark-surface-card border border-light-border/90 dark:border-dark-border shadow-[0_12px_40px_rgba(11,79,158,0.06)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.42)] p-6 sm:p-8 lg:p-12">
          <h2 className="anim-layanan font-display text-[26px] leading-[1.2] tracking-[-0.02em] sm:text-headline-lg font-bold text-light-on-surface dark:text-dark-on-surface">
            Layanan Kami
          </h2>

          <div className="mt-5 sm:mt-7 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
            {layananData.map((service) => (
              <article
                key={service.number}
                className={`anim-layanan rounded-[20px] sm:rounded-[24px] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-colors duration-state-change ${
                  service.featured
                    ? 'bg-brand-blue text-on-brand-blue border border-brand-blue shadow-[0_10px_28px_rgba(11,79,158,0.22)] dark:shadow-[0_12px_32px_rgba(11,79,158,0.35)]'
                    : 'bg-light-surface-secondary/65 dark:bg-dark-surface-secondary/80 border border-light-border/90 dark:border-dark-border'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-mono text-[11px] sm:text-mono-sm uppercase tracking-[0.1em] ${
                        service.featured
                          ? 'text-on-brand-blue/75'
                          : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
                      }`}
                    >
                      {/* {service.tag} */}
                    </span>
                    <span
                      className={`font-mono text-[26px] sm:text-mono-lg leading-none font-semibold ${
                        service.featured
                          ? 'text-on-brand-blue'
                          : 'text-light-primary dark:text-dark-accent-blue'
                      }`}
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 font-display text-[22px] sm:text-headline-md leading-[1.2] font-bold ${
                      service.featured
                        ? 'text-on-brand-blue'
                        : 'text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-2.5 font-body text-[14px] leading-[1.6] sm:text-body-md text-pretty ${
                      service.featured
                        ? 'text-on-brand-blue/85'
                        : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <Link
                  href={service.href}
                  className={`inline-flex items-center justify-center w-full h-11 px-6 rounded-full font-label text-label-lg transition-all duration-state-change ease-state-change active:translate-y-[1px] active:scale-[0.99] ${
                    service.featured
                      ? 'bg-white text-light-primary shadow-[0_4px_12px_rgba(10,25,47,0.12)] hover:bg-light-surface-secondary'
                      : 'bg-white text-deep-navy border border-light-border dark:border-white/20 shadow-[0_4px_12px_rgba(10,25,47,0.06)] hover:border-light-primary hover:bg-light-surface-secondary hover:text-light-primary'
                  }`}
                >
                  <span>{service.ctaLabel}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
