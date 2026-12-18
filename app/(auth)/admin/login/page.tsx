import { Suspense } from 'react';
import LoginForm from '@/components/admin/forms/LoginForm';

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card p-8 text-center font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
          Memuat form login...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
