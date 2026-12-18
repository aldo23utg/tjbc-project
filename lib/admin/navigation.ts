import type { AdminNavItem } from '@/lib/admin/types';

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    label: 'Dashboard',
    href: '/admin',
    icon: 'dashboard',
    description: 'Ringkasan operasional dan aktivitas terbaru',
    section: 'menu',
  },
  {
    label: 'Layanan & Kontrak',
    href: '/admin/layanan',
    icon: 'layanan',
    description: 'Kelola pengajuan jadwal dan kontrak layanan',
    section: 'menu',
  },
  {
    label: 'Karir & Pelamar',
    href: '/admin/karir',
    icon: 'karir',
    description: 'Kelola lowongan dan data pelamar kerja',
    section: 'menu',
  },
  {
    label: 'Manajemen Konten',
    href: '/admin/konten',
    icon: 'konten',
    description: 'Kelola konten halaman publik website TJBC',
    section: 'menu',
    children: [
      {
        label: 'Landing Page',
        href: '/admin/konten',
        description: 'Kelola konten halaman utama landing page',
      },
      {
        label: 'Layanan',
        href: '/admin/konten/layanan',
        description: 'Kelola konten halaman layanan publik',
      },
      {
        label: 'Karir',
        href: '/admin/konten/karir',
        description: 'Kelola konten halaman karir dan lowongan publik',
      },
    ],
  },
  {
    label: 'Pengaturan',
    href: '/admin/pengaturan',
    icon: 'pengaturan',
    description: 'Konfigurasi akun dan sistem admin',
    section: 'sistem',
  },
];
