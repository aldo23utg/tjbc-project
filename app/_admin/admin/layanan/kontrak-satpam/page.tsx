import ServiceManagementView, {
  type ServiceManagementRow,
} from '@/components/admin/tables/ServiceManagementView';

const PERMINTAAN_ROWS: ServiceManagementRow[] = [
  {
    kode: 'SEC-2026-0077',
    klien: 'PT Graha Sentosa',
    lokasi: 'Jakarta Selatan',
    pic: 'Bpk. Andi',
    tanggal: '19 Des 2026',
    status: 'Menunggu',
  },
  {
    kode: 'SEC-2026-0074',
    klien: 'Kawasan Industri Cikarang',
    lokasi: 'Bekasi',
    pic: 'Bpk. Agus',
    tanggal: '18 Des 2026',
    status: 'Diproses',
  },
  {
    kode: 'SEC-2026-0071',
    klien: 'Gudang Sentral Marunda',
    lokasi: 'Jakarta Utara',
    pic: 'Bpk. Eko',
    tanggal: '14 Des 2026',
    status: 'Selesai',
  },
];

const KONTRAK_ROWS: ServiceManagementRow[] = [
  {
    kode: 'KSC-2026-0052',
    klien: 'Menara Simatupang',
    lokasi: 'Cilandak',
    pic: 'Ibu Ratna',
    tanggal: '01 Jan 2026',
    status: 'Aktif',
  },
  {
    kode: 'KSC-2026-0048',
    klien: 'Bank Nusantara Karya',
    lokasi: 'Kuningan',
    pic: 'Bpk. Bambang',
    tanggal: '01 Feb 2026',
    status: 'Aktif',
  },
];

export default function AdminLayananKontrakSatpamPage() {
  return (
    <ServiceManagementView
      serviceSlug="kontrak-satpam"
      serviceName="Kontrak Satpam"
      permintaanRows={PERMINTAAN_ROWS}
      kontrakRows={KONTRAK_ROWS}
    />
  );
}
