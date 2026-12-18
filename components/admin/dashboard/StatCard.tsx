import Link from 'next/link';

interface StatCardProps {
  code: string;
  label: string;
  value: string | number;
  helper?: string;
  href?: string;
}

export default function StatCard({ code, label, value, helper, href }: StatCardProps) {
  const content = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
          {code}
        </span>
        {href && (
          <svg
            className="w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted group-hover:text-light-primary dark:group-hover:text-dark-accent-blue transition-colors duration-state-change"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M4 12L12 4M12 4H6M12 4v6" strokeLinecap="square" />
          </svg>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-mono text-mono-lg-mobile sm:text-mono-lg text-light-on-surface dark:text-dark-on-surface">
          {typeof value === 'number' ? String(value).padStart(2, '0') : value}
        </span>
        <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
          {label}
        </span>
      </div>

      {helper && (
        <p className="pt-3 border-t border-light-border dark:border-dark-border font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {helper}
        </p>
      )}
    </>
  );

  const baseClassName =
    'p-5 sm:p-6 rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card flex flex-col justify-between gap-4';

  if (href) {
    return (
      <Link
        href={href}
        className={`${baseClassName} group hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change`}
      >
        {content}
      </Link>
    );
  }

  return <div className={baseClassName}>{content}</div>;
}
