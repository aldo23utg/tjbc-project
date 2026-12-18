import type { Metadata } from 'next';
import AdminShell from '@/components/admin/layout/AdminShell';
import { getAdminUserOrDefault } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Panel Admin — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
  description: 'Dashboard operasional internal untuk pengelolaan layanan dan rekrutmen TJBC.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAdminUserOrDefault();

  return <AdminShell user={user}>{children}</AdminShell>;
}
