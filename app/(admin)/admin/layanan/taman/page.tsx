import ServiceManagementView, {
  type ServiceManagementRow,
} from '@/components/admin/tables/ServiceManagementView';

const PERMINTAAN_ROWS: ServiceManagementRow[] = [
  {
    kode: 'TMN-2026-0041',
    klien: 'Hotel Kemang Indah',
    lokasi: 'Kemang',
    pic: 'Bpk. Budi',
    tanggal: '19 Des 2026',
    status: 'Menunggu',
  },
  {
    kode: 'TMN-2026-0039',
    klien: 'Kawasan Bisnis BSD',
    lokasi: 'Tangerang',
    pic: 'Ibu Vina',
    tanggal: '17 Des 2026',
    status: 'Diproses',
  },
  {
    kode: 'TMN-2026-0036',
    klien: 'RS Medika Harapan',
    lokasi: 'Tangerang Selatan',
    pic: 'Ibu Dewi',
    tanggal: '14 Des 2026',
    status: 'Selesai',
  },
];

const KONTRAK_ROWS: ServiceManagementRow[] = [
  {
    kode: 'KTM-2026-0019',
    klien: 'Menara Mandala Sudirman',
    lokasi: 'Jakarta Pusat',
    pic: 'Ibu Ratna Kusuma',
    tanggal: '01 Jan 2026',
    status: 'Aktif',
  },
  {
    kode: 'KTM-2026-0014',
    klien: 'Kampus Nusantara',
    lokasi: 'Depok',
    pic: 'Bpk. Gunawan',
    tanggal: '10 Feb 2026',
    status: 'Aktif',
  },
];

export default function AdminLayananTamanPage() {
  return (
    <ServiceManagementView
      serviceSlug="taman"
      serviceName="Taman"
      permintaanRows={PERMINTAAN_ROWS}
      kontrakRows={KONTRAK_ROWS}
    />
  );
}
