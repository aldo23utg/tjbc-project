'use client';

import { useState } from 'react';
import Button from '@/components/admin/layout/Button';

const SECTION_BUTTONS = [
  'Hero Section',
  'Visi & Misi',
  'Portofolio',
  'Kontak',
] as const;

type SectionName = (typeof SECTION_BUTTONS)[number];

const CURRENT_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCO5bSaBouNWh0S-XhTY_z_8ohmsfp1xwhyOWxS3oxPCKpoQH4aIdXAhcc7gNYYCKU-mcoseKRGGdTKcTrDjoh5TSGjBeikpAOJFGoJI8SLAhF5D_PmXxrbaJ3o_xCsccxhZb1NQIGDiT8yYB8qlRdy7DcbbJ5538qptnNlafjMozRxOmuVggnn0hquJXXgWXkS4DXX_zAOnqBlKg7voI1FV7rE5NvAYsjdA_JcseXoMsKIvZDbbho';

const INITIAL_MISI_ITEMS = [
  'Menyelenggarakan layanan kebersihan dan pemeliharaan gedung berbasis prosedur operasional standar (SOP) yang terukur dan diaudit berkala.',
  'Mengembangkan kompetensi sumber daya manusia melalui pelatihan teknis berkelanjutan, pembinaan etika kerja, dan sertifikasi profesi.',
  'Menerapkan teknologi peralatan modern dan bahan pembersih ramah lingkungan demi menjaga keberlanjutan aset serta kesehatan penghuni gedung.',
  'Menjamin kepatuhan penuh terhadap regulasi ketenagakerjaan, keselamatan kerja (K3), dan hak-hak normatif seluruh personel alih daya.',
  'Membangun kemitraan jangka panjang yang transparan, responsif, dan berorientasi pada efisiensi biaya operasional klien korporasi.',
];

interface PortfolioReview {
  id: number;
  nama: string;
  pekerjaan: string;
  instansi: string;
  review: string;
}

const INITIAL_REVIEWS: PortfolioReview[] = [
  {
    id: 1,
    nama: 'Hendra Wijaya',
    pekerjaan: 'Head of General Affairs',
    instansi: 'PT Graha Sentosa Properti',
    review:
      'Kedisiplinan tim kebersihan TJBC terasa sejak bulan pertama. Audit area lobi dan ruang rapat kami selalu melampaui standar SLA tanpa perlu pengawasan berlebih dari tim internal.',
  },
  {
    id: 2,
    nama: 'Ratna Kusuma',
    pekerjaan: 'Building Manager',
    instansi: 'Menara Mandala Sudirman',
    review:
      'Area taman dan lanskap kawasan perkantoran kami jauh lebih terawat dan konsisten sepanjang musim. Penjadwalan pemangkasan dan pemupukannya sangat rapi.',
  },
  {
    id: 3,
    nama: 'Bambang Sutrisno',
    pekerjaan: 'VP Corporate Services',
    instansi: 'Bank Nusantara Karya',
    review:
      'Untuk pengadaan tenaga pengemudi eksekutif dan petugas keamanan, TJBC memberikan transparansi penuh atas kelengkapan legalitas serta pergantian personel yang cepat.',
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'RV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

const fieldLabelClass =
  'block mb-2 font-sans font-semibold text-[12.5px] text-[#0F1420] dark:text-dark-on-surface';

const fieldInputClass =
  'w-full px-4 py-3 rounded-[14px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface text-[13.5px] text-[#0F1420] dark:text-dark-on-surface placeholder:text-slate-400 dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:border-[#0F1420] dark:focus:border-dark-primary focus:bg-white dark:focus:bg-dark-surface-card transition-colors duration-state-change';

export default function AdminKontenPage() {
  const [activeSection, setActiveSection] = useState<SectionName>('Hero Section');
  const [misiList, setMisiList] = useState<string[]>(INITIAL_MISI_ITEMS);
  const [reviews, setReviews] = useState<PortfolioReview[]>(INITIAL_REVIEWS);
  const [reviewForm, setReviewForm] = useState({
    nama: '',
    pekerjaan: '',
    instansi: '',
    review: '',
  });

  function handleAddReview() {
    if (
      !reviewForm.nama.trim() ||
      !reviewForm.pekerjaan.trim() ||
      !reviewForm.instansi.trim() ||
      !reviewForm.review.trim()
    ) {
      return;
    }

    const nextId =
      reviews.length > 0 ? Math.max(...reviews.map((item) => item.id)) + 1 : 1;

    setReviews((prev) => [
      {
        id: nextId,
        nama: reviewForm.nama.trim(),
        pekerjaan: reviewForm.pekerjaan.trim(),
        instansi: reviewForm.instansi.trim(),
        review: reviewForm.review.trim(),
      },
      ...prev,
    ]);

    setReviewForm({
      nama: '',
      pekerjaan: '',
      instansi: '',
      review: '',
    });
  }

  function handleRemoveReview(id: number) {
    setReviews((prev) => prev.filter((item) => item.id !== id));
  }

  function handleAddMisi() {
    setMisiList((prev) => [...prev, '']);
  }

  function handleUpdateMisi(index: number, value: string) {
    setMisiList((prev) => prev.map((item, idx) => (idx === index ? value : item)));
  }

  function handleRemoveMisi(index: number) {
    setMisiList((prev) => prev.filter((_, idx) => idx !== index));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        {SECTION_BUTTONS.map((label) => (
          <Button
            key={label}
            label={label}
            active={activeSection === label}
            onClick={() => setActiveSection(label)}
          />
        ))}
      </div>

      {activeSection === 'Hero Section' && (
        <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
            {/* Kolom Kiri: Form Teks Hero */}
            <div className="lg:pr-8 space-y-5">
              <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                Konten Hero Section
              </h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="hero-header" className={fieldLabelClass}>
                    Header
                  </label>
                  <input
                    id="hero-header"
                    type="text"
                    defaultValue="Standar Baru Pengelolaan Fasilitas & Tenaga Alih Daya."
                    placeholder="Masukkan judul utama hero"
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label htmlFor="hero-caption" className={fieldLabelClass}>
                    Caption
                  </label>
                  <textarea
                    id="hero-caption"
                    rows={3}
                    defaultValue="Mitra korporasi dan residensial untuk General Cleaning, perawatan taman, serta Office Boy/Girl, Satpam Gada Pratama, dan Supir Perusahaan."
                    placeholder="Masukkan deskripsi singkat hero"
                    className={`${fieldInputClass} resize-none leading-relaxed`}
                  />
                </div>

                <div>
                  <label htmlFor="hero-lokasi" className={fieldLabelClass}>
                    Lokasi
                  </label>
                  <input
                    id="hero-lokasi"
                    type="text"
                    defaultValue="Surabaya"
                    placeholder="Masukkan lokasi operasional"
                    className={fieldInputClass}
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>

            {/* Kolom Kanan: Pratinjau & Upload Gambar */}
            <div className="pt-8 mt-8 border-t border-slate-200/75 dark:border-dark-border lg:pt-0 lg:mt-0 lg:border-t-0 lg:pl-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Upload Gambar
                </h3>

                <div>
                  <span className={fieldLabelClass}>Gambar Saat Ini</span>
                  <div className="relative overflow-hidden rounded-[20px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface aspect-[16/10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={CURRENT_HERO_IMAGE}
                      alt="Pratinjau gambar hero saat ini"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="mt-2 font-body text-[12px] text-slate-400 dark:text-dark-on-surface-muted">
                    Format yang disarankan: JPG, PNG, atau WebP dengan rasio lanskap (4:3 / 16:10).
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-full bg-[#F1F5F9] hover:bg-slate-200/80 text-[#0F1420] dark:bg-dark-surface-secondary dark:hover:bg-dark-border dark:text-dark-on-surface font-label font-semibold text-[13px] leading-none transition-colors duration-state-change cursor-pointer"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>Upload Gambar</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeSection === 'Visi & Misi' && (
        <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
            {/* Kolom Kiri: Visi */}
            <div className="lg:pr-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Visi Perusahaan
                </h3>

                <div>
                  <label htmlFor="visi-perusahaan" className={fieldLabelClass}>
                    Visi
                  </label>
                  <textarea
                    id="visi-perusahaan"
                    rows={7}
                    defaultValue="Menjadi mitra strategis terdepan di Indonesia dalam pengelolaan fasilitas, kebersihan profesional, dan penyediaan tenaga alih daya yang berintegritas serta berstandar internasional."
                    placeholder="Masukkan pernyataan visi perusahaan"
                    className={`${fieldInputClass} resize-y min-h-[180px] leading-relaxed`}
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>

            {/* Kolom Kanan: Misi (dinamis dapat ditambah) */}
            <div className="pt-8 mt-8 border-t border-slate-200/75 dark:border-dark-border lg:pt-0 lg:mt-0 lg:border-t-0 lg:pl-8 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Daftar Misi
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-400 dark:text-dark-on-surface-muted">
                  {String(misiList.length).padStart(2, '0')} POIN
                </span>
              </div>

              <div className="space-y-3">
                {misiList.map((misi, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`misi-item-${index}`}
                        className="font-sans font-semibold text-[12.5px] text-[#0F1420] dark:text-dark-on-surface"
                      >
                        Misi {String(index + 1).padStart(2, '0')}
                      </label>
                      {misiList.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveMisi(index)}
                          aria-label={`Hapus Misi ${index + 1}`}
                          className="font-mono text-[11px] uppercase text-slate-400 hover:text-red-500 dark:text-dark-on-surface-muted dark:hover:text-red-400 transition-colors cursor-pointer"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                    <textarea
                      id={`misi-item-${index}`}
                      rows={2}
                      value={misi}
                      onChange={(e) => handleUpdateMisi(index, e.target.value)}
                      placeholder="Tuliskan poin misi perusahaan..."
                      className={`${fieldInputClass} resize-none leading-relaxed`}
                    />
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleAddMisi}
                  className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-full bg-[#F1F5F9] hover:bg-slate-200/80 text-[#0F1420] dark:bg-dark-surface-secondary dark:hover:bg-dark-border dark:text-dark-on-surface font-label font-semibold text-[13px] leading-none transition-colors duration-state-change cursor-pointer"
                >
                  <svg
                    className="w-4 h-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  <span>Tambah Misi</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeSection === 'Portofolio' && (
        <div className="space-y-6">
          {/* Kartu Form Tambah Review */}
          <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
              {/* Kolom Kiri: Identitas Pemberi Review */}
              <div className="lg:pr-8 space-y-5">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Tambah Review Portofolio
                </h3>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="portfolio-nama" className={fieldLabelClass}>
                      Nama
                    </label>
                    <input
                      id="portfolio-nama"
                      type="text"
                      value={reviewForm.nama}
                      onChange={(e) =>
                        setReviewForm((prev) => ({ ...prev, nama: e.target.value }))
                      }
                      placeholder="Masukkan nama klien"
                      className={fieldInputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="portfolio-pekerjaan" className={fieldLabelClass}>
                      Pekerjaan
                    </label>
                    <input
                      id="portfolio-pekerjaan"
                      type="text"
                      value={reviewForm.pekerjaan}
                      onChange={(e) =>
                        setReviewForm((prev) => ({ ...prev, pekerjaan: e.target.value }))
                      }
                      placeholder="Contoh: Building Manager"
                      className={fieldInputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="portfolio-instansi" className={fieldLabelClass}>
                      Instansi
                    </label>
                    <input
                      id="portfolio-instansi"
                      type="text"
                      value={reviewForm.instansi}
                      onChange={(e) =>
                        setReviewForm((prev) => ({ ...prev, instansi: e.target.value }))
                      }
                      placeholder="Masukkan nama perusahaan atau instansi"
                      className={fieldInputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: Isi Review & Tombol Tambahkan */}
              <div className="pt-8 mt-8 border-t border-slate-200/75 dark:border-dark-border lg:pt-0 lg:mt-0 lg:border-t-0 lg:pl-8 space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                    Isi Review
                  </h3>

                  <div>
                    <label htmlFor="portfolio-review" className={fieldLabelClass}>
                      Review
                    </label>
                    <textarea
                      id="portfolio-review"
                      rows={6}
                      value={reviewForm.review}
                      onChange={(e) =>
                        setReviewForm((prev) => ({ ...prev, review: e.target.value }))
                      }
                      placeholder="Tuliskan ulasan atau testimoni dari klien..."
                      className={`${fieldInputClass} resize-none min-h-[168px] leading-relaxed`}
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleAddReview}
                    className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change cursor-pointer"
                  >
                    Tambahkan
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Daftar Review di Bawahnya */}
          <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                Daftar Review Portofolio
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-400 dark:text-dark-on-surface-muted">
                {String(reviews.length).padStart(2, '0')} REVIEW
              </span>
            </div>

            {reviews.length === 0 ? (
              <div className="rounded-[20px] border border-dashed border-slate-200 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface px-6 py-10 text-center">
                <p className="font-body text-[13.5px] text-slate-500 dark:text-dark-on-surface-muted">
                  Belum ada review yang ditambahkan. Isi form di atas lalu klik Tambahkan.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-[20px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EEF2FA] dark:bg-dark-surface-secondary font-mono font-semibold text-xs uppercase text-[#1D4ED8] dark:text-dark-accent-blue shrink-0">
                            {getInitials(item.nama)}
                          </span>
                          <div className="min-w-0">
                            <h4 className="font-sans font-semibold text-[14px] leading-tight text-[#0F1420] dark:text-dark-on-surface truncate">
                              {item.nama}
                            </h4>
                            <p className="mt-0.5 font-body text-[12px] leading-tight text-slate-500 dark:text-dark-on-surface-muted truncate">
                              {item.pekerjaan} · {item.instansi}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="font-body text-[13.5px] leading-relaxed text-slate-600 dark:text-dark-on-surface-muted">
                        &ldquo;{item.review}&rdquo;
                      </p>
                    </div>

                    <div className="pt-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleRemoveReview(item.id)}
                        className="inline-flex items-center justify-center h-8 px-5 rounded-full bg-white dark:bg-dark-surface-card border border-slate-200/85 dark:border-dark-border text-slate-600 dark:text-dark-on-surface-muted hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:hover:border-red-500/40 dark:hover:bg-red-950/30 dark:hover:text-red-400 font-label font-semibold text-[12px] leading-none transition-colors duration-state-change cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {activeSection === 'Kontak' && (
        <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
            {/* Kolom Kiri: Informasi Kontak */}
            <div className="lg:pr-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Informasi Kontak
                </h3>

                <div>
                  <label htmlFor="kontak-email" className={fieldLabelClass}>
                    Email
                  </label>
                  <input
                    id="kontak-email"
                    type="email"
                    defaultValue="info@tjbc.co.id"
                    placeholder="Masukkan alamat email kantor"
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label htmlFor="kontak-telepon" className={fieldLabelClass}>
                    Nomor Telepon Kantor
                  </label>
                  <input
                    id="kontak-telepon"
                    type="tel"
                    defaultValue="(021) 7883-4510"
                    placeholder="Masukkan nomor telepon kantor"
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label htmlFor="kontak-whatsapp" className={fieldLabelClass}>
                    WhatsApp
                  </label>
                  <input
                    id="kontak-whatsapp"
                    type="tel"
                    defaultValue="+62 812-9400-7820"
                    placeholder="Masukkan nomor WhatsApp"
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label htmlFor="kontak-lokasi" className={fieldLabelClass}>
                    Lokasi
                  </label>
                  <textarea
                    id="kontak-lokasi"
                    rows={3}
                    defaultValue="Jl. TB Simatupang Kav. 18, Gedung Graha Cemerlang Lt. 4, Cilandak, Jakarta Selatan 12430"
                    placeholder="Masukkan alamat lengkap kantor"
                    className={`${fieldInputClass} resize-none leading-relaxed`}
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>

            {/* Kolom Kanan: Jam Operasional */}
            <div className="pt-8 mt-8 border-t border-slate-200/75 dark:border-dark-border lg:pt-0 lg:mt-0 lg:border-t-0 lg:pl-8 space-y-5">
              <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                Jam Operasional
              </h3>

              <div className="space-y-4">
                {/* Weekdays */}
                <div className="rounded-[18px] border border-slate-200/80 dark:border-dark-border bg-[#F8FAFC]/70 dark:bg-dark-surface/60 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                      Weekdays
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400 dark:text-dark-on-surface-muted">
                      Senin — Jumat
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="jam-weekdays-buka" className={fieldLabelClass}>
                        Jam Buka
                      </label>
                      <input
                        id="jam-weekdays-buka"
                        type="time"
                        defaultValue="08:00"
                        className={fieldInputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="jam-weekdays-tutup" className={fieldLabelClass}>
                        Jam Tutup
                      </label>
                      <input
                        id="jam-weekdays-tutup"
                        type="time"
                        defaultValue="17:00"
                        className={fieldInputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Sabtu */}
                <div className="rounded-[18px] border border-slate-200/80 dark:border-dark-border bg-[#F8FAFC]/70 dark:bg-dark-surface/60 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                      Sabtu
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400 dark:text-dark-on-surface-muted">
                      Tim Operasional
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="jam-sabtu-buka" className={fieldLabelClass}>
                        Jam Buka
                      </label>
                      <input
                        id="jam-sabtu-buka"
                        type="time"
                        defaultValue="08:00"
                        className={fieldInputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="jam-sabtu-tutup" className={fieldLabelClass}>
                        Jam Tutup
                      </label>
                      <input
                        id="jam-sabtu-tutup"
                        type="time"
                        defaultValue="13:00"
                        className={fieldInputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Minggu */}
                <div className="rounded-[18px] border border-slate-200/80 dark:border-dark-border bg-[#F8FAFC]/70 dark:bg-dark-surface/60 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                      Minggu
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400 dark:text-dark-on-surface-muted">
                      Kosongkan jika tutup
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="jam-minggu-buka" className={fieldLabelClass}>
                        Jam Buka
                      </label>
                      <input
                        id="jam-minggu-buka"
                        type="time"
                        defaultValue=""
                        className={fieldInputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="jam-minggu-tutup" className={fieldLabelClass}>
                        Jam Tutup
                      </label>
                      <input
                        id="jam-minggu-tutup"
                        type="time"
                        defaultValue=""
                        className={fieldInputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
