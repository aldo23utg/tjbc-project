'use client';

import { useMemo, useState } from 'react';
import Button from '@/components/admin/layout/Button';

export type ServiceTabMode = 'Permintaan Layanan' | 'Kontrak Aktif';
export type ServiceRowStatus = 'Menunggu' | 'Diproses' | 'Selesai' | 'Aktif';

export interface ServiceManagementRow {
  kode: string;
  klien: string;
  lokasi: string;
  pic: string;
  tanggal: string;
  status: ServiceRowStatus;
}

interface ServiceManagementViewProps {
  serviceSlug: string;
  serviceName: string;
  permintaanRows: ServiceManagementRow[];
  kontrakRows: ServiceManagementRow[];
}

const STATUS_STYLE: Record<ServiceRowStatus, string> = {
  Menunggu: 'text-amber-700 dark:text-amber-400',
  Diproses: 'text-[#1D4ED8] dark:text-dark-accent-blue',
  Selesai: 'text-emerald-700 dark:text-emerald-400',
  Aktif: 'text-emerald-700 dark:text-emerald-400',
};

const TAB_BUTTONS: ServiceTabMode[] = ['Permintaan Layanan', 'Kontrak Aktif'];
const PAGE_NUMBERS = [1, 2, 3, 4, 5];

export default function ServiceManagementView({
  serviceSlug,
  serviceName,
  permintaanRows,
  kontrakRows,
}: ServiceManagementViewProps) {
  const [activeTab, setActiveTab] = useState<ServiceTabMode>('Permintaan Layanan');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState(1);

  const sourceRows = activeTab === 'Permintaan Layanan' ? permintaanRows : kontrakRows;
  const availableStatuses =
    activeTab === 'Permintaan Layanan'
      ? ['Menunggu', 'Diproses', 'Selesai']
      : ['Aktif', 'Selesai'];

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sourceRows.filter((row) => {
      const matchesStatus = statusFilter === 'ALL' || row.status === statusFilter;
      const matchesQuery =
        !q ||
        row.kode.toLowerCase().includes(q) ||
        row.klien.toLowerCase().includes(q) ||
        row.pic.toLowerCase().includes(q) ||
        row.lokasi.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [sourceRows, searchQuery, statusFilter]);

  function handleChangeTab(tab: ServiceTabMode) {
    setActiveTab(tab);
    setStatusFilter('ALL');
    setSearchQuery('');
    setCurrentPage(1);
  }

  function handleExportCsv() {
    const headers = ['Kode', 'Klien', 'Lokasi', 'PIC', 'Tanggal', 'Status'];
    const csvLines = [
      headers.join(','),
      ...filteredRows.map((row) =>
        [row.kode, row.klien, row.lokasi, row.pic, row.tanggal, row.status]
          .map((value) => `"${value.replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${serviceSlug}-${activeTab === 'Permintaan Layanan' ? 'permintaan' : 'kontrak'}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* 2 Button Navigasi & Button Ekspor CSV di Pojok Kanan */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {TAB_BUTTONS.map((label) => (
            <Button
              key={label}
              label={label}
              active={activeTab === label}
              onClick={() => handleChangeTab(label)}
            />
          ))}
        </div>

        <Button
          label="Ekspor CSV"
          onClick={handleExportCsv}
          leftIcon={
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          }
        />
      </div>

      {/* Kartu Tabel */}
      <section className="rounded-[28px] border border-slate-200/80 dark:border-dark-border bg-white dark:bg-dark-surface-card shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-5 sm:p-6 space-y-5">
        {/* Baris Pertama: Search Bar & 1 Filter List */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 sm:max-w-xs">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kode SRV / klien / PIC..."
              aria-label={`Cari data ${serviceName}`}
              className="w-full h-11 px-4 rounded-[14px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface text-[13.5px] text-[#0F1420] dark:text-dark-on-surface placeholder:text-slate-400 dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:border-[#0F1420] dark:focus:border-dark-primary focus:bg-white dark:focus:bg-dark-surface-card transition-colors duration-state-change"
            />
          </div>

          <div className="relative sm:w-52">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter status"
              className="w-full h-11 pl-4 pr-10 appearance-none rounded-[14px] border border-slate-200/85 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface text-[13.5px] font-medium text-[#0F1420] dark:text-dark-on-surface focus:outline-none focus:border-[#0F1420] dark:focus:border-dark-primary focus:bg-white dark:focus:bg-dark-surface-card transition-colors duration-state-change cursor-pointer"
            >
              <option value="ALL">Semua Status</option>
              {availableStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 dark:text-dark-on-surface-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>

        {/* Tabel Data */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F1F5F9] dark:bg-dark-surface-secondary">
                <th className="py-3.5 pl-5 pr-4 rounded-l-[14px] font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                  Kode
                </th>
                <th className="py-3.5 px-4 font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                  Klien
                </th>
                <th className="py-3.5 px-4 font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                  PIC
                </th>
                <th className="py-3.5 px-4 font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                  Tanggal
                </th>
                <th className="py-3.5 px-4 font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                  Status
                </th>
                <th className="py-3.5 pl-4 pr-5 rounded-r-[14px] text-right font-sans font-semibold text-[13px] text-[#0F1420] dark:text-dark-on-surface">
                  Detail
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-dark-border/70">
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 px-5 text-center font-body text-[13.5px] text-slate-500 dark:text-dark-on-surface-muted"
                  >
                    Tidak ada data yang sesuai dengan pencarian atau filter.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr
                    key={row.kode}
                    className="hover:bg-[#F8FAFC] dark:hover:bg-dark-surface/60 transition-colors duration-state-change"
                  >
                    <td className="py-4 pl-5 pr-4 align-middle">
                      <span className="font-mono text-[13px] font-medium text-[#1D4ED8] dark:text-dark-accent-blue whitespace-nowrap">
                        {row.kode}
                      </span>
                    </td>
                    <td className="py-4 px-4 align-middle">
                      <div className="flex flex-col">
                        <span className="font-sans font-semibold text-[13.5px] text-[#0F1420] dark:text-dark-on-surface">
                          {row.klien}
                        </span>
                        <span className="font-body text-[12px] text-slate-400 dark:text-dark-on-surface-muted">
                          {row.lokasi}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 align-middle font-body text-[13.5px] text-slate-600 dark:text-dark-on-surface-muted">
                      {row.pic}
                    </td>
                    <td className="py-4 px-4 align-middle font-mono text-[12.5px] text-slate-500 dark:text-dark-on-surface-muted whitespace-nowrap">
                      {row.tanggal}
                    </td>
                    <td className="py-4 px-4 align-middle">
                      <span
                        className={`font-sans font-semibold text-[13px] ${STATUS_STYLE[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-4 pl-4 pr-5 align-middle text-right">
                      <button
                        type="button"
                        className="inline-flex items-center justify-center h-8 px-4 rounded-full border border-slate-200/85 dark:border-dark-border bg-white dark:bg-dark-surface-card text-[12px] font-label font-semibold text-[#0F1420] dark:text-dark-on-surface hover:bg-[#0F1420] hover:border-[#0F1420] hover:text-white dark:hover:bg-dark-primary dark:hover:border-dark-primary transition-colors duration-state-change cursor-pointer"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pt-1 flex items-center justify-between">
          <nav
            aria-label="Navigasi halaman tabel"
            className="inline-flex items-center gap-1 p-1.5 rounded-full border border-slate-200/80 dark:border-dark-border bg-[#F8FAFC] dark:bg-dark-surface"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              aria-label="Halaman sebelumnya"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-slate-500 dark:text-dark-on-surface-muted hover:text-[#0F1420] dark:hover:text-dark-on-surface disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {PAGE_NUMBERS.map((page) => {
              const isCurrent = currentPage === page;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-sans text-[12.5px] transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#0F1420] text-white font-semibold shadow-sm dark:bg-dark-primary dark:text-white'
                      : 'bg-white dark:bg-dark-surface-card border border-slate-200/70 dark:border-dark-border text-slate-600 dark:text-dark-on-surface-muted font-medium hover:border-slate-300 dark:hover:border-dark-primary/60'
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                setCurrentPage((prev) => Math.min(PAGE_NUMBERS.length, prev + 1))
              }
              disabled={currentPage === PAGE_NUMBERS.length}
              aria-label="Halaman berikutnya"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-slate-500 dark:text-dark-on-surface-muted hover:text-[#0F1420] dark:hover:text-dark-on-surface disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </nav>
        </div>
      </section>
    </div>
  );
}
