import { DEFAULT_CMS_CONTENT } from '@/lib/cms/defaults';
import type { CmsContentKey, CmsContentMap } from '@/lib/cms/types';
import {
  getSupabaseAdminClient,
  getSupabaseCachedServerClient,
} from '@/lib/supabase';

export function getCmsCacheTag(key: CmsContentKey): string {
  return `site-content-${key}`;
}

function mergeWithDefaults<K extends CmsContentKey>(
  key: K,
  raw: unknown
): CmsContentMap[K] {
  const fallback = DEFAULT_CMS_CONTENT[key];
  if (!raw || typeof raw !== 'object') {
    return fallback;
  }

  if (key === 'landing') {
    const d = DEFAULT_CMS_CONTENT.landing;
    const r = raw as Partial<CmsContentMap['landing']>;
    return {
      hero: { ...d.hero, ...(r.hero ?? {}) },
      visiMisi: {
        visi: r.visiMisi?.visi ?? d.visiMisi.visi,
        misi: Array.isArray(r.visiMisi?.misi) ? r.visiMisi.misi : d.visiMisi.misi,
      },
      portofolio: {
        reviews: Array.isArray(r.portofolio?.reviews)
          ? r.portofolio.reviews
          : d.portofolio.reviews,
      },
      kontak: {
        ...d.kontak,
        ...(r.kontak ?? {}),
        jamOperasional: {
          ...d.kontak.jamOperasional,
          ...(r.kontak?.jamOperasional ?? {}),
        },
      },
    } as CmsContentMap[K];
  }

  if (key === 'layanan') {
    const d = DEFAULT_CMS_CONTENT.layanan;
    const r = raw as Partial<CmsContentMap['layanan']>;
    return {
      hero: { ...d.hero, ...(r.hero ?? {}) },
      whatsappNumber: r.whatsappNumber ?? d.whatsappNumber,
      whatsappTemplate: r.whatsappTemplate ?? d.whatsappTemplate,
      featuredService: { ...d.featuredService, ...(r.featuredService ?? {}) },
      servedSectors: Array.isArray(r.servedSectors) ? r.servedSectors : d.servedSectors,
      services: Array.isArray(r.services) ? r.services : d.services,
    } as CmsContentMap[K];
  }

  const d = DEFAULT_CMS_CONTENT.karir;
  const r = raw as Partial<CmsContentMap['karir']>;
  return {
    hero: { ...d.hero, ...(r.hero ?? {}) },
    whatsappNumber: r.whatsappNumber ?? d.whatsappNumber,
    employeeGuarantees: Array.isArray(r.employeeGuarantees)
      ? r.employeeGuarantees
      : d.employeeGuarantees,
    jobOpenings: Array.isArray(r.jobOpenings) ? r.jobOpenings : d.jobOpenings,
  } as CmsContentMap[K];
}

/**
 * Dipanggil oleh Halaman Publik (/, /layanan, /karir).
 * Menggunakan fetch cache ('force-cache') + tag ISR sehingga 0 query DB pada trafik pengunjung normal,
 * dan hanya diperbarui ketika Admin menekan Simpan Perubahan (On-Demand ISR).
 */
export async function getSiteContent<K extends CmsContentKey>(
  key: K
): Promise<CmsContentMap[K]> {
  const client = getSupabaseCachedServerClient(getCmsCacheTag(key));
  if (!client) {
    return DEFAULT_CMS_CONTENT[key];
  }

  try {
    const { data, error } = await client
      .from('site_content')
      .select('data')
      .eq('key', key)
      .maybeSingle();

    if (error || !data?.data) {
      return DEFAULT_CMS_CONTENT[key];
    }

    return mergeWithDefaults(key, data.data);
  } catch {
    return DEFAULT_CMS_CONTENT[key];
  }
}

/**
 * Dipanggil oleh Halaman Admin CMS (/admin/konten/*) agar form selalu menampilkan data terbaru.
 */
export async function getSiteContentUncached<K extends CmsContentKey>(
  key: K
): Promise<CmsContentMap[K]> {
  const client = getSupabaseAdminClient();
  if (!client) {
    return DEFAULT_CMS_CONTENT[key];
  }

  try {
    const { data, error } = await client
      .from('site_content')
      .select('data')
      .eq('key', key)
      .maybeSingle();

    if (error || !data?.data) {
      return DEFAULT_CMS_CONTENT[key];
    }

    return mergeWithDefaults(key, data.data);
  } catch {
    return DEFAULT_CMS_CONTENT[key];
  }
}
