'use client';

import { useRef, useState } from 'react';
import Button from '@/components/admin/layout/Button';
import CmsStatusBanner, { type SaveFeedback } from '@/components/admin/cms/CmsStatusBanner';
import type { LandingCmsContent } from '@/lib/cms/types';

const SECTION_BUTTONS = [
  'Hero Section',
  'Visi & Misi',
  'Portofolio',
  'Kontak',
] as const;

type SectionName = (typeof SECTION_BUTTONS)[number];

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

interface LandingKontenEditorProps {
  initialData: LandingCmsContent;
  supabaseConfigured: boolean;
}

export default function LandingKontenEditor({
  initialData,
  supabaseConfigured,
}: LandingKontenEditorProps) {
  const [activeSection, setActiveSection] = useState<SectionName>('Hero Section');
  const [content, setContent] = useState<LandingCmsContent>(initialData);
  const [reviewForm, setReviewForm] = useState({
    nama: '',
    pekerjaan: '',
    instansi: '',
    review: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [feedback, setFeedback] = useState<SaveFeedback | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function persistContent(nextContent: LandingCmsContent, successMessage?: string) {
    setIsSaving(true);
    setFeedback(null);

    try {
      const response = await fetch('/api/admin/konten', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'landing', data: nextContent }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        setFeedback({
          type: 'error',
          message: result.error || 'Gagal menyimpan perubahan konten Landing Page.',
        });
        return;
      }

      setFeedback({
        type: 'success',
        message:
          successMessage ||
          'Perubahan berhasil disimpan dan halaman utama publik (/) langsung diperbarui.',
      });
    } catch {
      setFeedback({
        type: 'error',
        message: 'Tidak dapat terhubung ke server. Periksa koneksi Anda.',
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleHeroImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFeedback(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/admin/konten/upload', {
        method: 'POST',
        body: formData,
      });

      const result = (await response.json()) as { publicUrl?: string; error?: string };
      if (!response.ok || !result.publicUrl) {
        setFeedback({
          type: 'error',
          message: result.error || 'Gagal mengunggah gambar Hero.',
        });
        return;
      }

      const nextContent: LandingCmsContent = {
        ...content,
        hero: {
          ...content.hero,
          imageUrl: result.publicUrl,
        },
      };
      setContent(nextContent);
      await persistContent(
        nextContent,
        'Gambar Hero baru berhasil diunggah dan halaman utama publik (/) telah diperbarui.'
      );
    } catch {
      setFeedback({
        type: 'error',
        message: 'Gagal mengunggah gambar ke server.',
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }

  function handleAddMisi() {
    setContent((prev) => ({
      ...prev,
      visiMisi: {
        ...prev.visiMisi,
        misi: [...prev.visiMisi.misi, ''],
      },
    }));
  }

  function handleUpdateMisi(index: number, value: string) {
    setContent((prev) => ({
      ...prev,
      visiMisi: {
        ...prev.visiMisi,
        misi: prev.visiMisi.misi.map((item, idx) => (idx === index ? value : item)),
      },
    }));
  }

  function handleRemoveMisi(index: number) {
    setContent((prev) => ({
      ...prev,
      visiMisi: {
        ...prev.visiMisi,
        misi: prev.visiMisi.misi.filter((_, idx) => idx !== index),
      },
    }));
  }

  async function handleAddReview() {
    if (
      !reviewForm.nama.trim() ||
      !reviewForm.pekerjaan.trim() ||
      !reviewForm.instansi.trim() ||
      !reviewForm.review.trim()
    ) {
      return;
    }

    const reviews = content.portofolio.reviews;
    const nextId =
      reviews.length > 0 ? Math.max(...reviews.map((item) => item.id)) + 1 : 1;

    const nextContent: LandingCmsContent = {
      ...content,
      portofolio: {
        reviews: [
          {
            id: nextId,
            nama: reviewForm.nama.trim(),
            pekerjaan: reviewForm.pekerjaan.trim(),
            instansi: reviewForm.instansi.trim(),
            review: reviewForm.review.trim(),
          },
          ...reviews,
        ],
      },
    };

    setContent(nextContent);
    setReviewForm({
      nama: '',
      pekerjaan: '',
      instansi: '',
      review: '',
    });
    await persistContent(
      nextContent,
      'Review portofolio berhasil ditambahkan dan langsung tampil di Landing Page.'
    );
  }

  async function handleRemoveReview(id: number) {
    const nextContent: LandingCmsContent = {
      ...content,
      portofolio: {
        reviews: content.portofolio.reviews.filter((item) => item.id !== id),
      },
    };
    setContent(nextContent);
    await persistContent(nextContent, 'Review portofolio berhasil dihapus.');
  }

  const misiList = content.visiMisi.misi;
  const reviews = content.portofolio.reviews;

  return (
    <div className="space-y-6">
      <CmsStatusBanner
        supabaseConfigured={supabaseConfigured}
        feedback={feedback}
        onDismissFeedback={() => setFeedback(null)}
      />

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
                    value={content.hero.header}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, header: e.target.value },
                      }))
                    }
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
                    value={content.hero.caption}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, caption: e.target.value },
                      }))
                    }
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
                    value={content.hero.lokasi}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, lokasi: e.target.value },
                      }))
                    }
                    placeholder="Masukkan lokasi operasional"
                    className={fieldInputClass}
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => persistContent(content)}
                  className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </div>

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
                      src={content.hero.imageUrl}
                      alt="Pratinjau gambar hero saat ini"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="mt-2 font-body text-[12px] text-slate-400 dark:text-dark-on-surface-muted">
                    Format yang disarankan: JPG, PNG, atau WebP (maks. 5 MB) dengan rasio lanskap (4:3 / 16:10).
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleHeroImageUpload}
                  className="sr-only"
                />
                <button
                  type="button"
                  disabled={isUploading || isSaving}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-full bg-[#F1F5F9] hover:bg-slate-200/80 text-[#0F1420] dark:bg-dark-surface-secondary dark:hover:bg-dark-border dark:text-dark-on-surface font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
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
                  <span>{isUploading ? 'Mengunggah...' : 'Upload Gambar'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeSection === 'Visi & Misi' && (
        <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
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
                    value={content.visiMisi.visi}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        visiMisi: { ...prev.visiMisi, visi: e.target.value },
                      }))
                    }
                    placeholder="Masukkan pernyataan visi perusahaan"
                    className={`${fieldInputClass} resize-y min-h-[180px] leading-relaxed`}
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => persistContent(content)}
                  className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </div>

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
          <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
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
                    disabled={isSaving}
                    onClick={handleAddReview}
                    className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
                  >
                    {isSaving ? 'Menyimpan...' : 'Tambahkan'}
                  </button>
                </div>
              </div>
            </div>
          </section>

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
                        disabled={isSaving}
                        onClick={() => handleRemoveReview(item.id)}
                        className="inline-flex items-center justify-center h-8 px-5 rounded-full bg-white dark:bg-dark-surface-card border border-slate-200/85 dark:border-dark-border text-slate-600 dark:text-dark-on-surface-muted hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:hover:border-red-500/40 dark:hover:bg-red-950/30 dark:hover:text-red-400 font-label font-semibold text-[12px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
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
                    value={content.kontak.email}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        kontak: { ...prev.kontak, email: e.target.value },
                      }))
                    }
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
                    value={content.kontak.telepon}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        kontak: { ...prev.kontak, telepon: e.target.value },
                      }))
                    }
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
                    value={content.kontak.whatsapp}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        kontak: { ...prev.kontak, whatsapp: e.target.value },
                      }))
                    }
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
                    value={content.kontak.lokasi}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        kontak: { ...prev.kontak, lokasi: e.target.value },
                      }))
                    }
                    placeholder="Masukkan alamat lengkap kantor"
                    className={`${fieldInputClass} resize-none leading-relaxed`}
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => persistContent(content)}
                  className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-200/75 dark:border-dark-border lg:pt-0 lg:mt-0 lg:border-t-0 lg:pl-8 space-y-5">
              <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                Jam Operasional
              </h3>

              <div className="space-y-4">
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
                        value={content.kontak.jamOperasional.weekdaysBuka}
                        onChange={(e) =>
                          setContent((prev) => ({
                            ...prev,
                            kontak: {
                              ...prev.kontak,
                              jamOperasional: {
                                ...prev.kontak.jamOperasional,
                                weekdaysBuka: e.target.value,
                              },
                            },
                          }))
                        }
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
                        value={content.kontak.jamOperasional.weekdaysTutup}
                        onChange={(e) =>
                          setContent((prev) => ({
                            ...prev,
                            kontak: {
                              ...prev.kontak,
                              jamOperasional: {
                                ...prev.kontak.jamOperasional,
                                weekdaysTutup: e.target.value,
                              },
                            },
                          }))
                        }
                        className={fieldInputClass}
                      />
                    </div>
                  </div>
                </div>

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
                        value={content.kontak.jamOperasional.sabtuBuka}
                        onChange={(e) =>
                          setContent((prev) => ({
                            ...prev,
                            kontak: {
                              ...prev.kontak,
                              jamOperasional: {
                                ...prev.kontak.jamOperasional,
                                sabtuBuka: e.target.value,
                              },
                            },
                          }))
                        }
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
                        value={content.kontak.jamOperasional.sabtuTutup}
                        onChange={(e) =>
                          setContent((prev) => ({
                            ...prev,
                            kontak: {
                              ...prev.kontak,
                              jamOperasional: {
                                ...prev.kontak.jamOperasional,
                                sabtuTutup: e.target.value,
                              },
                            },
                          }))
                        }
                        className={fieldInputClass}
                      />
                    </div>
                  </div>
                </div>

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
                        value={content.kontak.jamOperasional.mingguBuka}
                        onChange={(e) =>
                          setContent((prev) => ({
                            ...prev,
                            kontak: {
                              ...prev.kontak,
                              jamOperasional: {
                                ...prev.kontak.jamOperasional,
                                mingguBuka: e.target.value,
                              },
                            },
                          }))
                        }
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
                        value={content.kontak.jamOperasional.mingguTutup}
                        onChange={(e) =>
                          setContent((prev) => ({
                            ...prev,
                            kontak: {
                              ...prev.kontak,
                              jamOperasional: {
                                ...prev.kontak.jamOperasional,
                                mingguTutup: e.target.value,
                              },
                            },
                          }))
                        }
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
