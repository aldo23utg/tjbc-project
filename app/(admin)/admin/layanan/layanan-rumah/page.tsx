import ServiceManagementView, {
  type ServiceManagementRow,
} from '@/components/admin/tables/ServiceManagementView';

const PERMINTAAN_ROWS: ServiceManagementRow[] = [
  {
    kode: 'RMH-2026-0091',
    klien: 'Kediaman Bpk. Surya',
    lokasi: 'Pondok Indah',
    pic: 'Bpk. Surya',
    tanggal: '19 Des 2026',
    status: 'Menunggu',
  },
  {
    kode: 'RMH-2026-0089',
    klien: 'Cluster Menteng Park',
    lokasi: 'Bintaro',
    pic: 'Ibu Lestari',
    tanggal: '18 Des 2026',
    status: 'Diproses',
  },
  {
    kode: 'RMH-2026-0086',
    klien: 'Residence Kemang Timur',
    lokasi: 'Kemang',
    pic: 'Ibu Karina',
    tanggal: '15 Des 2026',
    status: 'Selesai',
  },
];

const KONTRAK_ROWS: ServiceManagementRow[] = [
  {
    kode: 'KRM-2026-0032',
    klien: 'Villa Darmawangsa',
    lokasi: 'Kebayoran Baru',
    pic: 'Ibu Kartika',
    tanggal: '05 Feb 2026',
    status: 'Aktif',
  },
  {
    kode: 'KRM-2026-0029',
    klien: 'Townhouse Cilandak',
    lokasi: 'Jakarta Selatan',
    pic: 'Bpk. Reza',
    tanggal: '12 Jan 2026',
    status: 'Aktif',
  },
];

export default function AdminLayananRumahPage() {
  return (
    <ServiceManagementView
      serviceSlug="layanan-rumah"
      serviceName="Layanan Rumah"
      permintaanRows={PERMINTAAN_ROWS}
      kontrakRows={KONTRAK_ROWS}
    />
  );
}
