import { useState, type ReactNode } from 'react';
import { Table } from 'lucide-react';

export interface AccessibleTableColumn {
  key: string;
  label: string;
  align?: 'left' | 'right';
}

interface AccessibleChartCardProps {
  title: string;
  subtitle?: string;
  interactiveHint?: string;
  columns: AccessibleTableColumn[];
  rows: Record<string, string | number>[];
  children: ReactNode;
  className?: string;
}

export function AccessibleChartCard({
  title,
  subtitle,
  interactiveHint,
  columns,
  rows,
  children,
  className = '',
}: AccessibleChartCardProps) {
  const [showTable, setShowTable] = useState(false);

  return (
    <figure className={`portal-card rounded-2xl p-4 sm:p-5 flex flex-col ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-[var(--text-primary)]">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{subtitle}</p>
          )}
          {interactiveHint && (
            <p className="mt-1 inline-block rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-800">
              {interactiveHint}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowTable((prev) => !prev)}
          aria-expanded={showTable}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
        >
          <Table className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showTable ? 'Tabloyu Gizle' : 'Veri Tablosu'}</span>
        </button>
      </div>

      <div className="w-full min-h-[260px] flex-1">{children}</div>

      <figcaption className="sr-only">
        {title}. {subtitle ?? ''}
      </figcaption>

      {showTable && (
        <div
          className="table-scroll-region mt-4 rounded-lg border border-[var(--border-color)]"
          tabIndex={0}
          role="region"
          aria-label={`${title} veri tablosu`}
        >
          <table className="w-full border-collapse text-xs">
            <caption className="sr-only">{title} sayısal veri özeti</caption>
            <thead className="bg-[var(--bg-subtle)]">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={`border-b border-[var(--border-color)] px-3 py-2 font-semibold ${
                      col.align === 'right' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-[var(--border-color)] last:border-b-0 odd:bg-white even:bg-slate-50/50"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-3 py-1.5 ${
                        col.align === 'right' ? 'text-right tabular-nums' : 'text-left'
                      }`}
                    >
                      {row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </figure>
  );
}
