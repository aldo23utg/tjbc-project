import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getCmsCacheTag, getSiteContentUncached } from '@/lib/cms/server';
import type { CmsContentKey } from '@/lib/cms/types';
import {
  getSupabaseAdminClient,
  isSupabaseAdminWriteConfigured,
} from '@/lib/supabase';

const VALID_KEYS: ReadonlySet<CmsContentKey> = new Set([
  'landing',
  'layanan',
  'karir',
]);

function isValidCmsKey(value: unknown): value is CmsContentKey {
  return typeof value === 'string' && VALID_KEYS.has(value as CmsContentKey);
}

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: 'Sesi admin tidak ditemukan atau telah berakhir.' },
      { status: 401 }
    );
  }

  const keyParam = request.nextUrl.searchParams.get('key') ?? 'landing';
  if (!isValidCmsKey(keyParam)) {
    return NextResponse.json(
      { error: 'Parameter key konten tidak valid.' },
      { status: 400 }
    );
  }

  const data = await getSiteContentUncached(keyParam);
  return NextResponse.json({
    key: keyParam,
    data,
    supabaseConfigured: isSupabaseAdminWriteConfigured(),
  });
}

export async function PUT(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: 'Sesi admin tidak ditemukan atau telah berakhir.' },
      { status: 401 }
    );
  }

  let body: { key?: unknown; data?: unknown };
  try {
    body = (await request.json()) as { key?: unknown; data?: unknown };
  } catch {
    return NextResponse.json(
      { error: 'Format data JSON tidak valid.' },
      { status: 400 }
    );
  }

  if (!isValidCmsKey(body.key) || !body.data || typeof body.data !== 'object') {
    return NextResponse.json(
      { error: 'Key atau payload konten tidak valid.' },
      { status: 400 }
    );
  }

  const client = getSupabaseAdminClient();
  if (!client || !isSupabaseAdminWriteConfigured()) {
    return NextResponse.json(
      {
        error:
          'Konfigurasi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY belum diatur di .env.',
      },
      { status: 503 }
    );
  }

  const { error } = await client.from('site_content').upsert(
    {
      key: body.key,
      data: body.data,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'key' }
  );

  if (error) {
    return NextResponse.json(
      {
        error: `Gagal menyimpan ke Supabase: ${error.message}. Pastikan supabase/schema.sql sudah dijalankan.`,
      },
      { status: 500 }
    );
  }

  // Invalidate cache tag seketika + trigger On-Demand ISR pada halaman publik terkait
  revalidateTag(getCmsCacheTag(body.key), { expire: 0 });

  if (body.key === 'landing') {
    revalidatePath('/');
  } else if (body.key === 'layanan') {
    revalidatePath('/layanan');
    revalidatePath('/');
  } else if (body.key === 'karir') {
    revalidatePath('/karir');
    revalidatePath('/');
  }

  return NextResponse.json({
    ok: true,
    key: body.key,
    revalidatedAt: new Date().toISOString(),
  });
}
