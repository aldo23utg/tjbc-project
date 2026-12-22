import { NextResponse } from 'next/server';
import { sendKarirApplicationEmail } from '@/lib/mailer';

const MAX_CV_SIZE_BYTES = 4.5 * 1024 * 1024; // 4.5 MB (batas aman serverless payload)

function buildApplicationCode(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `APL-${ymd}-${rand}`;
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      return NextResponse.json(
        { error: 'Pengiriman lamaran wajib menyertakan berkas CV berformat PDF.' },
        { status: 400 }
      );
    }

    const formData = await request.formData();
    const posisi = String(formData.get('posisi') || '').trim();
    const nama = String(formData.get('nama') || '').trim();
    const whatsapp = String(formData.get('whatsapp') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const tanggalLahir = String(formData.get('tanggalLahir') || '').trim();
    const domisili = String(formData.get('domisili') || '').trim();
    const cvFile = formData.get('cvFile');

    if (!posisi || !nama || !whatsapp || !email || !tanggalLahir || !domisili) {
      return NextResponse.json(
        { error: 'Seluruh data diri pelamar wajib diisi dengan lengkap.' },
        { status: 400 }
      );
    }

    if (!(cvFile instanceof File) || cvFile.size === 0) {
      return NextResponse.json(
        { error: 'File CV berformat PDF wajib dilampirkan.' },
        { status: 400 }
      );
    }

    const isPdf =
      cvFile.type === 'application/pdf' ||
      cvFile.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      return NextResponse.json(
        { error: 'Dokumen CV wajib menggunakan format file PDF (.pdf).' },
        { status: 400 }
      );
    }

    if (cvFile.size > MAX_CV_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'Ukuran file CV PDF maksimal 4.5 MB.' },
        { status: 400 }
      );
    }

    const referenceCode = buildApplicationCode();
    const sanitizedApplicant = nama.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
    const originalClean = cvFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filename = `CV_${sanitizedApplicant || 'Pelamar'}_${originalClean}`;

    await sendKarirApplicationEmail({
      referenceCode,
      posisi,
      nama,
      whatsapp,
      email,
      tanggalLahir,
      domisili,
      cvAttachment: {
        filename: filename.toLowerCase().endsWith('.pdf') ? filename : `${filename}.pdf`,
        content: Buffer.from(await cvFile.arrayBuffer()),
      },
    });

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        message: 'Lamaran kerja beserta dokumen CV PDF berhasil dikirim ke email TJBC.',
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Terjadi kesalahan saat mengirim email lamaran kerja.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
