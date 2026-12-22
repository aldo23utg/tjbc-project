'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import StatCard from '@/components/admin/dashboard/StatCard';
import RecentActivity from '@/components/admin/dashboard/RecentActivity';
import type { ActivityItem } from '@/lib/admin/types';

const RECENT_ACTIVITIES: ActivityItem[] = [
  {
    id: 'ACT-01',
    code: 'SRV-2026-001',
    title: 'Pengajuan Kontrak Satpam — PT Graha Sentosa',
    category: 'Layanan',
    timestamp: 'Hari ini, 09:40 WIB',
    status: 'Menunggu',
    href: '/admin/layanan',
  },
  {
    id: 'ACT-02',
    code: 'APL-2026-001',
    title: 'Lamaran Baru: Petugas Kebersihan Profesional (OPS-01) — Budi Santoso',
    category: 'Karir',
    timestamp: 'Hari ini, 08:15 WIB',
    status: 'Diproses',
    href: '/admin/karir',
  },
  {
    id: 'ACT-03',
    code: 'SRV-2026-002',
    title: 'Jadwal General Cleaning Gedung — Menara Harmoni',
    category: 'Layanan',
    timestamp: 'Kemarin, 16:20 WIB',
    status: 'Diproses',
    href: '/admin/layanan',
  },
  {
    id: 'ACT-04',
    code: 'SRV-2026-003',
    title: 'Kontrak Office Boy / Girl — Klinik Medika Nusantara',
    category: 'Layanan',
    timestamp: 'Kemarin, 11:05 WIB',
    status: 'Selesai',
    href: '/admin/layanan',
  },
];

const QUICK_MODULES = [
  {
    code: 'MODUL 01',
    title: 'Permintaan & Kontrak Layanan',
    description: 'Tinjau jadwal General Cleaning, Perawatan Taman, OB, Satpam, dan Supir.',
    href: '/admin/layanan',
  },
  {
    code: 'MODUL 02',
    title: 'Rekrutmen & Data Pelamar',
    description: 'Kelola berkas lamaran untuk posisi OPS-01, SEC-02, dan DRV-03.',
    href: '/admin/karir',
  },
  {
    code: 'MODUL 03',
    title: 'Pengaturan Akun Admin',
    description: 'Lihat informasi profil dan konfigurasi operasional panel internal.',
    href: '/admin/pengaturan',
  },
];

export default function AdminDashboardPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.anim-admin-dash', {
          y: 14,
          opacity: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="space-y-6 lg:space-y-8">
      {/* 1. Header Ringkasan */}
      <section className="anim-admin-dash p-6 sm:p-7 rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-px bg-light-primary dark:bg-dark-accent-blue" />
            <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
              PANEL OPERASIONAL TJBC
            </span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Selamat Datang di Dashboard Admin
          </h2>

          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
            Pantau ringkasan permintaan jadwal layanan, kontrak alih daya, serta lamaran kerja yang
            masuk dari halaman publik PT Tunas Jaya Bersinar Cemerlang.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/admin/layanan"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-deep-navy dark:hover:bg-dark-accent-blue transition-colors duration-state-change"
          >
            <span>Kelola Layanan</span>
          </Link>
          <Link
            href="/admin/karir"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-accent-blue transition-colors duration-state-change"
          >
            <span>Lihat Pelamar</span>
          </Link>
        </div>
      </section>

      {/* 2. Kartu Metrik Utama */}
      <div className="anim-admin-dash grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          code="01 / PENGAJUAN"
          label="Permintaan Layanan"
          value={12}
          helper="3 menunggu konfirmasi admin"
          href="/admin/layanan"
        />
        <StatCard
          code="02 / KONTRAK"
          label="Kontrak Aktif"
          value={28}
          helper="Gedung, taman & tenaga kerja"
          href="/admin/layanan"
        />
        <StatCard
          code="03 / REKRUTMEN"
          label="Pelamar Baru"
          value={19}
          helper="5 berkas belum ditinjau"
          href="/admin/karir"
        />
        <StatCard
          code="04 / KARIR"
          label="Lowongan Terbuka"
          value={3}
          helper="OPS-01, SEC-02 & DRV-03 aktif"
          href="/admin/karir"
        />
      </div>

      {/* 3. Aktivitas Terbaru & Pintasan Modul */}
      <div className="anim-admin-dash grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <RecentActivity items={RECENT_ACTIVITIES} />
        </div>

        <aside className="lg:col-span-4 rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-light-border dark:border-dark-border">
            <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
              Pintasan Modul
            </h3>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Akses cepat ke menu utama admin
            </p>
          </div>

          <ul className="divide-y divide-light-border dark:divide-dark-border">
            {QUICK_MODULES.map((mod) => (
              <li key={mod.code}>
                <Link
                  href={mod.href}
                  className="px-5 sm:px-6 py-4 flex items-start justify-between gap-3 hover:bg-light-surface-secondary/60 dark:hover:bg-dark-surface-secondary/60 transition-colors duration-state-change group"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
                      {mod.code}
                    </span>
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-accent-blue transition-colors duration-state-change">
                      {mod.title}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {mod.description}
                    </p>
                  </div>

                  <svg
                    className="w-4 h-4 mt-1 shrink-0 text-light-on-surface-muted dark:text-dark-on-surface-muted group-hover:text-light-primary dark:group-hover:text-dark-accent-blue transition-colors duration-state-change"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="square" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>

          <div className="px-5 sm:px-6 py-4 border-t border-light-border dark:border-dark-border bg-light-surface-secondary dark:bg-dark-surface-secondary flex items-center justify-between gap-2">
            <span className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              JAM OPERASIONAL
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
              08:00 — 17:00 WIB
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
