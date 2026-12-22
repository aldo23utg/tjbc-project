'use client';

export interface SaveFeedback {
  type: 'success' | 'error';
  message: string;
}

interface CmsStatusBannerProps {
  supabaseConfigured: boolean;
  feedback: SaveFeedback | null;
  onDismissFeedback?: () => void;
}

export default function CmsStatusBanner({
  supabaseConfigured,
  feedback,
  onDismissFeedback,
}: CmsStatusBannerProps) {
  return (
    <>
      {!supabaseConfigured && (
        <div
          role="status"
          className="rounded-[20px] border border-amber-200 dark:border-amber-500/30 bg-amber-50/90 dark:bg-amber-950/30 px-5 py-3.5 text-[13px] text-amber-900 dark:text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <span>
            <strong>Mode Pratinjau Default:</strong> Tambahkan{' '}
            <code className="font-mono text-[12px]">NEXT_PUBLIC_SUPABASE_URL</code> &amp;{' '}
            <code className="font-mono text-[12px]">SUPABASE_SERVICE_ROLE_KEY</code> di{' '}
            <code className="font-mono text-[12px]">.env</code> serta jalankan{' '}
            <code className="font-mono text-[12px]">supabase/schema.sql</code> agar perubahan
            tersimpan permanen.
          </span>
        </div>
      )}

      {feedback && (
        <div
          role="alert"
          className={`rounded-[20px] border px-5 py-3.5 text-[13px] flex items-center justify-between gap-3 ${
            feedback.type === 'success'
              ? 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/90 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
              : 'border-red-200 dark:border-red-500/30 bg-red-50/90 dark:bg-red-950/30 text-red-900 dark:text-red-200'
          }`}
        >
          <span className="font-body">{feedback.message}</span>
          {onDismissFeedback && (
            <button
              type="button"
              onClick={onDismissFeedback}
              className="font-mono text-[11px] uppercase opacity-75 hover:opacity-100 cursor-pointer shrink-0"
            >
              Tutup
            </button>
          )}
        </div>
      )}
    </>
  );
}
