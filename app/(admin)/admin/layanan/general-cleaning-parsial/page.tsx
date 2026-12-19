import ServiceManagementView, {
  type ServiceManagementRow,
} from '@/components/admin/tables/ServiceManagementView';

const PERMINTAAN_ROWS: ServiceManagementRow[] = [
  {
    kode: 'GCP-2026-0054',
    klien: 'Menara Harmoni',
    lokasi: 'Jakarta Pusat',
    pic: 'Ibu Sinta',
    tanggal: '19 Des 2026',
    status: 'Menunggu',
  },
  {
    kode: 'GCP-2026-0052',
    klien: 'PT Karya Mandiri',
    lokasi: 'Kuningan',
    pic: 'Bpk. Fajar',
    tanggal: '17 Des 2026',
    status: 'Diproses',
  },
  {
    kode: 'GCP-2026-0049',
    klien: 'Kantor Pajak Pratama',
    lokasi: 'Tebet',
    pic: 'Ibu Maya',
    tanggal: '15 Des 2026',
    status: 'Selesai',
  },
];

const KONTRAK_ROWS: ServiceManagementRow[] = [
  {
    kode: 'KTP-2026-0021',
    klien: 'Gedung Graha Niaga',
    lokasi: 'SCBD',
    pic: 'Bpk. Arif',
    tanggal: '01 Mar 2026',
    status: 'Aktif',
  },
  {
    kode: 'KTP-2026-0018',
    klien: 'Klinik Utama Sehat',
    lokasi: 'Pondok Indah',
    pic: 'Ibu Nadia',
    tanggal: '10 Jan 2026',
    status: 'Aktif',
  },
];

export default function AdminLayananGeneralCleaningParsialPage() {
  return (
    <ServiceManagementView
      serviceSlug="general-cleaning-parsial"
      serviceName="General Cleaning Parsial"
      permintaanRows={PERMINTAAN_ROWS}
      kontrakRows={KONTRAK_ROWS}
    />
  );
}
