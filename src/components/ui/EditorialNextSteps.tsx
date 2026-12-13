import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '../AppLink';
import { Card } from './Card';
import { ToolAvatar } from './ToolAvatar';
import type { Tool } from '../../types/tools';

export interface EditorialLinkItem {
  href: string;
  title: string;
  meta?: string;
}

interface EditorialNextStepsProps {
  relatedHeading?: string;
  relatedItems: EditorialLinkItem[];
  alternativesHeading?: string;
  alternatives?: Array<{
    tool: Tool;
    compareHref?: string;
    compareLabel?: string;
  }>;
  nextRead?: {
    href: string;
    title: string;
    summary: string;
  };
  onNavigate?: (href: string) => void;
}

export const EditorialNextSteps: React.FC<EditorialNextStepsProps> = ({
  relatedHeading = 'Related Guides & Comparisons',
  relatedItems,
  alternativesHeading = 'Alternatives to Consider',
  alternatives = [],
  nextRead,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      {/* Related */}
      {relatedItems.length > 0 && (
        <section id="related-module" aria-labelledby="related-module-heading" className="space-y-4">
          <h2 id="related-module-heading" className="type-h2">
            {relatedHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedItems.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                onNavigate={onNavigate}
                className="group min-w-0 min-h-[44px] rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5 hover:border-[var(--color-primary)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary-text)]">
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
        </section>
      )}

      {/* Alternatives */}
      {alternatives.length > 0 && (
        <section
          id="alternatives-module"
          aria-labelledby="alternatives-module-heading"
          className="space-y-4"
        >
          <h2 id="alternatives-module-heading" className="type-h2">
            {alternativesHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {alternatives.map(({ tool, compareHref, compareLabel }) => (
              <Card key={tool.slug} className="flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <ToolAvatar name={tool.name} size="sm" />
                    <h3 className="type-h4">
                      <AppLink
                        href={`/tools/${tool.slug}`}
                        onNavigate={onNavigate}
                        className="hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                      >
                        {tool.name} Review & Pricing
                      </AppLink>
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-[var(--color-text-subtle)] tabular-nums">
                    {tool.monthlyPrice}
                  </p>
                  <p className="type-small">{tool.bestFor}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--color-border)] text-xs font-semibold">
                  <AppLink
                    href={`/tools/${tool.slug}`}
                    onNavigate={onNavigate}
                    className="inline-flex items-center min-h-[36px] text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                  >
                    Read {tool.name} review
                  </AppLink>
                  {compareHref && compareLabel && (
                    <AppLink
                      href={compareHref}
                      onNavigate={onNavigate}
                      className="inline-flex items-center min-h-[36px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:underline focus-visible:underline underline-offset-4"
                    >
                      {compareLabel}
                    </AppLink>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Next read */}
      {nextRead && (
        <section id="next-read-module" aria-labelledby="next-read-heading">
          <Card padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 reading-measure">
              <p id="next-read-heading" className="text-xs font-bold text-[var(--color-accent-text)]">
                Next read
              </p>
              <h3 className="type-h3">
                <AppLink
                  href={nextRead.href}
                  onNavigate={onNavigate}
                  className="hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  {nextRead.title}
                </AppLink>
              </h3>
              <p className="type-small">{nextRead.summary}</p>
            </div>
            <AppLink
              href={nextRead.href}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] hover:underline focus-visible:underline underline-offset-4 shrink-0"
            >
              <span>Continue reading</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </AppLink>
          </Card>
        </section>
      )}
    </div>
  );
};
