import type { RequestStatus } from '@/lib/admin/types';

const STATUS_STYLES: Record<RequestStatus, string> = {
  Menunggu:
    'border-light-border dark:border-dark-border bg-light-surface-secondary dark:bg-dark-surface-secondary text-light-on-surface-muted dark:text-dark-on-surface-muted',
  Diproses:
    'border-light-primary/30 dark:border-dark-primary/40 bg-primary-container text-on-primary-container',
  Selesai:
    'border-success/30 bg-success text-on-success',
  Ditolak:
    'border-deep-navy-border bg-deep-navy text-on-deep-navy',
};

interface StatusBadgeProps {
  status: RequestStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-sm border font-mono text-mono-sm uppercase whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
