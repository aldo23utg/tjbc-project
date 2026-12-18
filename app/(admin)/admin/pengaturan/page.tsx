import { getAdminUserOrDefault } from '@/lib/auth';

export default async function AdminPengaturanPage() {
  const session = await getAdminUserOrDefault();

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
          Konfigurasi
        </span>
        <h2 className="mt-1 font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Pengaturan Akun & Sistem
        </h2>
        <p className="mt-1 text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
          Informasi akun administrator yang sedang aktif di sesi ini.
        </p>
      </div>

      <section className="rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card p-6 space-y-4">
        <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
          Profil Administrator
        </h3>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface">
            <dt className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Nama
            </dt>
            <dd className="mt-1 text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {session.name}
            </dd>
          </div>

          <div className="p-4 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface">
            <dt className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Email
            </dt>
            <dd className="mt-1 text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {session.email}
            </dd>
          </div>

          <div className="p-4 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface">
            <dt className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Peran
            </dt>
            <dd className="mt-1 text-label-lg text-light-on-surface dark:text-dark-on-surface">
              {session.role}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
