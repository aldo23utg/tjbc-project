'use client';

import Link from 'next/link';
import { DEFAULT_LAYANAN_CONTENT, normalizeWhatsAppDigits } from '@/lib/cms/defaults';
import type { SubmittedPlanningResult } from '@/lib/layanan/planning-pdf';

interface PlanningSummaryViewProps {
  result: SubmittedPlanningResult;
  onReset?: () => void;
}

export default function PlanningSummaryView({
  result,
  onReset,
}: PlanningSummaryViewProps) {
  const waDigits = normalizeWhatsAppDigits(DEFAULT_LAYANAN_CONTENT.whatsappNumber);
  const customConsultText = `Halo TJBC, saya ${result.customer.name} ingin berkonsultasi lebih lanjut terkait pengajuan perencanaan *${result.serviceTitle}* dengan kode referensi *${result.referenceCode}* yang sudah dikirimkan melalui email.`;
  const waConsultUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    customConsultText
  )}`;

  return (
    <div className="py-4 flex flex-col gap-6">
      {/* Status Banner */}
      <div className="flex flex-col gap-2.5 pb-5 border-b border-light-border dark:border-dark-border">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex w-fit px-2.5 py-1 rounded-sm bg-success text-on-success font-mono text-mono-sm uppercase">
            PERENCANAAN TERKIRIM KE EMAIL
          </span>
          <span className="font-mono text-mono-sm text-light-primary dark:text-dark-accent-blue">
            {result.referenceCode} • {result.submittedAt}
          </span>
        </div>

        <h2 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
          Rincian Detail Perencanaan: {result.serviceTitle}
        </h2>
        <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {result.summaryText} Dokumen PDF perencanaan lengkap telah terkirim otomatis ke email operasional TJBC.
        </p>
      </div>

      {/* Tabel Rincian Pemesan & Spesifikasi */}
      <div className="rounded-sm border border-light-border dark:border-dark-border divide-y divide-light-border dark:divide-dark-border overflow-hidden">
        <div className="px-4 py-2.5 bg-light-surface-secondary dark:bg-dark-surface-secondary font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
          Identitas Pemesan &amp; Spesifikasi Layanan
        </div>

        {[
          { label: 'Nama / Instansi', value: result.customer.name },
          { label: 'Nomor WhatsApp', value: result.customer.phone },
          { label: 'Email Pemesan', value: result.customer.email },
          ...(result.customer.address
            ? [{ label: 'Lokasi Properti', value: result.customer.address }]
            : []),
          ...result.details,
        ].map((row, idx) => (
          <div
            key={`${row.label}-${idx}`}
            className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 bg-light-surface dark:bg-dark-surface"
          >
            <span className="sm:col-span-5 font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {row.label}
            </span>
            <span className="sm:col-span-7 font-body text-body-md text-light-on-surface dark:text-dark-on-surface whitespace-pre-line">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Daftar Ruangan & Pratinjau Foto yang Masuk ke PDF */}
      {result.rooms.length > 0 && (
        <div className="flex flex-col gap-3">
          <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
            DETAIL RUANGAN / AREA DALAM FILE PDF ({result.rooms.length} ITEM)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {result.rooms.map((room, idx) => (
              <div
                key={`${room.title}-${idx}`}
                className="p-3.5 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface flex flex-col gap-2.5"
              >
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {String(idx + 1).padStart(2, '0')}. {room.title}
                </span>
                {room.description && (
                  <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {room.description}
                  </p>
                )}
                {room.dataUrl && (
                  <div className="overflow-hidden rounded-sm border border-light-border dark:border-dark-border aspect-[16/10] bg-light-surface-secondary dark:bg-dark-surface-secondary">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={room.dataUrl}
                      alt={room.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Aksi Unduh PDF, Konsultasi WA Custom, & Navigasi */}
      <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap items-center gap-3">
        <a
          href={result.pdfBlobUrl}
          download={result.pdfFileName}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-deep-navy dark:bg-dark-primary text-on-deep-navy dark:text-dark-on-primary font-label text-label-lg hover:bg-brand-blue dark:hover:bg-dark-accent-blue transition-colors duration-state-change"
        >
          <span>Unduh File PDF Perencanaan</span>
        </a>

        <a
          href={waConsultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
        >
          <span>Konsultasi via WhatsApp</span>
        </a>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-sm font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-primary dark:hover:text-dark-accent-blue cursor-pointer"
          >
            Buat Pengajuan Baru
          </button>
        )}

        <Link
          href="/layanan"
          className="ml-auto inline-flex items-center gap-2 font-label text-label-lg text-light-primary dark:text-dark-accent-blue hover:underline"
        >
          <span>Kembali ke Menu Layanan</span>
        </Link>
      </div>
    </div>
  );
}
