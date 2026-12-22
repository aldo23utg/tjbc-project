'use client';

import { useState } from 'react';
import Button from '@/components/admin/layout/Button';
import CmsStatusBanner, { type SaveFeedback } from '@/components/admin/cms/CmsStatusBanner';
import type { LayananCmsContent, LayananServiceOptionItem } from '@/lib/cms/types';

const SECTION_TABS = [
  'Hero & Konsultasi WA',
  'Layanan Utama & Sektor',
  'Daftar Layanan (02–07)',
] as const;

type TabName = (typeof SECTION_TABS)[number];

const fieldLabelClass =
  'block mb-2 font-sans font-semibold text-[12.5px] text-[#0F1420] dark:text-dark-on-surface';

const fieldInputClass =
  'w-full px-4 py-3 rounded-[14px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface text-[13.5px] text-[#0F1420] dark:text-dark-on-surface placeholder:text-slate-400 dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:border-[#0F1420] dark:focus:border-dark-primary focus:bg-white dark:focus:bg-dark-surface-card transition-colors duration-state-change';

interface LayananKontenEditorProps {
  initialData: LayananCmsContent;
  supabaseConfigured: boolean;
}

export default function LayananKontenEditor({
  initialData,
  supabaseConfigured,
}: LayananKontenEditorProps) {
  const [activeTab, setActiveTab] = useState<TabName>('Hero & Konsultasi WA');
  const [content, setContent] = useState<LayananCmsContent>(initialData);
  const [newSector, setNewSector] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<SaveFeedback | null>(null);

  async function persistContent(nextContent: LayananCmsContent = content) {
    setIsSaving(true);
    setFeedback(null);

    try {
      const response = await fetch('/api/admin/konten', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'layanan', data: nextContent }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        setFeedback({
          type: 'error',
          message: result.error || 'Gagal menyimpan konten halaman Layanan.',
        });
        return;
      }

      setFeedback({
        type: 'success',
        message: 'Perubahan berhasil disimpan dan halaman /layanan langsung diperbarui.',
      });
    } catch {
      setFeedback({
        type: 'error',
        message: 'Tidak dapat terhubung ke server.',
      });
    } finally {
      setIsSaving(false);
    }
  }

  function handleAddSector() {
    const trimmed = newSector.trim();
    if (!trimmed) return;
    if (content.servedSectors.includes(trimmed)) {
      setNewSector('');
      return;
    }
    setContent((prev) => ({
      ...prev,
      servedSectors: [...prev.servedSectors, trimmed],
    }));
    setNewSector('');
  }

  function handleRemoveSector(sector: string) {
    setContent((prev) => ({
      ...prev,
      servedSectors: prev.servedSectors.filter((s) => s !== sector),
    }));
  }

  function handleUpdateService(
    index: number,
    patch: Partial<LayananServiceOptionItem>
  ) {
    setContent((prev) => ({
      ...prev,
      services: prev.services.map((svc, idx) =>
        idx === index ? { ...svc, ...patch } : svc
      ),
    }));
  }

  return (
    <div className="space-y-6">
      <CmsStatusBanner
        supabaseConfigured={supabaseConfigured}
        feedback={feedback}
        onDismissFeedback={() => setFeedback(null)}
      />

      <div className="flex flex-wrap items-center gap-3">
        {SECTION_TABS.map((label) => (
          <Button
            key={label}
            label={label}
            active={activeTab === label}
            onClick={() => setActiveTab(label)}
          />
        ))}
      </div>

      {activeTab === 'Hero & Konsultasi WA' && (
        <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
            <div className="lg:pr-8 space-y-5">
              <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                Hero Halaman Layanan
              </h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="layanan-tagline" className={fieldLabelClass}>
                    Tagline Atas
                  </label>
                  <input
                    id="layanan-tagline"
                    type="text"
                    value={content.hero.tagline}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, tagline: e.target.value },
                      }))
                    }
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label htmlFor="layanan-title" className={fieldLabelClass}>
                    Judul Utama
                  </label>
                  <input
                    id="layanan-title"
                    type="text"
                    value={content.hero.title}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, title: e.target.value },
                      }))
                    }
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label htmlFor="layanan-desc" className={fieldLabelClass}>
                    Deskripsi Pengantar
                  </label>
                  <textarea
                    id="layanan-desc"
                    rows={3}
                    value={content.hero.description}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, description: e.target.value },
                      }))
                    }
                    className={`${fieldInputClass} resize-none leading-relaxed`}
                  />
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-200/75 dark:border-dark-border lg:pt-0 lg:mt-0 lg:border-t-0 lg:pl-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Pesan Custom Konsultasi WhatsApp
                </h3>

                <div>
                  <label htmlFor="layanan-wa-num" className={fieldLabelClass}>
                    Nomor WhatsApp Konsultasi
                  </label>
                  <input
                    id="layanan-wa-num"
                    type="tel"
                    value={content.whatsappNumber}
                    onChange={(e) =>
                      setContent((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                    }
                    placeholder="Contoh: 6281294007820"
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label htmlFor="layanan-wa-tpl" className={fieldLabelClass}>
                    Template Pesan Konsultasi (gunakan {'{layanan}'} untuk nama layanan otomatis)
                  </label>
                  <textarea
                    id="layanan-wa-tpl"
                    rows={4}
                    value={content.whatsappTemplate}
                    onChange={(e) =>
                      setContent((prev) => ({ ...prev, whatsappTemplate: e.target.value }))
                    }
                    className={`${fieldInputClass} resize-none leading-relaxed`}
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => persistContent()}
                  className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Layanan Utama & Sektor' && (
        <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
            <div className="lg:pr-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Kartu 01 — Layanan Cakupan Besar
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="feat-code" className={fieldLabelClass}>
                      Kode Layanan
                    </label>
                    <input
                      id="feat-code"
                      type="text"
                      value={content.featuredService.code}
                      onChange={(e) =>
                        setContent((prev) => ({
                          ...prev,
                          featuredService: { ...prev.featuredService, code: e.target.value },
                        }))
                      }
                      className={fieldInputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="feat-badge" className={fieldLabelClass}>
                      Badge
                    </label>
                    <input
                      id="feat-badge"
                      type="text"
                      value={content.featuredService.badge}
                      onChange={(e) =>
                        setContent((prev) => ({
                          ...prev,
                          featuredService: { ...prev.featuredService, badge: e.target.value },
                        }))
                      }
                      className={fieldInputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="feat-title" className={fieldLabelClass}>
                    Nama Layanan
                  </label>
                  <input
                    id="feat-title"
                    type="text"
                    value={content.featuredService.title}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        featuredService: { ...prev.featuredService, title: e.target.value },
                      }))
                    }
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label htmlFor="feat-desc" className={fieldLabelClass}>
                    Deskripsi
                  </label>
                  <textarea
                    id="feat-desc"
                    rows={3}
                    value={content.featuredService.description}
                    onChange={(e) =>
                      setContent((prev) => ({
                        ...prev,
                        featuredService: {
                          ...prev.featuredService,
                          description: e.target.value,
                        },
                      }))
                    }
                    className={`${fieldInputClass} resize-none leading-relaxed`}
                  />
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => persistContent()}
                  className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-200/75 dark:border-dark-border lg:pt-0 lg:mt-0 lg:border-t-0 lg:pl-8 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Sektor yang Dilayani
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-400 dark:text-dark-on-surface-muted">
                  {String(content.servedSectors.length).padStart(2, '0')} SEKTOR
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSector}
                  onChange={(e) => setNewSector(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSector();
                    }
                  }}
                  placeholder="Tambah nama sektor baru..."
                  className={fieldInputClass}
                />
                <button
                  type="button"
                  onClick={handleAddSector}
                  className="shrink-0 inline-flex items-center justify-center h-[46px] px-5 rounded-[14px] bg-[#F1F5F9] hover:bg-slate-200/80 text-[#0F1420] dark:bg-dark-surface-secondary dark:hover:bg-dark-border dark:text-dark-on-surface font-label font-semibold text-[13px] cursor-pointer"
                >
                  Tambah
                </button>
              </div>

              <div className="flex flex-wrap gap-2 max-h-72 overflow-y-auto pr-1">
                {content.servedSectors.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface text-[12.5px] font-label text-[#0F1420] dark:text-dark-on-surface"
                  >
                    <span>{sector}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSector(sector)}
                      aria-label={`Hapus sektor ${sector}`}
                      className="text-slate-400 hover:text-red-500 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Daftar Layanan (02–07)' && (
        <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
              Katalog Layanan Pemesanan &amp; Kontrak (02–07)
            </h3>
            <button
              type="button"
              disabled={isSaving}
              onClick={() => persistContent()}
              className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
            >
              {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {content.services.map((svc, idx) => (
              <div
                key={svc.primaryCtaHref + idx}
                className="rounded-[20px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface p-5 space-y-3"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={fieldLabelClass}>Kode</label>
                    <input
                      type="text"
                      value={svc.code}
                      onChange={(e) => handleUpdateService(idx, { code: e.target.value })}
                      className={fieldInputClass}
                    />
                  </div>
                  <div>
                    <label className={fieldLabelClass}>Badge</label>
                    <input
                      type="text"
                      value={svc.badge}
                      onChange={(e) => handleUpdateService(idx, { badge: e.target.value })}
                      className={fieldInputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={fieldLabelClass}>Nama Layanan</label>
                  <input
                    type="text"
                    value={svc.title}
                    onChange={(e) => handleUpdateService(idx, { title: e.target.value })}
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label className={fieldLabelClass}>Deskripsi</label>
                  <textarea
                    rows={3}
                    value={svc.description}
                    onChange={(e) =>
                      handleUpdateService(idx, { description: e.target.value })
                    }
                    className={`${fieldInputClass} resize-none leading-relaxed`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
