import ServiceManagementView, {
  type ServiceManagementRow,
} from '@/components/admin/tables/ServiceManagementView';

const PERMINTAAN_ROWS: ServiceManagementRow[] = [
  {
    kode: 'SRV-2026-0143',
    klien: 'PT Graha Sentosa',
    lokasi: 'Jakarta Selatan',
    pic: 'Bpk. Andi',
    tanggal: '19 Des 2026',
    status: 'Menunggu',
  },
  {
    kode: 'SRV-2026-0142',
    klien: 'Menara Simatupang',
    lokasi: 'Cilandak',
    pic: 'Ibu Ratna',
    tanggal: '18 Des 2026',
    status: 'Diproses',
  },
  {
    kode: 'SRV-2026-0140',
    klien: 'Hotel Kemang Indah',
    lokasi: 'Kemang',
    pic: 'Bpk. Budi',
    tanggal: '16 Des 2026',
    status: 'Selesai',
  },
  {
    kode: 'SRV-2026-0139',
    klien: 'PT Sentosa Finansial',
    lokasi: 'SCBD',
    pic: 'Ibu Rina',
    tanggal: '15 Des 2026',
    status: 'Selesai',
  },
  {
    kode: 'SRV-2026-0138',
    klien: 'Klinik Medika Raya',
    lokasi: 'Menteng',
    pic: 'Dr. Hendra',
    tanggal: '14 Des 2026',
    status: 'Menunggu',
  },
];

const KONTRAK_ROWS: ServiceManagementRow[] = [
  {
    kode: 'KTR-2026-0084',
    klien: 'Menara Mandala Sudirman',
    lokasi: 'Jakarta Pusat',
    pic: 'Ibu Ratna Kusuma',
    tanggal: '01 Jan 2026',
    status: 'Aktif',
  },
  {
    kode: 'KTR-2026-0079',
    klien: 'Bank Nusantara Karya',
    lokasi: 'Kuningan',
    pic: 'Bpk. Bambang',
    tanggal: '15 Feb 2026',
    status: 'Aktif',
  },
  {
    kode: 'KTR-2026-0072',
    klien: 'RS Medika Harapan',
    lokasi: 'Tangerang Selatan',
    pic: 'Ibu Dewi',
    tanggal: '10 Mar 2026',
    status: 'Aktif',
  },
  {
    kode: 'KTR-2026-0065',
    klien: 'Graha Cemerlang Office',
    lokasi: 'Cilandak',
    pic: 'Bpk. Wahyu',
    tanggal: '20 Nov 2025',
    status: 'Selesai',
  },
];

export default function AdminLayananGeneralCleaningPage() {
  return (
    <ServiceManagementView
      serviceSlug="general-cleaning"
      serviceName="General Cleaning"
      permintaanRows={PERMINTAAN_ROWS}
      kontrakRows={KONTRAK_ROWS}
    />
  );
}
