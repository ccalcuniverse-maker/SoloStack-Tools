import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '../AppLink';
import { Card } from './Card';
import { ToolAvatar } from './ToolAvatar';
import type { Tool } from '../../types/tools';

export interface RelatedLinkItem {
  href: string;
  title: string;
  meta?: string;
}

interface RelatedLinksProps {
  heading: string;
  id?: string;
  items: RelatedLinkItem[];
  toolLinks?: Tool[];
  toolLinksLabel?: string;
  columns?: 2 | 3;
  onNavigate?: (href: string) => void;
}

export const RelatedLinks: React.FC<RelatedLinksProps> = ({
  heading,
  id = 'related-links',
  items,
  toolLinks,
  toolLinksLabel = 'Tool pages:',
  columns = 3,
  onNavigate,
}) => {
  const gridCols =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="space-y-4">
      <h2 id={`${id}-heading`} className="type-h2">
        {heading}
      </h2>

      {items.length > 0 && (
        <div className={`grid ${gridCols} gap-4`}>
          {items.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              onNavigate={onNavigate}
              className="group rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 hover:border-[var(--color-primary)] transition-colors duration-150 flex items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-text)] transition-colors duration-150">
                  {item.title}
                </p>
                {item.meta && (
                  <p className="font-mono text-xs text-[var(--color-text-subtle)] tabular-nums truncate">
                    {item.meta}
                  </p>
                )}
              </div>
              <ArrowRight
                className="w-4 h-4 text-[var(--color-primary-text)] shrink-0"
                aria-hidden="true"
              />
            </AppLink>
          ))}
        </div>
      )}

      {toolLinks && toolLinks.length > 0 && (
        <Card padding="sm" className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold text-[var(--color-text)]">{toolLinksLabel}</span>
          {toolLinks.map((tool) => (
            <AppLink
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary-text)] transition-colors duration-150"
            >
              <ToolAvatar name={tool.name} size="sm" className="!w-5 !h-5 !text-[10px] !rounded-[4px]" />
              <span>{tool.name}</span>
            </AppLink>
          ))}
        </Card>
      )}
    </section>
  );
};
