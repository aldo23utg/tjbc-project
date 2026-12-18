import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({
    items: [],
    note: 'Hubungkan endpoint ini dengan database untuk mengambil data pelamar & lowongan.',
  });
}
