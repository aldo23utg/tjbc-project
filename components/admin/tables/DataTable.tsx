'use client';

import { useMemo, useState } from 'react';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  title: string;
  rows: T[];
  columns: DataTableColumn<T>[];
  getRowKey: (row: T) => string;
  searchPlaceholder?: string;
  filterRow?: (row: T, query: string) => boolean;
  emptyMessage?: string;
}

export default function DataTable<T>({
  title,
  rows,
  columns,
  getRowKey,
  searchPlaceholder = 'Cari data...',
  filterRow,
  emptyMessage = 'Belum ada data untuk ditampilkan.',
}: DataTableProps<T>) {
  const [query, setQuery] = useState('');

  const filteredRows = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed || !filterRow) return rows;
    return rows.filter((row) => filterRow(row, trimmed));
  }, [rows, query, filterRow]);

  return (
    <section className="rounded-sm border border-light-border dark:border-dark-border bg-light-surface-card dark:bg-dark-surface-card overflow-hidden">
      <div className="px-5 py-4 border-b border-light-border dark:border-dark-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
            {title}
          </h2>
          <span className="font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {filteredRows.length} Data
          </span>
        </div>

        {filterRow && (
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full sm:w-64 px-3 py-2 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
          />
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-border dark:border-dark-border bg-light-surface-secondary dark:bg-dark-surface-secondary">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className="px-5 py-3 font-mono text-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted whitespace-nowrap"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-light-border dark:divide-dark-border">
            {filteredRows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-10 text-center text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => (
                <tr
                  key={getRowKey(row)}
                  className="hover:bg-light-surface-secondary/50 dark:hover:bg-dark-surface-secondary/50 transition-colors duration-state-change"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-5 py-4 text-body-md text-light-on-surface dark:text-dark-on-surface align-middle"
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
