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
    children: [
      {
        label: 'General Cleaning',
        href: '/admin/layanan/general-cleaning',
        description: 'Kelola pengajuan dan jadwal layanan General Cleaning',
      },
      {
        label: 'General Cleaning Parsial',
        href: '/admin/layanan/general-cleaning-parsial',
        description: 'Kelola pengajuan dan jadwal layanan General Cleaning Parsial',
      },
      {
        label: 'Layanan Rumah',
        href: '/admin/layanan/layanan-rumah',
        description: 'Kelola pengajuan dan jadwal Layanan Rumah',
      },
      {
        label: 'Taman',
        href: '/admin/layanan/taman',
        description: 'Kelola kontrak dan pemeliharaan layanan Taman',
      },
      {
        label: 'Kontrak OB',
        href: '/admin/layanan/kontrak-ob',
        description: 'Kelola pengajuan dan kontrak Office Boy / Girl',
      },
      {
        label: 'Kontrak Satpam',
        href: '/admin/layanan/kontrak-satpam',
        description: 'Kelola pengajuan dan kontrak tenaga Satpam',
      },
      {
        label: 'Kontrak Supir',
        href: '/admin/layanan/kontrak-supir',
        description: 'Kelola pengajuan dan kontrak Supir Perusahaan',
      },
    ],
  },
  {
    label: 'Karir & Pelamar',
    href: '/admin/karir',
    icon: 'karir',
    description: 'Kelola lowongan dan data pelamar kerja',
    section: 'menu',
    children: [
      {
        label: 'Karyawan Aktif',
        href: '/admin/karir/karyawan-aktif',
        description: 'Kelola data karyawan aktif PT Tunas Jaya Bersinar Cemerlang',
      },
      {
        label: 'Lamaran Aktif',
        href: '/admin/karir/lamaran-aktif',
        description: 'Kelola berkas pelamar dan proses rekrutmen yang sedang berjalan',
      },
    ],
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
