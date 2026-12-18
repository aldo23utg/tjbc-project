import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    return NextResponse.json(
      {
        message: 'Pengajuan layanan berhasil diterima.',
        receivedAt: new Date().toISOString(),
        data: payload,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Data pengajuan layanan tidak valid.' },
      { status: 400 }
    );
  }
}
