import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Karir from '@/components/sections/karir/Karir';
import LamarPosisi from '@/components/sections/karir/lamar/LamarPosisi';
import Layanan from '@/components/sections/layanan/Layanan';
import AturJadwalForm from '@/components/sections/layanan/atur-jadwal/AturJadwalForm';
import AturJadwalRumahForm from '@/components/sections/layanan/atur-jadwal-rumah/AturJadwalRumahForm';
import KontrakTamanForm from '@/components/sections/layanan/kontrak-taman/KontrakTamanForm';
import KontrakObForm from '@/components/sections/layanan/kontrak-ob/KontrakObForm';
import KontrakSatpamForm from '@/components/sections/layanan/kontrak-satpam/KontrakSatpamForm';
import KontrakSupirForm from '@/components/sections/layanan/kontrak-supir/KontrakSupirForm';
import { getSiteContent } from '@/lib/cms/server';

export const dynamic = 'force-static';
export const dynamicParams = false;

const routeMetadata: Record<string, Metadata> = {
  karir: {
    title: 'Karir — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Peluang karier profesional di PT Tunas Jaya Bersinar Cemerlang dengan pelatihan resmi dan jaminan ketenagakerjaan penuh.',
  },
  'karir/lamar': {
    title: 'Lamar Posisi — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Lengkapi data diri dan unggah CV untuk melamar posisi terbuka di PT Tunas Jaya Bersinar Cemerlang.',
  },
  layanan: {
    title: 'Layanan — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Tujuh layanan terstandar PT Tunas Jaya Bersinar Cemerlang untuk gedung, hunian, perawatan taman, dan kontrak tenaga kerja.',
  },
  'layanan/atur-jadwal': {
    title: 'Atur Jadwal Pembersihan — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Atur jadwal General Cleaning cakupan kecil berdasarkan lantai gedung atau ruangan spesifik.',
  },
  'layanan/atur-jadwal-rumah': {
    title: 'Atur Jadwal Pembersihan Rumah — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Atur jadwal General Cleaning residensial untuk seluruh rumah atau ruangan tertentu.',
  },
  'layanan/kontrak-taman': {
    title: 'Kontrak Perawatan Taman — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Ajukan kontrak perawatan taman dengan detail luas area, durasi, jumlah pekerja, dan foto lokasi.',
  },
  'layanan/kontrak-ob': {
    title: 'Kontrak Office Boy / Girl — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Ajukan kontrak Office Boy / Girl dengan rincian durasi, jumlah lantai, ruangan, dan jumlah personel.',
  },
  'layanan/kontrak-satpam': {
    title: 'Kontrak Satpam (Security) — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Ajukan kontrak Satpam bersertifikat dengan spesifikasi objek pengamanan, pos jaga, pola shift, dan jumlah personel.',
  },
  'layanan/kontrak-supir': {
    title: 'Kontrak Supir Perusahaan — PT Tunas Jaya Bersinar Cemerlang (TJBC)',
    description:
      'Ajukan kontrak pengemudi perusahaan dengan pilihan kategori, SIM wajib, transmisi armada, dan jumlah supir.',
  },
};

export function generateStaticParams() {
  return Object.keys(routeMetadata).map((path) => ({
    slug: path.split('/'),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = slug.join('/');
  return routeMetadata[key] ?? { title: 'Halaman Tidak Ditemukan — TJBC' };
}

interface DynamicPageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function DynamicSectionPage({
  params,
}: DynamicPageProps) {
  const { slug } = await params;
  const key = slug.join('/');

  switch (key) {
    case 'karir': {
      const karirContent = await getSiteContent('karir');
      return (
        <main className="flex-1 flex flex-col">
          <Karir data={karirContent} />
        </main>
      );
    }
    case 'karir/lamar':
      return <LamarPosisi />;
    case 'layanan': {
      const layananContent = await getSiteContent('layanan');
      return (
        <main className="flex-1 flex flex-col">
          <Layanan data={layananContent} />
        </main>
      );
    }
    case 'layanan/atur-jadwal':
      return <AturJadwalForm />;
    case 'layanan/atur-jadwal-rumah':
      return <AturJadwalRumahForm />;
    case 'layanan/kontrak-taman':
      return <KontrakTamanForm />;
    case 'layanan/kontrak-ob':
      return <KontrakObForm />;
    case 'layanan/kontrak-satpam':
      return <KontrakSatpamForm />;
    case 'layanan/kontrak-supir':
      return <KontrakSupirForm />;
    default:
      notFound();
  }
}
