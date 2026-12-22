'use client';

import type { CustomerIdentity } from '@/lib/layanan/planning-pdf';

interface CustomerIdentityFieldsProps {
  value: CustomerIdentity;
  onChange: (next: CustomerIdentity) => void;
  hideAddress?: boolean;
}

const inputClass =
  'w-full px-3.5 py-2.5 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-light-primary dark:focus:border-dark-primary';

export default function CustomerIdentityFields({
  value,
  onChange,
  hideAddress = false,
}: CustomerIdentityFieldsProps) {
  return (
    <div className="p-4 sm:p-5 rounded-sm border border-light-border dark:border-dark-border bg-light-surface-secondary/45 dark:bg-dark-surface-secondary/40 flex flex-col gap-4">
      <div className="flex flex-col gap-0.5 pb-2.5 border-b border-light-border dark:border-dark-border">
        <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
          DATA PEMESAN
        </span>
        <span className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
          Informasi kontak untuk pengiriman konfirmasi &amp; dokumen perencanaan layanan.
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
            Nama Pemesan / Perusahaan
          </label>
          <input
            type="text"
            required
            value={value.name}
            onChange={(e) => onChange({ ...value, name: e.target.value })}
            placeholder="Contoh: PT Graha Sentosa / Bpk. Hendra"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
            Nomor WhatsApp Aktif
          </label>
          <input
            type="tel"
            required
            value={value.phone}
            onChange={(e) => onChange({ ...value, phone: e.target.value })}
            placeholder="Contoh: 081234567890"
            className={inputClass}
          />
        </div>

        <div className={`flex flex-col gap-1.5 ${hideAddress ? 'sm:col-span-2' : ''}`}>
          <label className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
            Alamat Email
          </label>
          <input
            type="email"
            required
            value={value.email}
            onChange={(e) => onChange({ ...value, email: e.target.value })}
            placeholder="nama@perusahaan.co.id"
            className={inputClass}
          />
        </div>

        {!hideAddress && (
          <div className="flex flex-col gap-1.5">
            <label className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Lokasi / Alamat Properti
            </label>
            <input
              type="text"
              required
              value={value.address}
              onChange={(e) => onChange({ ...value, address: e.target.value })}
              placeholder="Contoh: Gedung Menara Mandiri Lt. 8, Jakarta Selatan"
              className={inputClass}
            />
          </div>
        )}
      </div>
    </div>
  );
}
