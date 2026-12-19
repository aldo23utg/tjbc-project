'use client';

import DataTable, { type DataTableColumn } from '@/components/admin/tables/DataTable';
import StatusBadge from '@/components/admin/tables/StatusBadge';
import type { ServiceRequestItem } from '@/lib/admin/types';

const SAMPLE_SERVICE_REQUESTS: ServiceRequestItem[] = [
  {
    id: 'SRV-2026-001',
    clientName: 'PT Graha Sentosa',
    serviceType: 'Kontrak Satpam (Security)',
    scheduleDate: '28 Nov 2026',
    location: 'Jakarta Selatan',
    status: 'Menunggu',
  },
  {
    id: 'SRV-2026-002',
    clientName: 'Menara Harmoni',
    serviceType: 'General Cleaning Gedung',
    scheduleDate: '26 Nov 2026',
    location: 'Jakarta Pusat',
    status: 'Diproses',
  },
  {
    id: 'SRV-2026-003',
    clientName: 'Klinik Medika Nusantara',
    serviceType: 'Kontrak Office Boy / Girl',
    scheduleDate: '22 Nov 2026',
    location: 'Tangerang Selatan',
    status: 'Selesai',
  },
];

const columns: DataTableColumn<ServiceRequestItem>[] = [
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
    key: 'client',
    header: 'Klien',
    render: (row) => <span className="font-medium">{row.clientName}</span>,
  },
  {
    key: 'service',
    header: 'Jenis Layanan',
    render: (row) => row.serviceType,
  },
  {
    key: 'location',
    header: 'Lokasi',
    render: (row) => row.location,
  },
  {
    key: 'date',
    header: 'Jadwal',
    render: (row) => row.scheduleDate,
  },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export default function AdminLayananPage() {
  return (
    <div className="space-y-6">
      <DataTable
        title="Pengajuan Layanan"
        rows={SAMPLE_SERVICE_REQUESTS}
        columns={columns}
        getRowKey={(row) => row.id}
        searchPlaceholder="Cari klien, layanan, atau lokasi..."
        filterRow={(row, query) =>
          row.clientName.toLowerCase().includes(query) ||
          row.serviceType.toLowerCase().includes(query) ||
          row.location.toLowerCase().includes(query) ||
          row.id.toLowerCase().includes(query)
        }
      />
    </div>
  );
}
