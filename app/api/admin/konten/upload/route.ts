import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import {
  getSupabaseAdminClient,
  isSupabaseAdminWriteConfigured,
} from '@/lib/supabase';

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: 'Sesi admin tidak ditemukan atau telah berakhir.' },
      { status: 401 }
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

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: 'File gambar tidak ditemukan.' },
        { status: 400 }
      );
    }

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: 'Format gambar harus JPG, PNG, atau WebP.' },
        { status: 400 }
      );
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'Ukuran gambar maksimal 5 MB.' },
        { status: 400 }
      );
    }

    const safeFileName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, '-')
      .replace(/-+/g, '-');
    const storagePath = `cms/${Date.now()}-${safeFileName}`;
    const arrayBuffer = await file.arrayBuffer();

    const { error: uploadError } = await client.storage
      .from('public-assets')
      .upload(storagePath, arrayBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        {
          error: `Gagal mengunggah gambar: ${uploadError.message}. Pastikan bucket 'public-assets' sudah dibuat melalui supabase/schema.sql.`,
        },
        { status: 500 }
      );
    }

    const { data: publicUrlData } = client.storage
      .from('public-assets')
      .getPublicUrl(storagePath);

    return NextResponse.json({
      ok: true,
      publicUrl: publicUrlData.publicUrl,
      path: storagePath,
    });
  } catch {
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memproses unggahan gambar.' },
      { status: 500 }
    );
  }
}
