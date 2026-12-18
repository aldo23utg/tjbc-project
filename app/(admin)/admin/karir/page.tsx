'use client';

import DataTable, { type DataTableColumn } from '@/components/admin/tables/DataTable';
import StatusBadge from '@/components/admin/tables/StatusBadge';
import type { JobApplicantItem } from '@/lib/admin/types';

const SAMPLE_APPLICANTS: JobApplicantItem[] = [
  {
    id: 'APL-2026-001',
    applicantName: 'Budi Santoso',
    position: 'Petugas Kebersihan Profesional (OPS-01)',
    submittedAt: '24 Nov 2026',
    phone: '0812-3456-7890',
    status: 'Diproses',
  },
  {
    id: 'APL-2026-002',
    applicantName: 'Rina Kusuma',
    position: 'Petugas Kebersihan Profesional (OPS-01)',
    submittedAt: '23 Nov 2026',
    phone: '0813-9876-5432',
    status: 'Menunggu',
  },
  {
    id: 'APL-2026-003',
    applicantName: 'Hendra Wijaya',
    position: 'Petugas Keamanan / Security (SEC-02)',
    submittedAt: '20 Nov 2026',
    phone: '0856-1122-3344',
    status: 'Selesai',
  },
];

const columns: DataTableColumn<JobApplicantItem>[] = [
  {
    key: 'id',
    header: 'Kode',
    render: (row) => (
      <span className="font-mono text-mono-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
        {row.id}
      </span>
    ),
  },
  {
    key: 'name',
    header: 'Nama Pelamar',
    render: (row) => <span className="font-medium">{row.applicantName}</span>,
  },
  {
    key: 'position',
    header: 'Posisi Dilamar',
    render: (row) => row.position,
  },
  {
    key: 'phone',
    header: 'Kontak',
    render: (row) => <span className="font-mono text-mono-sm">{row.phone}</span>,
  },
  {
    key: 'submittedAt',
    header: 'Tanggal Masuk',
    render: (row) => row.submittedAt,
  },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export default function AdminKarirPage() {
  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono text-mono-sm uppercase text-light-primary dark:text-dark-accent-blue">
          Modul Karir
        </span>
        <h2 className="mt-1 font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
          Daftar Pelamar & Rekrutmen
        </h2>
        <p className="mt-1 text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
          Tinjau data pelamar dan CV yang masuk dari halaman karir publik.
        </p>
      </div>

      <DataTable
        title="Data Pelamar"
        rows={SAMPLE_APPLICANTS}
        columns={columns}
        getRowKey={(row) => row.id}
        searchPlaceholder="Cari nama pelamar atau posisi..."
        filterRow={(row, query) =>
          row.applicantName.toLowerCase().includes(query) ||
          row.position.toLowerCase().includes(query) ||
          row.id.toLowerCase().includes(query)
        }
      />
    </div>
  );
}
