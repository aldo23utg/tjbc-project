import Link from 'next/link';
import StatusBadge from '@/components/admin/tables/StatusBadge';
import type { ActivityItem } from '@/lib/admin/types';

interface RecentActivityProps {
  items: ActivityItem[];
}

export default function RecentActivity({ items }: RecentActivityProps) {
  return (
    <section className="rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card overflow-hidden">
      <div className="px-5 sm:px-6 py-4 border-b border-light-border dark:border-dark-border flex items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
            Aktivitas Terbaru
          </h3>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Pengajuan layanan dan lamaran kerja terakhir yang masuk
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-sm border border-light-border dark:border-dark-border bg-light-surface-secondary dark:bg-dark-surface-secondary font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
          {String(items.length).padStart(2, '0')} ENTRI
        </span>
      </div>

      <ul className="divide-y divide-light-border dark:divide-dark-border">
        {items.map((item) => {
          const rowBody = (
            <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="min-w-0 flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
                    {item.code}
                  </span>
                  <span aria-hidden="true" className="text-light-border dark:text-dark-border">
                    /
                  </span>
                  <span className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {item.category}
                  </span>
                </div>

                <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {item.title}
                </p>

                <span className="font-mono text-mono-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {item.timestamp}
                </span>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                <StatusBadge status={item.status} />
              </div>
            </div>
          );

          return (
            <li key={item.id}>
              {item.href ? (
                <Link
                  href={item.href}
                  className="block hover:bg-light-surface-secondary/60 dark:hover:bg-dark-surface-secondary/60 transition-colors duration-state-change"
                >
                  {rowBody}
                </Link>
              ) : (
                rowBody
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
