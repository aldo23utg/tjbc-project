import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    return NextResponse.json(
      {
        message: 'Lamaran kerja berhasil diterima.',
        receivedAt: new Date().toISOString(),
        data: payload,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Data lamaran kerja tidak valid.' },
      { status: 400 }
    );
  }
}
