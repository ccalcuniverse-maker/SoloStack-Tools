import React from 'react';
import { ChevronDown, List } from 'lucide-react';

export interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  title?: string;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  items,
  title = 'On this page',
}) => {
  if (!items.length) return null;

  return (
    <>
      {/* Collapsible on mobile */}
      <details className="lg:hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 min-h-[44px] px-4 py-2.5 text-sm font-bold text-[var(--color-text)]">
          <span className="inline-flex items-center gap-2">
            <List className="w-4 h-4 text-[var(--color-primary-text)]" aria-hidden="true" />
            <span>{title}</span>
          </span>
          <ChevronDown className="w-4 h-4 text-[var(--color-text-subtle)]" aria-hidden="true" />
        </summary>
        <nav aria-label={title} className="border-t border-[var(--color-border)] px-4 py-3">
          <ol className="space-y-1 text-sm">
            {items.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex items-center min-h-[44px] text-[var(--color-text-muted)] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  0{idx + 1}. {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>

      {/* Sticky on desktop */}
      <aside className="hidden lg:block lg:sticky lg:top-24 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <p className="text-xs font-bold text-[var(--color-text)] pb-3 border-b border-[var(--color-border)]">
          {title}
        </p>
        <nav aria-label={title} className="pt-3">
          <ol className="space-y-2.5 text-sm">
            {items.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="block text-[var(--color-text-muted)] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
                >
                  <span className="font-mono text-xs text-[var(--color-text-subtle)] mr-1.5">
                    0{idx + 1}.
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
    </>
  );
};
