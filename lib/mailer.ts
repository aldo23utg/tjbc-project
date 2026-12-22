import nodemailer from 'nodemailer';

export interface EmailDetailRow {
  label: string;
  value: string;
}

export interface PdfAttachmentPayload {
  filename: string;
  content: Buffer;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSmtpConfigured(): boolean {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, '');
  return Boolean(user && pass && !pass.startsWith('ISI_APP_PASSWORD'));
}

function createSmtpTransporter() {
  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || '465');
  const user = process.env.SMTP_USER?.trim() || 'shopeeseller889@gmail.com';
  // Hapus spasi otomatis jika Google App Password disalin dalam format "abcd efgh ijkl mnop"
  const pass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');

  if (!user || !pass || pass.startsWith('ISI_APP_PASSWORD')) {
    throw new Error(
      'SMTP_PASS (16-digit Google App Password untuk ' +
        user +
        ') belum diisi di file .env.'
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });
}

function renderDetailTableHtml(rows: EmailDetailRow[]): string {
  const renderedRows = rows
    .filter((r) => r.value.trim().length > 0)
    .map(
      (row) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:600;color:#475569;text-transform:uppercase;width:36%;vertical-align:top;">
            ${escapeHtml(row.label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#0F172A;vertical-align:top;white-space:pre-line;">
            ${escapeHtml(row.value)}
          </td>
        </tr>`
    )
    .join('');

  return `
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;background:#FFFFFF;">
      <tbody>
        ${renderedRows}
      </tbody>
    </table>`;
}

export interface SendLayananEmailInput {
  referenceCode: string;
  serviceTitle: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress?: string;
  summaryText: string;
  details: EmailDetailRow[];
  attachment?: PdfAttachmentPayload;
}

export async function sendLayananPlanningEmail(input: SendLayananEmailInput) {
  const transporter = createSmtpTransporter();
  const smtpUser = process.env.SMTP_USER?.trim() || 'shopeeseller889@gmail.com';
  const toAddress =
    process.env.MAIL_TO_LAYANAN?.trim() || smtpUser || 'shopeeseller889@gmail.com';

  const allRows: EmailDetailRow[] = [
    { label: 'Kode Pengajuan', value: input.referenceCode },
    { label: 'Jenis Layanan', value: input.serviceTitle },
    { label: 'Nama / Instansi', value: input.customerName },
    { label: 'WhatsApp / Telepon', value: input.customerPhone },
    ...(input.customerEmail
      ? [{ label: 'Email Pemesan', value: input.customerEmail }]
      : []),
    ...(input.customerAddress
      ? [{ label: 'Lokasi / Alamat', value: input.customerAddress }]
      : []),
    ...input.details,
  ];

  const html = `
    <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#F8FAFC;color:#0F172A;">
      <div style="background:#0A192F;color:#FFFFFF;padding:20px 24px;border-radius:10px 10px 0 0;">
        <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#93C5FD;font-weight:600;">
          PT TUNAS JAYA BERSINAR CEMERLANG — PERENCANAAN LAYANAN
        </div>
        <h2 style="margin:6px 0 0;font-size:20px;line-height:1.3;">
          ${escapeHtml(input.serviceTitle)}
        </h2>
      </div>
      <div style="background:#FFFFFF;padding:24px;border:1px solid #E2E8F0;border-top:0;border-radius:0 0 10px 10px;">
        <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#334155;">
          ${escapeHtml(input.summaryText)}
        </p>
        ${renderDetailTableHtml(allRows)}
        <p style="margin:18px 0 0;font-size:12.5px;color:#64748B;">
          ${
            input.attachment
              ? 'Dokumen PDF rincian perencanaan layanan beserta lampiran foto ruangan telah dilampirkan pada email ini.'
              : 'Rincian perencanaan layanan dikirim langsung dari portal publik TJBC.'
          }
        </p>
      </div>
    </div>
  `;

  const textLines = [
    `PERENCANAAN LAYANAN TJBC — ${input.serviceTitle}`,
    input.summaryText,
    '',
    ...allRows.map((r) => `${r.label}: ${r.value}`),
  ];

  await transporter.sendMail({
    from: `"Portal Layanan TJBC" <${smtpUser}>`,
    to: toAddress,
    ...(input.customerEmail ? { replyTo: input.customerEmail } : {}),
    subject: `[Layanan TJBC] ${input.serviceTitle} — ${input.customerName} (${input.referenceCode})`,
    text: textLines.join('\n'),
    html,
    ...(input.attachment
      ? {
          attachments: [
            {
              filename: input.attachment.filename,
              content: input.attachment.content,
              contentType: 'application/pdf',
            },
          ],
        }
      : {}),
  });
}

export interface SendKarirEmailInput {
  referenceCode: string;
  posisi: string;
  nama: string;
  whatsapp: string;
  email: string;
  tanggalLahir: string;
  domisili: string;
  cvAttachment: PdfAttachmentPayload;
}

export async function sendKarirApplicationEmail(input: SendKarirEmailInput) {
  const transporter = createSmtpTransporter();
  const smtpUser = process.env.SMTP_USER?.trim() || 'shopeeseller889@gmail.com';
  const toAddress =
    process.env.MAIL_TO_KARIR?.trim() || smtpUser || 'shopeeseller889@gmail.com';

  const rows: EmailDetailRow[] = [
    { label: 'Kode Lamaran', value: input.referenceCode },
    { label: 'Posisi Dilamar', value: input.posisi },
    { label: 'Nama Lengkap', value: input.nama },
    { label: 'Nomor WhatsApp', value: input.whatsapp },
    { label: 'Alamat Email', value: input.email },
    { label: 'Tanggal Lahir & Usia', value: input.tanggalLahir },
    { label: 'Domisili Saat Ini', value: input.domisili },
    { label: 'Berkas CV PDF', value: input.cvAttachment.filename },
  ];

  const html = `
    <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#F8FAFC;color:#0F172A;">
      <div style="background:#0A192F;color:#FFFFFF;padding:20px 24px;border-radius:10px 10px 0 0;">
        <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#93C5FD;font-weight:600;">
          REKRUTMEN &amp; KARIR — PT TUNAS JAYA BERSINAR CEMERLANG
        </div>
        <h2 style="margin:6px 0 0;font-size:20px;line-height:1.3;">
          Lamaran Baru: ${escapeHtml(input.posisi)}
        </h2>
      </div>
      <div style="background:#FFFFFF;padding:24px;border:1px solid #E2E8F0;border-top:0;border-radius:0 0 10px 10px;">
        <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#334155;">
          Pelamar baru telah mengirimkan biodata beserta dokumen CV (PDF) melalui portal karir website TJBC.
        </p>
        ${renderDetailTableHtml(rows)}
        <p style="margin:18px 0 0;font-size:12.5px;color:#64748B;">
          File CV PDF pelamar terlampir langsung pada email ini. Anda dapat membalas email ini langsung ke alamat pelamar.
        </p>
      </div>
    </div>
  `;

  const textLines = [
    `LAMARAN KERJA BARU TJBC — ${input.posisi}`,
    '',
    ...rows.map((r) => `${r.label}: ${r.value}`),
  ];

  await transporter.sendMail({
    from: `"Portal Karir TJBC" <${smtpUser}>`,
    to: toAddress,
    replyTo: input.email,
    subject: `[Karir TJBC] ${input.posisi} — ${input.nama} (${input.referenceCode})`,
    text: textLines.join('\n'),
    html,
    attachments: [
      {
        filename: input.cvAttachment.filename,
        content: input.cvAttachment.content,
        contentType: 'application/pdf',
      },
    ],
  });
}
