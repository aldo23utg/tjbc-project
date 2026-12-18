'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const misiItems = [
  'Menyelenggarakan layanan kebersihan dan pemeliharaan gedung berbasis prosedur operasional standar (SOP) yang terukur dan diaudit berkala.',
  'Mengembangkan kompetensi sumber daya manusia melalui pelatihan teknis berkelanjutan, pembinaan etika kerja, dan sertifikasi profesi.',
  'Menerapkan teknologi peralatan modern dan bahan pembersih ramah lingkungan demi menjaga keberlanjutan aset serta kesehatan penghuni gedung.',
  'Menjamin kepatuhan penuh terhadap regulasi ketenagakerjaan, keselamatan kerja (K3), dan hak-hak normatif seluruh personel alih daya.',
  'Membangun kemitraan jangka panjang yang transparan, responsif, dan berorientasi pada efisiensi biaya operasional klien korporasi.',
];

export default function VisiMisiSection() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anim-visi', {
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
      id="tentang"
      className="bg-light-surface-secondary/75 dark:bg-dark-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-3">
        <div className="rounded-[28px] lg:rounded-[36px] bg-light-surface-card dark:bg-dark-surface-card border border-light-border/90 dark:border-dark-border shadow-[0_12px_40px_rgba(11,79,158,0.06)] dark:shadow-[0_16px_44px_rgba(0,0,0,0.42)] p-6 sm:p-8 lg:p-12">
          <div className="anim-visi">
            <span className="font-mono text-mono-sm uppercase tracking-[0.14em] font-semibold text-light-primary dark:text-dark-accent-blue">
              VISI &amp; MISI TJBC
            </span>
          </div>

          <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 anim-visi">
              <div className="rounded-[20px] sm:rounded-[24px] bg-light-surface-secondary/65 dark:bg-dark-surface-secondary/80 border border-light-border/90 dark:border-dark-border p-5 sm:p-7">
                <span className="font-label text-label-md uppercase tracking-[0.08em] font-semibold text-light-primary dark:text-dark-accent-blue">
                  VISI
                </span>
                <p className="mt-3 font-body text-[15px] leading-[1.65] sm:text-body-lg font-medium text-light-on-surface dark:text-dark-on-surface text-pretty">
                  Menjadi mitra strategis terdepan di Indonesia dalam pengelolaan fasilitas,
                  kebersihan profesional, dan penyediaan tenaga alih daya yang berintegritas serta
                  berstandar internasional.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col anim-visi">
              <span className="font-label text-label-md uppercase tracking-[0.08em] font-semibold text-light-on-surface-muted dark:text-dark-on-surface-muted">
                MISI
              </span>

              <ol className="mt-5 flex flex-col gap-5 sm:gap-6">
                {misiItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <span className="font-mono text-mono-md font-semibold text-light-primary dark:text-dark-accent-blue shrink-0 pt-[2px]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="font-body text-[15px] leading-[1.6] sm:text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
