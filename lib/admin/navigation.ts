import type { AdminNavItem } from '@/lib/admin/types';

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    label: 'Dashboard',
    href: '/admin',
    icon: 'dashboard',
    description: 'Ringkasan operasional dan aktivitas terbaru',
  },
  {
    label: 'Layanan',
    href: '/admin/layanan',
    icon: 'layanan',
    description: 'Kelola pengajuan jadwal dan kontrak layanan',
  },
  {
    label: 'Karir',
    href: '/admin/karir',
    icon: 'karir',
    description: 'Kelola lowongan dan data pelamar kerja',
  },
  {
    label: 'Pengaturan',
    href: '/admin/pengaturan',
    icon: 'pengaturan',
    description: 'Konfigurasi akun dan sistem admin',
  },
];
