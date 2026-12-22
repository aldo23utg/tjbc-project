export type CmsContentKey = 'landing' | 'layanan' | 'karir';

export interface PortfolioReviewItem {
  id: number;
  nama: string;
  pekerjaan: string;
  instansi: string;
  review: string;
}

export interface LandingCmsContent {
  hero: {
    lokasi: string;
    header: string;
    caption: string;
    imageUrl: string;
  };
  visiMisi: {
    visi: string;
    misi: string[];
  };
  portofolio: {
    reviews: PortfolioReviewItem[];
  };
  kontak: {
    email: string;
    telepon: string;
    whatsapp: string;
    lokasi: string;
    jamOperasional: {
      weekdaysBuka: string;
      weekdaysTutup: string;
      sabtuBuka: string;
      sabtuTutup: string;
      mingguBuka: string;
      mingguTutup: string;
    };
  };
}

export interface LayananServiceOptionItem {
  code: string;
  badge: string;
  title: string;
  description: string;
  primaryCtaLabel: 'Atur Jadwal' | 'Ajukan Kontrak';
  primaryCtaHref: string;
}

export interface LayananCmsContent {
  hero: {
    tagline: string;
    title: string;
    description: string;
  };
  whatsappNumber: string;
  whatsappTemplate: string;
  featuredService: {
    code: string;
    badge: string;
    title: string;
    description: string;
    ctaLabel: string;
  };
  servedSectors: string[];
  services: LayananServiceOptionItem[];
}

export interface KarirJobOpeningItem {
  id: number;
  code: string;
  status: string;
  title: string;
  location: string;
  description: string;
  applyRole: string;
}

export interface KarirCmsContent {
  hero: {
    tagline: string;
    title: string;
    description: string;
  };
  whatsappNumber: string;
  employeeGuarantees: string[];
  jobOpenings: KarirJobOpeningItem[];
}

export interface CmsContentMap {
  landing: LandingCmsContent;
  layanan: LayananCmsContent;
  karir: KarirCmsContent;
}
