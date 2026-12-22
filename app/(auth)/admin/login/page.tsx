import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import LoginForm from '@/components/admin/forms/LoginForm';
import { getAdminSession } from '@/lib/auth';

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect('/admin/konten');
  }

  return (
    <Suspense
      fallback={
        <div className="w-full max-w-sm rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card p-8 text-center font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
          Memuat form login...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
