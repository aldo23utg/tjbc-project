import ServiceManagementView, {
  type ServiceManagementRow,
} from '@/components/admin/tables/ServiceManagementView';

const PERMINTAAN_ROWS: ServiceManagementRow[] = [
  {
    kode: 'KOB-2026-0062',
    klien: 'PT Sentosa Finansial',
    lokasi: 'SCBD',
    pic: 'Ibu Rina',
    tanggal: '19 Des 2026',
    status: 'Menunggu',
  },
  {
    kode: 'KOB-2026-0060',
    klien: 'Klinik Medika Nusantara',
    lokasi: 'Tangerang Selatan',
    pic: 'Dr. Hendra',
    tanggal: '17 Des 2026',
    status: 'Diproses',
  },
  {
    kode: 'KOB-2026-0058',
    klien: 'PT Prima Logistik',
    lokasi: 'Jakarta Utara',
    pic: 'Bpk. Dimas',
    tanggal: '15 Des 2026',
    status: 'Selesai',
  },
];

const KONTRAK_ROWS: ServiceManagementRow[] = [
  {
    kode: 'OBK-2026-0044',
    klien: 'Bank Nusantara Karya',
    lokasi: 'Kuningan',
    pic: 'Bpk. Bambang',
    tanggal: '01 Jan 2026',
    status: 'Aktif',
  },
  {
    kode: 'OBK-2026-0039',
    klien: 'PT Graha Sentosa',
    lokasi: 'Jakarta Selatan',
    pic: 'Bpk. Andi',
    tanggal: '15 Mar 2026',
    status: 'Aktif',
  },
];

export default function AdminLayananKontrakObPage() {
  return (
    <ServiceManagementView
      serviceSlug="kontrak-ob"
      serviceName="Kontrak OB"
      permintaanRows={PERMINTAAN_ROWS}
      kontrakRows={KONTRAK_ROWS}
    />
  );
}
