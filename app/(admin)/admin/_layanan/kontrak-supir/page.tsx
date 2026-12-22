import ServiceManagementView, {
  type ServiceManagementRow,
} from '@/components/admin/tables/ServiceManagementView';

const PERMINTAAN_ROWS: ServiceManagementRow[] = [
  {
    kode: 'DRV-2026-0045',
    klien: 'Klinik Medika Raya',
    lokasi: 'Menteng',
    pic: 'Dr. Hendra',
    tanggal: '19 Des 2026',
    status: 'Menunggu',
  },
  {
    kode: 'DRV-2026-0043',
    klien: 'PT Sentosa Finansial',
    lokasi: 'SCBD',
    pic: 'Ibu Rina',
    tanggal: '17 Des 2026',
    status: 'Diproses',
  },
  {
    kode: 'DRV-2026-0040',
    klien: 'PT Mitra Energi',
    lokasi: 'Kuningan',
    pic: 'Bpk. Irwan',
    tanggal: '13 Des 2026',
    status: 'Selesai',
  },
];

const KONTRAK_ROWS: ServiceManagementRow[] = [
  {
    kode: 'KDR-2026-0027',
    klien: 'Bank Nusantara Karya',
    lokasi: 'Kuningan',
    pic: 'Bpk. Bambang',
    tanggal: '01 Jan 2026',
    status: 'Aktif',
  },
  {
    kode: 'KDR-2026-0023',
    klien: 'Graha Cemerlang Office',
    lokasi: 'Cilandak',
    pic: 'Bpk. Wahyu',
    tanggal: '15 Feb 2026',
    status: 'Aktif',
  },
];

export default function AdminLayananKontrakSupirPage() {
  return (
    <ServiceManagementView
      serviceSlug="kontrak-supir"
      serviceName="Kontrak Supir"
      permintaanRows={PERMINTAAN_ROWS}
      kontrakRows={KONTRAK_ROWS}
    />
  );
}
