import type { Metadata } from 'next';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export const metadata: Metadata = {
  title: 'Login Admin — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
  description: 'Masuk ke panel administrasi internal PT Tunas Jaya Bersinar Cemerlang.',
};

export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <div className="p-4 sm:p-6 flex justify-end">
        <ThemeToggle variant="desktop" />
      </div>
      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        {children}
      </main>
    </div>
  );
}
