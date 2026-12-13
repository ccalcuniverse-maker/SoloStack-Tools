import React from 'react';
import { AppLink } from '../AppLink';
import type { BreadcrumbItem } from '../../types/tools';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate?: (href: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--color-text-subtle)]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[var(--color-border-strong)]">
                  /
                </span>
              )}
              {isLast ? (
                <span className="font-semibold text-[var(--color-text)]" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <AppLink
                  href={item.path}
                  onNavigate={onNavigate}
                  className="hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
                >
                  {item.name}
                </AppLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
