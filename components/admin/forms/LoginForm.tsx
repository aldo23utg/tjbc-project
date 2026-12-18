'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error || 'Email atau kata sandi tidak valid.');
        return;
      }

      const nextPath = searchParams.get('next');
      const target =
        nextPath && nextPath.startsWith('/admin') && nextPath !== '/admin/login'
          ? nextPath
          : '/admin';

      router.push(target);
      router.refresh();
    } catch {
      setError('Gagal terhubung ke server. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card p-6 sm:p-8">
      <div className="mb-6">
        <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
          Portal Internal TJBC
        </span>
        <h1 className="mt-1 font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Masuk Panel Admin
        </h1>
        <p className="mt-1 text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
          Gunakan akun administrator untuk mengelola layanan dan lamaran kerja.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="block mb-1.5 text-label-lg text-light-on-surface dark:text-dark-on-surface"
          >
            Email Admin
          </label>
          <input
            id="admin-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@tjbc.co.id"
            className="w-full px-3.5 py-2.5 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block mb-1.5 text-label-lg text-light-on-surface dark:text-dark-on-surface"
          >
            Kata Sandi
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3.5 py-2.5 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="px-3.5 py-2.5 rounded-sm border border-deep-navy-border bg-deep-navy text-on-deep-navy text-body-md"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 px-4 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg hover:bg-primary-hover transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
        >
          {isSubmitting ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-light-border dark:border-dark-border flex items-center justify-between text-body-md">
        <Link
          href="/"
          className="text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-primary dark:hover:text-dark-accent-blue transition-colors duration-state-change"
        >
          ← Kembali ke Beranda
        </Link>
        <span className="font-mono text-mono-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
          TJBC v1.0
        </span>
      </div>
    </div>
  );
}
