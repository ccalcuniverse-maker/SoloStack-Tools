import React from 'react';
import { ArrowRight } from 'lucide-react';

export interface ComparisonTableColumn {
  key: string;
  label: React.ReactNode;
  minWidthClass?: string;
}

export interface ComparisonTableRow {
  id: string;
  label: string;
  cells: React.ReactNode[];
}

interface ComparisonTableProps {
  firstColumnHeader: string;
  columns: ComparisonTableColumn[];
  rows: ComparisonTableRow[];
  caption?: string;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  firstColumnHeader,
  columns,
  rows,
  caption,
}) => {
  return (
    <div className="w-full min-w-0 space-y-2">
      <div
        className="flex items-center justify-end gap-1.5 text-xs font-medium text-[var(--color-text-subtle)] md:hidden"
        aria-hidden="true"
      >
        <span>Scroll table horizontally to compare</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </div>

      <div className="w-full max-w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
              <th className="sticky left-0 z-10 bg-[var(--color-surface-subtle)] py-3.5 px-3.5 sm:px-5 font-semibold text-[var(--color-text-muted)] min-w-[120px] sm:w-44 border-r border-[var(--color-border)]">
                {firstColumnHeader}
              </th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`py-3.5 px-4 sm:px-5 font-bold text-[var(--color-text)] ${
                    col.minWidthClass ?? 'min-w-[200px]'
                  }`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {rows.map((row) => (
              <tr key={row.id}>
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-[var(--color-surface)] py-4 px-3.5 sm:px-5 font-semibold text-[var(--color-text)] align-top border-r border-[var(--color-border)]"
                >
                  {row.label}
                </th>
                {row.cells.map((cell, idx) => (
                  <td
                    key={`${row.id}-${idx}`}
                    className="py-4 px-4 sm:px-5 text-[var(--color-text-muted)] align-top"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
