import { NextResponse } from 'next/server';
import {
  sendLayananPlanningEmail,
  type EmailDetailRow,
  type PdfAttachmentPayload,
} from '@/lib/mailer';

const MAX_PDF_SIZE_BYTES = 4.5 * 1024 * 1024; // 4.5 MB (batas aman serverless payload)

function buildReferenceCode(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SRV-${ymd}-${rand}`;
}

function parseDetailsJson(raw: string | null): EmailDetailRow[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is { label: unknown; value: unknown } =>
          Boolean(item && typeof item === 'object')
      )
      .map((item) => ({
        label: String(item.label ?? '').trim(),
        value: String(item.value ?? '').trim(),
      }))
      .filter((item) => item.label.length > 0 && item.value.length > 0);
  } catch {
    return [];
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') || '';

    let referenceCode = buildReferenceCode();
    let serviceTitle = '';
    let customerName = '';
    let customerPhone = '';
    let customerEmail = '';
    let customerAddress = '';
    let summaryText = '';
    let details: EmailDetailRow[] = [];
    let attachment: PdfAttachmentPayload | undefined;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const providedCode = String(formData.get('referenceCode') || '').trim();
      if (providedCode) referenceCode = providedCode;

      serviceTitle = String(formData.get('serviceTitle') || '').trim();
      customerName = String(formData.get('customerName') || '').trim();
      customerPhone = String(formData.get('customerPhone') || '').trim();
      customerEmail = String(formData.get('customerEmail') || '').trim();
      customerAddress = String(formData.get('customerAddress') || '').trim();
      summaryText = String(formData.get('summaryText') || '').trim();
      details = parseDetailsJson(
        formData.get('detailsJson') ? String(formData.get('detailsJson')) : null
      );

      const pdfFile = formData.get('pdfFile');
      if (pdfFile instanceof File && pdfFile.size > 0) {
        const isPdf =
          pdfFile.type === 'application/pdf' ||
          pdfFile.name.toLowerCase().endsWith('.pdf');
        if (!isPdf) {
          return NextResponse.json(
            { error: 'Lampiran file perencanaan layanan harus berformat PDF.' },
            { status: 400 }
          );
        }

        if (pdfFile.size > MAX_PDF_SIZE_BYTES) {
          return NextResponse.json(
            {
              error:
                'Ukuran file PDF perencanaan melebihi batas 4.5 MB. Kurangi jumlah foto ruangan beresolusi besar.',
            },
            { status: 400 }
          );
        }

        const safeName = pdfFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        attachment = {
          filename: safeName.endsWith('.pdf') ? safeName : `${safeName}.pdf`,
          content: Buffer.from(await pdfFile.arrayBuffer()),
        };
      }
    } else {
      const payload = (await request.json()) as {
        referenceCode?: string;
        serviceTitle?: string;
        customerName?: string;
        customerPhone?: string;
        customerEmail?: string;
        customerAddress?: string;
        summaryText?: string;
        details?: EmailDetailRow[];
      };

      if (payload.referenceCode?.trim()) referenceCode = payload.referenceCode.trim();
      serviceTitle = (payload.serviceTitle || '').trim();
      customerName = (payload.customerName || '').trim();
      customerPhone = (payload.customerPhone || '').trim();
      customerEmail = (payload.customerEmail || '').trim();
      customerAddress = (payload.customerAddress || '').trim();
      summaryText = (payload.summaryText || '').trim();
      details = Array.isArray(payload.details) ? payload.details : [];
    }

    if (!serviceTitle || !customerName || !customerPhone) {
      return NextResponse.json(
        {
          error:
            'Nama layanan, nama pemesan/instansi, dan nomor WhatsApp wajib dilengkapi.',
        },
        { status: 400 }
      );
    }

    if (!summaryText) {
      summaryText = `Pengajuan perencanaan layanan ${serviceTitle} dari ${customerName}.`;
    }

    await sendLayananPlanningEmail({
      referenceCode,
      serviceTitle,
      customerName,
      customerPhone,
      customerEmail: customerEmail || undefined,
      customerAddress: customerAddress || undefined,
      summaryText,
      details,
      attachment,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        message: 'Perencanaan layanan beserta dokumen PDF berhasil dikirim ke email TJBC.',
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Terjadi kesalahan saat mengirim email perencanaan layanan.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
