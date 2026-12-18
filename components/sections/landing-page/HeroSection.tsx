'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function HeroSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anim-hero', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="bg-gradient-to-b from-light-surface to-light-surface-secondary/75 dark:from-dark-surface dark:to-dark-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2 md:pt-4 md:pb-3">
        <div className="rounded-[28px] lg:rounded-[36px] bg-light-surface-card dark:bg-dark-surface-card border border-light-border/90 dark:border-dark-border shadow-[0_12px_40px_rgba(11,79,158,0.06)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.42)] p-6 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="anim-hero inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-primary/[0.08] dark:bg-dark-primary/15 border border-light-primary/15 dark:border-dark-primary/25">
                <span
                  className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-accent-blue shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-[11px] sm:text-label-md font-semibold uppercase tracking-[0.08em] text-light-primary dark:text-dark-accent-blue">
                  Surabaya
                </span>
              </div>

              <h1 className="anim-hero mt-5 font-display text-[32px] leading-[1.15] tracking-[-0.025em] sm:text-[40px] lg:text-display-lg font-bold text-light-on-surface dark:text-dark-on-surface">
                Standar Baru Pengelolaan Fasilitas &amp; Tenaga Alih Daya.
              </h1>

              <p className="anim-hero mt-4 font-body text-[15px] leading-[1.6] sm:text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-xl text-pretty">
                Mitra korporasi dan residensial untuk General Cleaning, perawatan taman, serta
                Office Boy/Girl, Satpam Gada Pratama, dan Supir Perusahaan.
              </p>

              <div className="anim-hero mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <a
                  href="#kontak"
                  className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-white font-label text-label-lg shadow-[0_6px_18px_rgba(11,79,158,0.22)] dark:shadow-[0_6px_18px_rgba(59,130,246,0.25)] transition-all duration-state-change ease-state-change hover:bg-deep-navy dark:hover:bg-dark-accent-blue dark:hover:text-dark-on-primary active:translate-y-[1px] active:scale-[0.99]"
                >
                  <span>Hubungi Kami</span>
                </a>

                <Link
                  href="/layanan"
                  className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-white/[0.03] text-light-on-surface dark:text-dark-on-surface font-label text-label-lg shadow-[0_2px_8px_rgba(10,25,47,0.03)] transition-all duration-state-change ease-state-change hover:border-light-primary dark:hover:border-dark-accent-blue hover:text-light-primary dark:hover:text-dark-accent-blue hover:bg-light-primary/[0.04] active:translate-y-[1px] active:scale-[0.99]"
                >
                  <span>Layanan Kami</span>
                </Link>
              </div>
            </div>

            <div className="anim-hero lg:col-span-6">
              <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] aspect-[4/3] bg-light-surface-secondary dark:bg-dark-surface-secondary ring-1 ring-slate-900/[0.06] dark:ring-white/[0.08]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrCO5bSaBouNWh0S-XhTY_z_8ohmsfp1xwhyOWxS3oxPCKpoQH4aIdXAhcc7gNYYCKU-mcoseKRGGdTKcTrDjoh5TSGjBeikpAOJFGoJI8SLAhF5D_PmXxrbaJ3o_xCsccxhZb1NQIGDiT8yYB8qlRdy7DcbbJ5538qptnNlafjMozRxOmuVggnn0hquJXXgWXkS4DXX_zAOnqBlKg7voI1FV7rE5NvAYsjdA_JcseXoMsKIvZDbbho"
                  alt="Tim operasional profesional PT Tunas Jaya Bersinar Cemerlang di lobi gedung korporat"
                  className="w-full h-full object-cover object-center"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
