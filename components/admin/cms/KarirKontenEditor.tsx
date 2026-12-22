'use client';

import { useState } from 'react';
import Button from '@/components/admin/layout/Button';
import CmsStatusBanner, { type SaveFeedback } from '@/components/admin/cms/CmsStatusBanner';
import type { KarirCmsContent, KarirJobOpeningItem } from '@/lib/cms/types';

const SECTION_TABS = ['Hero & Jaminan', 'Lowongan Terbuka'] as const;
type TabName = (typeof SECTION_TABS)[number];

const fieldLabelClass =
  'block mb-2 font-sans font-semibold text-[12.5px] text-[#0F1420] dark:text-dark-on-surface';

const fieldInputClass =
  'w-full px-4 py-3 rounded-[14px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface text-[13.5px] text-[#0F1420] dark:text-dark-on-surface placeholder:text-slate-400 dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:border-[#0F1420] dark:focus:border-dark-primary focus:bg-white dark:focus:bg-dark-surface-card transition-colors duration-state-change';

interface KarirKontenEditorProps {
  initialData: KarirCmsContent;
  supabaseConfigured: boolean;
}

export default function KarirKontenEditor({
  initialData,
  supabaseConfigured,
}: KarirKontenEditorProps) {
  const [activeTab, setActiveTab] = useState<TabName>('Hero & Jaminan');
  const [content, setContent] = useState<KarirCmsContent>(initialData);
  const [jobForm, setJobForm] = useState({
    code: '',
    status: 'FULL-TIME',
    title: '',
    location: '',
    applyRole: '',
    description: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<SaveFeedback | null>(null);

  async function persistContent(
    nextContent: KarirCmsContent = content,
    successMessage?: string
  ) {
    setIsSaving(true);
    setFeedback(null);

    try {
      const response = await fetch('/api/admin/konten', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'karir', data: nextContent }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        setFeedback({
          type: 'error',
          message: result.error || 'Gagal menyimpan konten halaman Karir.',
        });
        return;
      }

      setFeedback({
        type: 'success',
        message:
          successMessage ||
          'Perubahan berhasil disimpan dan halaman /karir serta Landing Page langsung diperbarui.',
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

  function handleUpdateGuarantee(index: number, value: string) {
    setContent((prev) => ({
      ...prev,
      employeeGuarantees: prev.employeeGuarantees.map((item, idx) =>
        idx === index ? value : item
      ),
    }));
  }

  function handleAddGuarantee() {
    setContent((prev) => ({
      ...prev,
      employeeGuarantees: [...prev.employeeGuarantees, ''],
    }));
  }

  function handleRemoveGuarantee(index: number) {
    setContent((prev) => ({
      ...prev,
      employeeGuarantees: prev.employeeGuarantees.filter((_, idx) => idx !== index),
    }));
  }

  async function handleAddJob() {
    if (!jobForm.title.trim() || !jobForm.description.trim()) return;

    const nextId =
      content.jobOpenings.length > 0
        ? Math.max(...content.jobOpenings.map((j) => j.id)) + 1
        : 1;
    const code = jobForm.code.trim() || `KODE / POS-${String(nextId).padStart(2, '0')}`;
    const title = jobForm.title.trim();
    const applyRole = jobForm.applyRole.trim() || title;

    const newJob: KarirJobOpeningItem = {
      id: nextId,
      code,
      status: jobForm.status.trim() || 'FULL-TIME',
      title,
      location: jobForm.location.trim() || 'JAKARTA',
      description: jobForm.description.trim(),
      applyRole,
    };

    const nextContent: KarirCmsContent = {
      ...content,
      jobOpenings: [...content.jobOpenings, newJob],
    };

    setContent(nextContent);
    setJobForm({
      code: '',
      status: 'FULL-TIME',
      title: '',
      location: '',
      applyRole: '',
      description: '',
    });
    await persistContent(
      nextContent,
      'Lowongan baru berhasil ditambahkan dan langsung tampil di halaman /karir & Landing Page.'
    );
  }

  async function handleRemoveJob(id: number) {
    const nextContent: KarirCmsContent = {
      ...content,
      jobOpenings: content.jobOpenings.filter((j) => j.id !== id),
    };
    setContent(nextContent);
    await persistContent(nextContent, 'Lowongan berhasil dihapus.');
  }

  function handleUpdateJob(id: number, patch: Partial<KarirJobOpeningItem>) {
    setContent((prev) => ({
      ...prev,
      jobOpenings: prev.jobOpenings.map((j) => (j.id === id ? { ...j, ...patch } : j)),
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

      {activeTab === 'Hero & Jaminan' && (
        <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
            <div className="lg:pr-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Hero Halaman Karir
                </h3>

                <div>
                  <label htmlFor="karir-tagline" className={fieldLabelClass}>
                    Tagline
                  </label>
                  <input
                    id="karir-tagline"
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
                  <label htmlFor="karir-title" className={fieldLabelClass}>
                    Judul Utama
                  </label>
                  <input
                    id="karir-title"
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
                  <label htmlFor="karir-desc" className={fieldLabelClass}>
                    Deskripsi Pengantar
                  </label>
                  <textarea
                    id="karir-desc"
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
                  Jaminan Karyawan
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-400 dark:text-dark-on-surface-muted">
                  {String(content.employeeGuarantees.length).padStart(2, '0')} POIN
                </span>
              </div>

              <div className="space-y-3">
                {content.employeeGuarantees.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans font-semibold text-[12.5px] text-[#0F1420] dark:text-dark-on-surface">
                        Jaminan {String(idx + 1).padStart(2, '0')}
                      </span>
                      {content.employeeGuarantees.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveGuarantee(idx)}
                          className="font-mono text-[11px] uppercase text-slate-400 hover:text-red-500 cursor-pointer"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleUpdateGuarantee(idx, e.target.value)}
                      placeholder="Tuliskan poin jaminan karyawan..."
                      className={fieldInputClass}
                    />
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleAddGuarantee}
                  className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-full bg-[#F1F5F9] hover:bg-slate-200/80 text-[#0F1420] dark:bg-dark-surface-secondary dark:hover:bg-dark-border dark:text-dark-on-surface font-label font-semibold text-[13px] leading-none transition-colors duration-state-change cursor-pointer"
                >
                  + Tambah Jaminan
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'Lowongan Terbuka' && (
        <div className="space-y-6">
          <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-slate-200/75 dark:divide-dark-border">
              <div className="lg:pr-8 space-y-4">
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Tambah Lowongan Baru
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={fieldLabelClass}>Kode Posisi</label>
                    <input
                      type="text"
                      value={jobForm.code}
                      onChange={(e) =>
                        setJobForm((prev) => ({ ...prev, code: e.target.value }))
                      }
                      placeholder="Contoh: KODE / OPS-04"
                      className={fieldInputClass}
                    />
                  </div>
                  <div>
                    <label className={fieldLabelClass}>Status Kerja</label>
                    <input
                      type="text"
                      value={jobForm.status}
                      onChange={(e) =>
                        setJobForm((prev) => ({ ...prev, status: e.target.value }))
                      }
                      placeholder="FULL-TIME / KONTRAK"
                      className={fieldInputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={fieldLabelClass}>Nama Posisi</label>
                  <input
                    type="text"
                    value={jobForm.title}
                    onChange={(e) =>
                      setJobForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="Contoh: Teknisi Taman Korporat"
                    className={fieldInputClass}
                  />
                </div>

                <div>
                  <label className={fieldLabelClass}>Lokasi Penempatan</label>
                  <input
                    type="text"
                    value={jobForm.location}
                    onChange={(e) =>
                      setJobForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    placeholder="Contoh: JAKARTA SELATAN"
                    className={fieldInputClass}
                  />
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-200/75 dark:border-dark-border lg:pt-0 lg:mt-0 lg:border-t-0 lg:pl-8 space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <label className={fieldLabelClass}>
                      Label Posisi pada Form Lamaran (?posisi=)
                    </label>
                    <input
                      type="text"
                      value={jobForm.applyRole}
                      onChange={(e) =>
                        setJobForm((prev) => ({ ...prev, applyRole: e.target.value }))
                      }
                      placeholder="Contoh: Teknisi Taman Korporat (OPS-04)"
                      className={fieldInputClass}
                    />
                  </div>

                  <div>
                    <label className={fieldLabelClass}>Deskripsi &amp; Kualifikasi</label>
                    <textarea
                      rows={5}
                      value={jobForm.description}
                      onChange={(e) =>
                        setJobForm((prev) => ({ ...prev, description: e.target.value }))
                      }
                      placeholder="Tuliskan tanggung jawab utama dan syarat pelamar..."
                      className={`${fieldInputClass} resize-none leading-relaxed`}
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleAddJob}
                    className="inline-flex items-center justify-center h-10 px-7 rounded-full bg-[#0F1420] hover:bg-[#1E293B] text-white dark:bg-dark-primary dark:hover:bg-dark-accent-blue font-label font-semibold text-[13px] leading-none transition-colors duration-state-change disabled:opacity-50 cursor-pointer"
                  >
                    {isSaving ? 'Menyimpan...' : 'Tambahkan Lowongan'}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display font-bold text-[18px] leading-tight text-[#0F1420] dark:text-dark-on-surface">
                  Daftar Lowongan Aktif ({String(content.jobOpenings.length).padStart(2, '0')})
                </h3>
              </div>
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
              {content.jobOpenings.map((job) => (
                <div
                  key={job.id}
                  className="rounded-[20px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface p-5 space-y-3"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={job.code}
                      onChange={(e) => handleUpdateJob(job.id, { code: e.target.value })}
                      className={fieldInputClass}
                    />
                    <input
                      type="text"
                      value={job.status}
                      onChange={(e) => handleUpdateJob(job.id, { status: e.target.value })}
                      className={fieldInputClass}
                    />
                  </div>
                  <input
                    type="text"
                    value={job.title}
                    onChange={(e) => handleUpdateJob(job.id, { title: e.target.value })}
                    className={fieldInputClass}
                  />
                  <input
                    type="text"
                    value={job.location}
                    onChange={(e) => handleUpdateJob(job.id, { location: e.target.value })}
                    className={fieldInputClass}
                  />
                  <textarea
                    rows={3}
                    value={job.description}
                    onChange={(e) =>
                      handleUpdateJob(job.id, { description: e.target.value })
                    }
                    className={`${fieldInputClass} resize-none leading-relaxed`}
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleRemoveJob(job.id)}
                      className="inline-flex items-center justify-center h-8 px-5 rounded-full bg-white dark:bg-dark-surface-card border border-slate-200/85 dark:border-dark-border text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-600 font-label font-semibold text-[12px] cursor-pointer"
                    >
                      Hapus Lowongan
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
