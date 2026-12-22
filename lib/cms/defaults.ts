import type {
  CmsContentMap,
  KarirCmsContent,
  LandingCmsContent,
  LayananCmsContent,
} from '@/lib/cms/types';

export const DEFAULT_LANDING_CONTENT: LandingCmsContent = {
  hero: {
    lokasi: 'Surabaya',
    header: 'Standar Baru Pengelolaan Fasilitas & Tenaga Alih Daya.',
    caption:
      'Mitra korporasi dan residensial untuk General Cleaning, perawatan taman, serta Office Boy/Girl, Satpam Gada Pratama, dan Supir Perusahaan.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCO5bSaBouNWh0S-XhTY_z_8ohmsfp1xwhyOWxS3oxPCKpoQH4aIdXAhcc7gNYYCKU-mcoseKRGGdTKcTrDjoh5TSGjBeikpAOJFGoJI8SLAhF5D_PmXxrbaJ3o_xCsccxhZb1NQIGDiT8yYB8qlRdy7DcbbJ5538qptnNlafjMozRxOmuVggnn0hquJXXgWXkS4DXX_zAOnqBlKg7voI1FV7rE5NvAYsjdA_JcseXoMsKIvZDbbho',
  },
  visiMisi: {
    visi: 'Menjadi mitra strategis terdepan di Indonesia dalam pengelolaan fasilitas, kebersihan profesional, dan penyediaan tenaga alih daya yang berintegritas serta berstandar internasional.',
    misi: [
      'Menyelenggarakan layanan kebersihan dan pemeliharaan gedung berbasis prosedur operasional standar (SOP) yang terukur dan diaudit berkala.',
      'Mengembangkan kompetensi sumber daya manusia melalui pelatihan teknis berkelanjutan, pembinaan etika kerja, dan sertifikasi profesi.',
      'Menerapkan teknologi peralatan modern dan bahan pembersih ramah lingkungan demi menjaga keberlanjutan aset serta kesehatan penghuni gedung.',
      'Menjamin kepatuhan penuh terhadap regulasi ketenagakerjaan, keselamatan kerja (K3), dan hak-hak normatif seluruh personel alih daya.',
      'Membangun kemitraan jangka panjang yang transparan, responsif, dan berorientasi pada efisiensi biaya operasional klien korporasi.',
    ],
  },
  portofolio: {
    reviews: [
      {
        id: 1,
        nama: 'Hendra Wijaya',
        pekerjaan: 'Head of General Affairs',
        instansi: 'PT GRAHA SENTOSA PROPERTI',
        review:
          'Kedisiplinan tim kebersihan TJBC terasa sejak bulan pertama. Audit area lobi dan ruang rapat kami selalu melampaui standar SLA tanpa perlu pengawasan berlebih dari tim internal.',
      },
      {
        id: 2,
        nama: 'Ratna Kusuma',
        pekerjaan: 'Building Manager',
        instansi: 'MENARA MANDALA SUDIRMAN',
        review:
          'Area taman dan lanskap kawasan perkantoran kami jauh lebih terawat dan konsisten sepanjang musim. Penjadwalan pemangkasan dan pemupukannya sangat rapi.',
      },
      {
        id: 3,
        nama: 'Bambang Sutrisno',
        pekerjaan: 'VP Corporate Services',
        instansi: 'BANK NUSANTARA KARYA',
        review:
          'Untuk pengadaan tenaga pengemudi eksekutif dan petugas keamanan, TJBC memberikan transparansi penuh atas kelengkapan legalitas serta pergantian personel yang cepat.',
      },
      {
        id: 4,
        nama: 'Dewi Anggraini',
        pekerjaan: 'Procurement Lead',
        instansi: 'RS MEDIKA HARAPAN',
        review:
          'Komunikasi dengan tim supervisor TJBC sangat lugas. Setiap permintaan deep cleaning akhir pekan selalu dieksekusi tepat waktu dengan dokumentasi laporan yang jelas.',
      },
    ],
  },
  kontak: {
    email: 'info@tjbc.co.id',
    telepon: '(021) 7883-4510',
    whatsapp: '+62 812-9400-7820',
    lokasi:
      'Jl. TB Simatupang Kav. 18, Gedung Graha Cemerlang Lt. 4, Cilandak, Jakarta Selatan 12430',
    jamOperasional: {
      weekdaysBuka: '08:00',
      weekdaysTutup: '17:00',
      sabtuBuka: '08:00',
      sabtuTutup: '13:00',
      mingguBuka: '',
      mingguTutup: '',
    },
  },
};

export const DEFAULT_LAYANAN_CONTENT: LayananCmsContent = {
  hero: {
    tagline: 'KATALOG LAYANAN TJBC',
    title: 'Tujuh Layanan Terstandar untuk Gedung, Hunian, dan Tenaga Kerja.',
    description:
      'Pilih cakupan layanan yang sesuai dengan skala properti dan kebutuhan operasional Anda—mulai dari pembersihan gedung menyeluruh hingga kontrak tenaga pendukung resmi.',
  },
  whatsappNumber: '6281294007820',
  whatsappTemplate:
    'Halo TJBC, saya ingin berkonsultasi mengenai layanan {layanan}. Mohon informasi jadwal survei dan penawarannya.',
  featuredService: {
    code: '01 / CAKUPAN BESAR',
    badge: 'GEDUNG PENUH',
    title: 'General Cleaning (Cakupan Besar)',
    description:
      'Pembersihan menyeluruh pada satu gedung penuh secara terpadu, mencakup area publik, fasad, ruang kerja, hingga fasilitas penunjang untuk berbagai sektor properti:',
    ctaLabel: 'Konsultasikan Layanan',
  },
  servedSectors: [
    'Perusahaan',
    'Cafe',
    'Rumah Sakit',
    'Bank',
    'Stasiun',
    'Terminal',
    'Bandara',
    'Hotel / Resort',
    'Villa / Guesthouse',
    'Apartemen',
    'Mall',
    'Supermarket / Minimarket',
    'Showroom / Dealer',
    'Restoran',
    'Gudang (Warehouse)',
    'Sekolah',
    'Kampus',
    'Lembaga Kursus / Bimbel',
    'Puskesmas',
    'Apotek',
    'Gym',
    'Bioskop',
    'Salon / Spa / Klinik Kecantikan',
    'Gedung Serbaguna',
  ],
  services: [
    {
      code: '02 / CAKUPAN KECIL',
      badge: 'PARSIAL',
      title: 'General Cleaning Cakupan Lebih Kecil',
      description:
        'Pembersihan terfokus berdasarkan lantai gedung tertentu, ruangan spesifik (ruang rapat, ruang direksi, pantry), maupun perawatan furniture tertentu seperti sofa, karpet, dan partisi.',
      primaryCtaLabel: 'Atur Jadwal',
      primaryCtaHref: '/layanan/atur-jadwal',
    },
    {
      code: '03 / RESIDENSIAL',
      badge: 'RUMAH TINGGAL',
      title: 'General Cleaning untuk Rumah',
      description:
        'Pembersihan menyeluruh untuk hunian pribadi dan town house—mulai dari ruang keluarga, kamar tidur, dapur, kamar mandi, hingga area teras dengan bahan pembersih aman bagi keluarga.',
      primaryCtaLabel: 'Atur Jadwal',
      primaryCtaHref: '/layanan/atur-jadwal-rumah',
    },
    {
      code: '04 / LANSKAP',
      badge: 'BERKALA',
      title: 'Perawatan Taman',
      description:
        'Pemeliharaan taman dan ruang terbuka hijau meliputi pemangkasan rumput dan tajuk, pemupukan berkala, pengendalian hama, serta perawatan tanaman indoor dan atrium gedung.',
      primaryCtaLabel: 'Ajukan Kontrak',
      primaryCtaHref: '/layanan/kontrak-taman',
    },
    {
      code: '05 / ALIH DAYA',
      badge: 'KONTRAK',
      title: 'Kontrak OB',
      description:
        'Penyediaan Office Boy / Office Girl terlatih untuk mendukung kebersihan ruang kerja harian, penyiapan ruang rapat, layanan pantry, serta pengurusan operasional kantor dengan sistem kontrak resmi.',
      primaryCtaLabel: 'Ajukan Kontrak',
      primaryCtaHref: '/layanan/kontrak-ob',
    },
    {
      code: '06 / KEAMANAN',
      badge: 'GADA PRATAMA',
      title: 'Kontrak Satpam',
      description:
        'Penyediaan petugas keamanan (Security) bersertifikat Gada Pratama dan KTA aktif untuk pengamanan aset gedung, kontrol akses tamu dan kendaraan, patroli 24 jam, serta pelaporan insiden harian.',
      primaryCtaLabel: 'Ajukan Kontrak',
      primaryCtaHref: '/layanan/kontrak-satpam',
    },
    {
      code: '07 / TRANSPORTASI',
      badge: 'SIM A / B1',
      title: 'Kontrak Supir',
      description:
        'Penyediaan pengemudi eksekutif dan operasional perusahaan yang berpengalaman, berpenampilan rapi, menguasai rute Jabodetabek, serta memiliki rekam jejak berkendara yang aman dan disiplin.',
      primaryCtaLabel: 'Ajukan Kontrak',
      primaryCtaHref: '/layanan/kontrak-supir',
    },
  ],
};

export const DEFAULT_KARIR_CONTENT: KarirCmsContent = {
  hero: {
    tagline: 'KARIR & REKRUTMEN TJBC',
    title: 'Bertumbuh Bersama Standar Kerja Profesional.',
    description:
      'PT Tunas Jaya Bersinar Cemerlang membuka peluang karier bagi individu berintegritas yang mengutamakan ketelitian, kedisiplinan, dan pelayanan prima di lingkungan kerja korporat.',
  },
  whatsappNumber: '6281294007820',
  employeeGuarantees: [
    'BPJS Kesehatan & Ketenagakerjaan Penuh',
    'Pelatihan Teknis & Sertifikasi Resmi',
    'Jenjang Karier Supervisor Lapangan',
  ],
  jobOpenings: [
    {
      id: 1,
      code: 'KODE / OPS-01',
      status: 'FULL-TIME',
      title: 'Petugas Kebersihan Profesional',
      location: 'JAKARTA SELATAN & PUSAT',
      description:
        'Menjaga standar kebersihan, higienitas, dan estetika area perkantoran komersial mitra TJBC sesuai jadwal inspeksi harian. Diutamakan memiliki pengalaman minimal 1 tahun di gedung perkantoran.',
      applyRole: 'Petugas Kebersihan Profesional (OPS-01)',
    },
    {
      id: 2,
      code: 'KODE / SEC-02',
      status: 'FULL-TIME',
      title: 'Petugas Keamanan (Security)',
      location: 'JABODETABEK',
      description:
        'Melaksanakan pengamanan aset gedung, pemeriksaan akses tamu dan kendaraan, serta patroli berkala. Wajib memiliki sertifikat Gada Pratama aktif dan KTA yang masih berlaku.',
      applyRole: 'Petugas Keamanan / Security (SEC-02)',
    },
    {
      id: 3,
      code: 'KODE / DRV-03',
      status: 'FULL-TIME',
      title: 'Pengemudi Eksekutif',
      location: 'JAKARTA SELATAN',
      description:
        'Mendukung mobilitas jajaran direksi perusahaan mitra dengan ketepatan waktu dan etika berkendara tinggi. Wajib memiliki SIM A aktif, menguasai rute Jabodetabek, dan berpenampilan rapi.',
      applyRole: 'Pengemudi Eksekutif (DRV-03)',
    },
  ],
};

export const DEFAULT_CMS_CONTENT: CmsContentMap = {
  landing: DEFAULT_LANDING_CONTENT,
  layanan: DEFAULT_LAYANAN_CONTENT,
  karir: DEFAULT_KARIR_CONTENT,
};

export function normalizeWhatsAppDigits(raw: string, fallback = '6281294007820'): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return fallback;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return digits;
}

export function buildCustomWhatsAppUrl(
  whatsappNumber: string,
  template: string,
  serviceName: string
): string {
  const cleanNumber = normalizeWhatsAppDigits(whatsappNumber);
  const message = template.includes('{layanan}')
    ? template.replace(/\{layanan\}/g, serviceName)
    : `${template.trim()} (${serviceName})`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
