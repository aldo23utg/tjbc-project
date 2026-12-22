import type { EmailDetailRow } from '@/lib/mailer';

export interface CustomerIdentity {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export const EMPTY_CUSTOMER_IDENTITY: CustomerIdentity = {
  name: '',
  phone: '',
  email: '',
  address: '',
};

export interface PlanningRoomPhotoInput {
  title: string;
  description?: string;
  file?: File | null;
}

export interface CompressedRoomPhoto {
  title: string;
  description?: string;
  fileName?: string;
  dataUrl?: string;
  width?: number;
  height?: number;
}

export interface ServicePlanningInput {
  serviceCodePrefix?: string;
  serviceCategory: string;
  serviceTitle: string;
  summaryText: string;
  customer: CustomerIdentity;
  details: EmailDetailRow[];
  rooms?: PlanningRoomPhotoInput[];
}

export interface SubmittedPlanningResult {
  referenceCode: string;
  submittedAt: string;
  serviceCategory: string;
  serviceTitle: string;
  summaryText: string;
  customer: CustomerIdentity;
  details: EmailDetailRow[];
  rooms: CompressedRoomPhoto[];
  pdfBlobUrl: string;
  pdfFileName: string;
}

export function generatePlanningReferenceCode(prefix = 'SRV'): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${ymd}-${rand}`;
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error(`Gagal membaca file gambar ${file.name}`));
    };
    img.src = objectUrl;
  });
}

/**
 * Kompres foto ruangan di browser (<canvas>) ke JPEG maks 1100px (~100-180 KB/foto)
 * agar pembuatan PDF cepat dan total ukuran lampiran email selalu ringan.
 */
export async function compressRoomImage(
  file: File,
  maxDimension = 1100,
  quality = 0.72
): Promise<{ dataUrl: string; width: number; height: number }> {
  const img = await loadImageElement(file);
  const origW = img.naturalWidth || img.width || 800;
  const origH = img.naturalHeight || img.height || 600;

  let targetW = origW;
  let targetH = origH;

  if (origW > maxDimension || origH > maxDimension) {
    if (origW >= origH) {
      targetW = maxDimension;
      targetH = Math.max(1, Math.round((origH * maxDimension) / origW));
    } else {
      targetH = maxDimension;
      targetW = Math.max(1, Math.round((origW * maxDimension) / origH));
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser tidak mendukung pemrosesan gambar Canvas 2D.');
  }

  // Isi latar putih agar PNG transparan tidak menjadi hitam saat dikonversi ke JPEG
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  return { dataUrl, width: targetW, height: targetH };
}

export async function prepareCompressedRooms(
  rooms: PlanningRoomPhotoInput[] = []
): Promise<CompressedRoomPhoto[]> {
  return Promise.all(
    rooms.map(async (room) => {
      if (!room.file) {
        return {
          title: room.title,
          description: room.description,
        };
      }

      const compressed = await compressRoomImage(room.file);
      return {
        title: room.title,
        description: room.description,
        fileName: room.file.name,
        dataUrl: compressed.dataUrl,
        width: compressed.width,
        height: compressed.height,
      };
    })
  );
}

/**
 * Lazy-load jsPDF hanya saat user menekan tombol Submit sehingga bundle awal halaman tetap ringan.
 */
export async function generateServicePlanningPdf(params: {
  referenceCode: string;
  submittedAt: string;
  serviceCategory: string;
  serviceTitle: string;
  summaryText: string;
  customer: CustomerIdentity;
  details: EmailDetailRow[];
  rooms: CompressedRoomPhoto[];
}): Promise<{ file: File; blobUrl: string; fileName: string }> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = 15;

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > pageHeight - 16) {
      doc.addPage();
      cursorY = 16;
    }
  };

  // Header Kop Dokumen TJBC
  doc.setFillColor(10, 25, 47);
  doc.rect(0, 0, pageWidth, 34, 'F');

  doc.setTextColor(147, 197, 253);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('PT TUNAS JAYA BERSINAR CEMERLANG — PERENCANAAN LAYANAN', margin, 12);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.text(params.serviceTitle, margin, 21);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    `Kode: ${params.referenceCode}   |   Kategori: ${params.serviceCategory}   |   Tanggal: ${params.submittedAt}`,
    margin,
    28.5
  );

  cursorY = 42;

  // Ringkasan Pengajuan
  doc.setFillColor(241, 245, 249);
  const summaryLines = doc.splitTextToSize(params.summaryText, contentWidth - 8) as string[];
  const summaryBoxH = summaryLines.length * 5 + 6;
  doc.roundedRect(margin, cursorY, contentWidth, summaryBoxH, 2, 2, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(summaryLines, margin + 4, cursorY + 6.5);
  cursorY += summaryBoxH + 7;

  const drawSectionHeading = (title: string) => {
    ensureSpace(12);
    doc.setFillColor(11, 79, 158);
    doc.rect(margin, cursorY, 3, 6.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(10, 25, 47);
    doc.text(title, margin + 6, cursorY + 5);
    cursorY += 9.5;
  };

  const drawKeyValueRows = (rows: EmailDetailRow[]) => {
    const labelColW = 54;
    const valColW = contentWidth - labelColW - 6;

    rows.forEach((row, idx) => {
      if (!row.value.trim()) return;
      const valLines = doc.splitTextToSize(row.value, valColW) as string[];
      const rowHeight = Math.max(8, valLines.length * 4.8 + 3.5);
      ensureSpace(rowHeight + 1);

      if (idx % 2 === 0) {
        doc.setFillColor(248, 250, 252);
        doc.rect(margin, cursorY, contentWidth, rowHeight, 'F');
      }
      doc.setDrawColor(226, 232, 240);
      doc.line(margin, cursorY + rowHeight, margin + contentWidth, cursorY + rowHeight);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      doc.text(row.label.toUpperCase(), margin + 3, cursorY + 5.3);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(valLines, margin + labelColW + 3, cursorY + 5.3);

      cursorY += rowHeight;
    });
    cursorY += 6;
  };

  // 1. Identitas Pemesan
  drawSectionHeading('1. IDENTITAS PEMESAN');
  drawKeyValueRows([
    { label: 'Nama / Instansi', value: params.customer.name },
    { label: 'WhatsApp / Telepon', value: params.customer.phone },
    { label: 'Alamat Email', value: params.customer.email },
    { label: 'Lokasi / Alamat', value: params.customer.address },
  ]);

  // 2. Spesifikasi Perencanaan Layanan
  drawSectionHeading('2. RINCIAN PERENCANAAN LAYANAN');
  drawKeyValueRows(params.details);

  // 3. Rincian Ruangan / Area & Lampiran Gambar
  if (params.rooms.length > 0) {
    drawSectionHeading(`3. DETAIL AREA / RUANGAN & FOTO (${params.rooms.length} ITEM)`);

    params.rooms.forEach((room, index) => {
      const descText = room.description?.trim()
        ? room.description.trim()
        : 'Tidak ada catatan tambahan.';
      const descLines = doc.splitTextToSize(descText, contentWidth - 8) as string[];

      let imgRenderW = 0;
      let imgRenderH = 0;
      if (room.dataUrl && room.width && room.height) {
        const maxImgW = Math.min(125, contentWidth - 8);
        const maxImgH = 78;
        const ratio = Math.min(maxImgW / room.width, maxImgH / room.height);
        imgRenderW = Math.round(room.width * ratio);
        imgRenderH = Math.round(room.height * ratio);
      }

      const cardHeight =
        11 + descLines.length * 4.6 + (imgRenderH > 0 ? imgRenderH + 10 : 4);
      ensureSpace(cardHeight + 4);

      doc.setDrawColor(203, 213, 225);
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(margin, cursorY, contentWidth, cardHeight, 2, 2, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(11, 79, 158);
      doc.text(
        `${String(index + 1).padStart(2, '0')}. ${room.title}`,
        margin + 4,
        cursorY + 6.5
      );

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(descLines, margin + 4, cursorY + 12);

      if (room.dataUrl && imgRenderW > 0 && imgRenderH > 0) {
        const imgY = cursorY + 12 + descLines.length * 4.6 + 2;
        doc.addImage(
          room.dataUrl,
          'JPEG',
          margin + 4,
          imgY,
          imgRenderW,
          imgRenderH,
          undefined,
          'FAST'
        );
        if (room.fileName) {
          doc.setFontSize(7.5);
          doc.setTextColor(100, 116, 139);
          doc.text(`File: ${room.fileName}`, margin + 4, imgY + imgRenderH + 4);
        }
      }

      cursorY += cardHeight + 4;
    });
  }

  // Footer Nomor Halaman
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Dokumen Perencanaan Layanan TJBC • ${params.referenceCode} • Halaman ${p} dari ${totalPages}`,
      margin,
      pageHeight - 8
    );
  }

  const cleanCustomer = params.customer.name
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 28);
  const fileName = `Perencanaan_${params.referenceCode}_${cleanCustomer || 'TJBC'}.pdf`;

  const pdfBlob = doc.output('blob');
  const file = new File([pdfBlob], fileName, { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(pdfBlob);

  return { file, blobUrl, fileName };
}

export async function submitServicePlanning(
  input: ServicePlanningInput
): Promise<SubmittedPlanningResult> {
  const referenceCode = generatePlanningReferenceCode(input.serviceCodePrefix || 'SRV');
  const submittedAt = new Date().toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const compressedRooms = await prepareCompressedRooms(input.rooms);

  // Tambahkan ringkasan ruangan ke tabel email agar admin juga bisa membaca langsung di body email
  const roomEmailRows: EmailDetailRow[] = compressedRooms.map((room, idx) => ({
    label: `Area / Ruangan ${String(idx + 1).padStart(2, '0')}`,
    value: [
      room.title,
      room.description ? `Catatan: ${room.description}` : '',
      room.fileName ? `Foto: ${room.fileName} (terlampir di PDF)` : 'Tanpa foto',
    ]
      .filter(Boolean)
      .join(' — '),
  }));

  const allDetailsForEmail = [...input.details, ...roomEmailRows];

  const { file, blobUrl, fileName } = await generateServicePlanningPdf({
    referenceCode,
    submittedAt,
    serviceCategory: input.serviceCategory,
    serviceTitle: input.serviceTitle,
    summaryText: input.summaryText,
    customer: input.customer,
    details: input.details,
    rooms: compressedRooms,
  });

  const formData = new FormData();
  formData.append('referenceCode', referenceCode);
  formData.append('serviceTitle', input.serviceTitle);
  formData.append('customerName', input.customer.name.trim());
  formData.append('customerPhone', input.customer.phone.trim());
  formData.append('customerEmail', input.customer.email.trim());
  formData.append('customerAddress', input.customer.address.trim());
  formData.append('summaryText', input.summaryText);
  formData.append('detailsJson', JSON.stringify(allDetailsForEmail));
  formData.append('pdfFile', file);

  const response = await fetch('/api/public/layanan', {
    method: 'POST',
    body: formData,
  });

  const data = (await response.json()) as { error?: string };
  if (!response.ok) {
    URL.revokeObjectURL(blobUrl);
    throw new Error(
      data.error || 'Gagal mengirim dokumen perencanaan layanan ke email TJBC.'
    );
  }

  return {
    referenceCode,
    submittedAt,
    serviceCategory: input.serviceCategory,
    serviceTitle: input.serviceTitle,
    summaryText: input.summaryText,
    customer: input.customer,
    details: input.details,
    rooms: compressedRooms,
    pdfBlobUrl: blobUrl,
    pdfFileName: fileName,
  };
}
