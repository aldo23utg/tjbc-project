'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { WhatsAppIcon } from '@/components/ui/icons';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = '6281294007820';

function buildWhatsAppUrl(serviceName: string) {
  const text = `Halo TJBC, saya ingin berkonsultasi mengenai layanan ${serviceName}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const servedSectors = [
  'Perusahaan',
  'Cafe',
  'Rumah Sakit',
  'Bank',
  'Stasiun',
  'Terminal',
  'Bandara',
  'Hotel / Resort',
  'Villa / Guesthouse',
  'Apartemen',
  'Mall',
  'Supermarket / Minimarket',
  'Showroom / Dealer',
  'Restoran',
  'Gudang (Warehouse)',
  'Sekolah',
  'Kampus',
  'Lembaga Kursus / Bimbel',
  'Puskesmas',
  'Apotek',
  'Gym',
  'Bioskop',
  'Salon / Spa / Klinik Kecantikan',
  'Gedung Serbaguna',
];

interface ServiceOption {
  code: string;
  badge: string;
  title: string;
  description: string;
  primaryCtaLabel: 'Atur Jadwal' | 'Ajukan Kontrak';
  primaryCtaHref: string;
}

const serviceOptions: ServiceOption[] = [
  {
    code: '02 / CAKUPAN KECIL',
    badge: 'PARSIAL',
    title: 'General Cleaning Cakupan Lebih Kecil',
    description:
      'Pembersihan terfokus berdasarkan lantai gedung tertentu, ruangan spesifik (ruang rapat, ruang direksi, pantry), maupun perawatan furniture tertentu seperti sofa, karpet, dan partisi.',
    primaryCtaLabel: 'Atur Jadwal',
    primaryCtaHref: '/layanan/atur-jadwal',
  },
  {
    code: '03 / RESIDENSIAL',
    badge: 'RUMAH TINGGAL',
    title: 'General Cleaning untuk Rumah',
    description:
      'Pembersihan menyeluruh untuk hunian pribadi dan town house—mulai dari ruang keluarga, kamar tidur, dapur, kamar mandi, hingga area teras dengan bahan pembersih aman bagi keluarga.',
    primaryCtaLabel: 'Atur Jadwal',
    primaryCtaHref: '/layanan/atur-jadwal-rumah',
  },
  {
    code: '04 / LANSKAP',
    badge: 'BERKALA',
    title: 'Perawatan Taman',
    description:
      'Pemeliharaan taman dan ruang terbuka hijau meliputi pemangkasan rumput dan tajuk, pemupukan berkala, pengendalian hama, serta perawatan tanaman indoor dan atrium gedung.',
    primaryCtaLabel: 'Ajukan Kontrak',
    primaryCtaHref: '/layanan/kontrak-taman',
  },
  {
    code: '05 / ALIH DAYA',
    badge: 'KONTRAK',
    title: 'Kontrak OB',
    description:
      'Penyediaan Office Boy / Office Girl terlatih untuk mendukung kebersihan ruang kerja harian, penyiapan ruang rapat, layanan pantry, serta pengurusan operasional kantor dengan sistem kontrak resmi.',
    primaryCtaLabel: 'Ajukan Kontrak',
    primaryCtaHref: '/layanan/kontrak-ob',
  },
  {
    code: '06 / KEAMANAN',
    badge: 'GADA PRATAMA',
    title: 'Kontrak Satpam',
    description:
      'Penyediaan petugas keamanan (Security) bersertifikat Gada Pratama dan KTA aktif untuk pengamanan aset gedung, kontrol akses tamu dan kendaraan, patroli 24 jam, serta pelaporan insiden harian.',
    primaryCtaLabel: 'Ajukan Kontrak',
    primaryCtaHref: '/layanan/kontrak-satpam',
  },
  {
    code: '07 / TRANSPORTASI',
    badge: 'SIM A / B1',
    title: 'Kontrak Supir',
    description:
      'Penyediaan pengemudi eksekutif dan operasional perusahaan yang berpengalaman, berpenampilan rapi, menguasai rute Jabodetabek, serta memiliki rekam jejak berkendara yang aman dan disiplin.',
    primaryCtaLabel: 'Ajukan Kontrak',
    primaryCtaHref: '/layanan/kontrak-supir',
  },
];

export default function Layanan() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anim-layanan-hero', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.anim-layanan-card', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#daftar-layanan',
            start: 'top 85%',
            once: true,
          },
        });
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="w-full flex-1 bg-light-surface dark:bg-dark-surface">
      {/* 1. HERO LAYANAN */}
      <section className="border-b border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-20">
          <div className="flex flex-col gap-5 max-w-3xl">
            <div className="anim-layanan-hero inline-flex items-center gap-3">
              <span className="w-6 h-px bg-light-primary dark:bg-dark-accent-blue" />
              <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
                KATALOG LAYANAN TJBC
              </span>
            </div>

            <h1 className="anim-layanan-hero font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Tujuh Layanan Terstandar untuk Gedung, Hunian, dan Tenaga Kerja.
            </h1>

            <p className="anim-layanan-hero font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
              Pilih cakupan layanan yang sesuai dengan skala properti dan kebutuhan operasional
              Anda—mulai dari pembersihan gedung menyeluruh hingga kontrak tenaga pendukung resmi.
            </p>
          </div>
        </div>
      </section>

      {/* 2. DAFTAR 7 OPSI LAYANAN */}
      <section
        id="daftar-layanan"
        className="py-section-sm lg:py-section-lg bg-light-surface-secondary/75 dark:bg-dark-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5 sm:gap-6">
          {/* Opsi 01: General Cleaning Cakupan Besar */}
          <article className="anim-layanan-card relative overflow-hidden rounded-[28px] lg:rounded-[36px] bg-light-surface-card/90 dark:bg-deep-navy/85 backdrop-blur-xl backdrop-saturate-150 border border-light-border/90 dark:border-white/[0.14] ring-1 ring-inset ring-white/80 dark:ring-white/[0.08] shadow-[0_14px_40px_rgba(11,79,158,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_18px_48px_rgba(10,25,47,0.28),inset_0_1px_0_rgba(255,255,255,0.16)] p-6 sm:p-8 lg:p-10">
            <div
              className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-light-primary/[0.08] dark:bg-brand-blue/35 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-dark-accent-blue/[0.10] dark:bg-dark-accent-blue/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-light-primary/[0.04] dark:from-white/[0.08] dark:via-transparent dark:to-brand-blue/15"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] sm:text-mono-sm uppercase tracking-[0.14em] text-light-on-surface-muted dark:text-deep-navy-muted">
                  01 / CAKUPAN BESAR
                </span>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-light-primary dark:bg-dark-primary text-white font-mono text-[11px] sm:text-mono-sm font-semibold uppercase tracking-[0.08em] shadow-[0_4px_14px_rgba(11,79,158,0.25)] dark:shadow-[0_4px_14px_rgba(11,79,158,0.4)]">
                  GEDUNG PENUH
                </span>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-light-border/90 dark:border-white/[0.12]">
                <div className="flex flex-col gap-3">
                  <h2 className="font-display text-[26px] leading-[1.15] tracking-[-0.02em] sm:text-headline-lg font-bold text-light-on-surface dark:text-white">
                    General Cleaning (Cakupan Besar)
                  </h2>
                  <p className="font-body text-[14px] leading-[1.65] sm:text-body-md text-light-on-surface-muted dark:text-deep-navy-muted max-w-prose text-pretty">
                    Pembersihan menyeluruh pada satu gedung penuh secara terpadu, mencakup area
                    publik, fasad, ruang kerja, hingga fasilitas penunjang untuk berbagai sektor
                    properti:
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl('General Cleaning (Cakupan Besar)')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center w-full lg:w-auto h-12 px-8 rounded-full bg-light-primary dark:bg-white text-white dark:text-deep-navy font-label text-label-lg font-semibold shadow-[0_6px_18px_rgba(11,79,158,0.22)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-all duration-state-change ease-state-change hover:bg-deep-navy dark:hover:bg-light-surface-secondary dark:hover:text-light-primary active:translate-y-[1px] active:scale-[0.99]"
                >
                  <span>Konsultasikan Layanan</span>
                </a>
              </div>

              {/* Sektor yang Dilayani (Collapsible Dropdown List) */}
              <details className="group rounded-[20px] border border-light-border/90 dark:border-white/[0.12] bg-light-surface-secondary/65 dark:bg-white/[0.06] backdrop-blur-md overflow-hidden">
                <summary className="list-none cursor-pointer px-5 py-3.5 flex items-center justify-between gap-4 select-none [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-[11px] sm:text-mono-sm uppercase tracking-[0.12em] font-semibold text-light-on-surface dark:text-on-deep-navy">
                    SEKTOR YANG DILAYANI
                  </span>
                  <svg
                    className="w-4 h-4 text-light-primary dark:text-dark-accent-blue transition-transform duration-state-change group-open:rotate-180"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6l4 4 4-4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <div className="px-5 pb-5 pt-4 border-t border-light-border/80 dark:border-white/[0.10] flex flex-wrap gap-2">
                  {servedSectors.map((sector) => (
                    <span
                      key={sector}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-light-border/90 dark:border-white/[0.12] bg-white dark:bg-white/[0.08] font-label text-[13px] text-light-on-surface dark:text-on-deep-navy"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </details>
            </div>
          </article>

          {/* Grid 2 columns on desktop, 1 column on mobile for Options 02–07 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {serviceOptions.map((item) => (
              <article
                key={item.code}
                className="anim-layanan-card relative overflow-hidden h-full rounded-[28px] lg:rounded-[32px] bg-light-surface-card/90 dark:bg-deep-navy/85 backdrop-blur-xl backdrop-saturate-150 border border-light-border/90 dark:border-white/[0.14] ring-1 ring-inset ring-white/80 dark:ring-white/[0.08] shadow-[0_14px_40px_rgba(11,79,158,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_18px_48px_rgba(10,25,47,0.24),inset_0_1px_0_rgba(255,255,255,0.16)] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-state-change hover:border-light-primary/40 dark:hover:border-white/[0.24]"
              >
                <div
                  className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-light-primary/[0.08] dark:bg-brand-blue/35 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-20 -left-14 w-52 h-52 rounded-full bg-dark-accent-blue/[0.10] dark:bg-dark-accent-blue/20 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-light-primary/[0.04] dark:from-white/[0.08] dark:via-transparent dark:to-brand-blue/15"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] sm:text-mono-sm uppercase tracking-[0.14em] text-light-on-surface-muted dark:text-deep-navy-muted">
                      {item.code}
                    </span>
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-light-primary dark:bg-dark-primary text-white font-mono text-[11px] sm:text-mono-sm font-semibold uppercase tracking-[0.08em] shadow-[0_4px_14px_rgba(11,79,158,0.25)] dark:shadow-[0_4px_14px_rgba(11,79,158,0.4)]">
                      {item.badge}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-[22px] leading-[1.2] tracking-[-0.02em] sm:text-headline-md font-bold text-light-on-surface dark:text-white">
                    {item.title}
                  </h2>
                  <p className="font-body text-[14px] leading-[1.65] sm:text-body-md text-light-on-surface-muted dark:text-deep-navy-muted text-pretty">
                    {item.description}
                  </p>
                </div>

                <footer className="relative z-10 pt-5 border-t border-light-border/90 dark:border-white/[0.12] grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={buildWhatsAppUrl(item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-light-surface-secondary/80 dark:bg-white/[0.08] border border-light-border dark:border-white/[0.14] backdrop-blur-md text-light-on-surface dark:text-on-deep-navy font-label text-label-lg font-semibold transition-all duration-state-change hover:border-light-primary hover:text-light-primary hover:bg-light-primary/[0.05] dark:hover:bg-white/[0.15] dark:hover:border-white/[0.24] dark:hover:text-white active:translate-y-[1px] active:scale-[0.99]"
                  >
                    <span>Konsultasikan Layanan</span>
                  </a>
                  <Link
                    href={item.primaryCtaHref}
                    className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-light-primary dark:bg-white text-white dark:text-deep-navy font-label text-label-lg font-semibold shadow-[0_6px_18px_rgba(11,79,158,0.22)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-all duration-state-change ease-state-change hover:bg-deep-navy dark:hover:bg-light-surface-secondary dark:hover:text-light-primary active:translate-y-[1px] active:scale-[0.99]"
                  >
                    <span>{item.primaryCtaLabel}</span>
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
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP BUTTON */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Konsultasi via WhatsApp TJBC"
          title="WhatsApp TJBC"
          className="inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-all duration-state-change hover:bg-[#1EBE5D] hover:scale-105 active:scale-95"
        >
          <WhatsAppIcon className="w-6 h-6" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
