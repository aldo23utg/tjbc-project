'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { WhatsAppIcon } from '@/components/ui/icons';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface JobOpening {
  code: string;
  status: string;
  title: string;
  location: string;
  description: string;
  applyRole: string;
}

const employeeGuarantees = [
  'BPJS Kesehatan & Ketenagakerjaan Penuh',
  'Pelatihan Teknis & Sertifikasi Resmi',
  'Jenjang Karier Supervisor Lapangan',
];

const jobOpenings: JobOpening[] = [
  {
    code: 'KODE / OPS-01',
    status: 'FULL-TIME',
    title: 'Petugas Kebersihan Profesional',
    location: 'JAKARTA SELATAN & PUSAT',
    description:
      'Menjaga standar kebersihan, higienitas, dan estetika area perkantoran komersial mitra TJBC sesuai jadwal inspeksi harian. Diutamakan memiliki pengalaman minimal 1 tahun di gedung perkantoran.',
    applyRole: 'Petugas Kebersihan Profesional (OPS-01)',
  },
  {
    code: 'KODE / SEC-02',
    status: 'FULL-TIME',
    title: 'Petugas Keamanan (Security)',
    location: 'JABODETABEK',
    description:
      'Melaksanakan pengamanan aset gedung, pemeriksaan akses tamu dan kendaraan, serta patroli berkala. Wajib memiliki sertifikat Gada Pratama aktif dan KTA yang masih berlaku.',
    applyRole: 'Petugas Keamanan / Security (SEC-02)',
  },
  {
    code: 'KODE / DRV-03',
    status: 'FULL-TIME',
    title: 'Pengemudi Eksekutif',
    location: 'JAKARTA SELATAN',
    description:
      'Mendukung mobilitas jajaran direksi perusahaan mitra dengan ketepatan waktu dan etika berkendara tinggi. Wajib memiliki SIM A aktif, menguasai rute Jabodetabek, dan berpenampilan rapi.',
    applyRole: 'Pengemudi Eksekutif (DRV-03)',
  },
];

export default function Karir() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anim-karir-hero', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.anim-karir-jobs', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#lowongan',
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
      {/* 1. HERO KARIR */}
      <section className="border-b border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="anim-karir-hero inline-flex items-center gap-3">
                <span className="w-6 h-px bg-light-primary dark:bg-dark-accent-blue" />
                <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
                  KARIR &amp; REKRUTMEN TJBC
                </span>
              </div>

              <h1 className="anim-karir-hero font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                Bertumbuh Bersama Standar Kerja Profesional.
              </h1>

              <p className="anim-karir-hero font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
                PT Tunas Jaya Bersinar Cemerlang membuka peluang karier bagi individu berintegritas
                yang mengutamakan ketelitian, kedisiplinan, dan pelayanan prima di lingkungan kerja
                korporat.
              </p>

              <div className="anim-karir-hero pt-2">
                <a
                  href="#lowongan"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-deep-navy dark:hover:bg-dark-accent-blue"
                >
                  <span>Lihat Lowongan</span>
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 3v10M4 9l4 4 4-4"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <div className="anim-karir-hero lg:col-span-4 lg:border-l lg:border-light-border lg:dark:border-dark-border lg:pl-8 flex flex-col gap-4">
              <span className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                JAMINAN KARYAWAN
              </span>
              <ul className="flex flex-col gap-3 font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {employeeGuarantees.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-light-primary dark:bg-dark-accent-blue shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LOWONGAN TERBUKA (#lowongan) — 3 Glassmorphism Job Cards */}
      <section
        id="lowongan"
        className="py-section-sm lg:py-section-lg bg-light-surface-secondary/75 dark:bg-dark-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-light-border dark:border-dark-border mb-10 anim-karir-jobs">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
                POSISI TERSEDIA
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Lowongan Terbuka
              </h2>
            </div>
            <span className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {String(jobOpenings.length).padStart(2, '0')} POSISI AKTIF
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {jobOpenings.map((job) => (
              <article
                key={job.code}
                className="anim-karir-jobs relative overflow-hidden h-full rounded-[28px] lg:rounded-[32px] bg-light-surface-card/90 dark:bg-deep-navy/85 backdrop-blur-xl backdrop-saturate-150 border border-light-border/90 dark:border-white/[0.14] ring-1 ring-inset ring-white/80 dark:ring-white/[0.08] shadow-[0_14px_40px_rgba(11,79,158,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[0_18px_48px_rgba(10,25,47,0.24),inset_0_1px_0_rgba(255,255,255,0.16)] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-state-change hover:border-light-primary/40 dark:hover:border-white/[0.24]"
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

                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] sm:text-mono-sm uppercase tracking-[0.14em] text-light-on-surface-muted dark:text-deep-navy-muted">
                      {job.code}
                    </span>
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-light-primary dark:bg-dark-primary text-white font-mono text-[11px] sm:text-mono-sm font-semibold uppercase tracking-[0.08em] shadow-[0_4px_14px_rgba(11,79,158,0.25)] dark:shadow-[0_4px_14px_rgba(11,79,158,0.4)]">
                      {job.status}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-[22px] leading-[1.2] tracking-[-0.02em] sm:text-headline-md font-bold text-light-on-surface dark:text-white">
                      {job.title}
                    </h3>
                    <span className="font-mono text-[11px] sm:text-mono-sm uppercase tracking-[0.08em] text-light-primary dark:text-dark-accent-blue">
                      {job.location}
                    </span>
                  </div>

                  <p className="font-body text-[14px] leading-[1.65] sm:text-body-md text-light-on-surface-muted dark:text-deep-navy-muted text-pretty">
                    {job.description}
                  </p>
                </div>

                <footer className="relative z-10 pt-5 border-t border-light-border/90 dark:border-white/[0.12]">
                  <Link
                    href={`/karir/lamar?posisi=${encodeURIComponent(job.applyRole)}`}
                    className="inline-flex items-center justify-center gap-2 w-full h-12 px-6 rounded-full bg-light-primary dark:bg-white text-white dark:text-deep-navy font-label text-label-lg font-semibold shadow-[0_6px_18px_rgba(11,79,158,0.22)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-all duration-state-change ease-state-change hover:bg-deep-navy dark:hover:bg-light-surface-secondary dark:hover:text-light-primary active:translate-y-[1px] active:scale-[0.99]"
                  >
                    <span>Lamar Posisi Ini</span>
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
          href="https://wa.me/6281294007820"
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
