import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { CompareWidget } from '../components/CompareWidget';
import {
  Breadcrumbs,
  Card,
  EditorialNextSteps,
  PricesCheckedChip,
  ToolAvatar,
} from '../components/ui';
import { getComparisonContent } from '../data/comparisons';
import {
  getReviewedCategories,
  getReviewedComparisonPairs,
} from '../lib/catalog';
import {
  formatUsDate,
  getLatestVerifiedDate,
  getReviewedTools,
} from '../lib/tools';

interface CompareHubPageProps {
  onNavigate?: (href: string) => void;
}

export const CompareHubPage: React.FC<CompareHubPageProps> = ({ onNavigate }) => {
  const comparisons = getReviewedComparisonPairs();
  const categories = getReviewedCategories();
  const tools = getReviewedTools();
  const latestDate = getLatestVerifiedDate();

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Compare', path: '/compare' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="space-y-3 reading-measure">
          <PricesCheckedChip date={latestDate} />
          <h1 className="type-h1">Compare AI & Productivity Software Side by Side</h1>
          <p className="type-body">
            Inspect verified US single-seat monthly pricing, annual discounts, free plans, and
            clear skip-if trade-offs across reviewed solo business tools.
          </p>
        </div>
      </header>

      <CompareWidget onNavigate={onNavigate} />

      <section aria-labelledby="all-comparisons-heading" className="space-y-6">
        <h2 id="all-comparisons-heading" className="type-h2">
          Reviewed Head-to-Head Comparisons{comparisons.length > 0 ? ` (${comparisons.length})` : ''}
        </h2>

        {comparisons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comparisons.map((pair) => {
              const detail = getComparisonContent(pair.slug);
              const headingLabel = pair.label ?? `${pair.toolA.name} vs. ${pair.toolB.name}`;
              return (
                <Card key={pair.slug} className="flex flex-col justify-between gap-5">
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <ToolAvatar name={pair.toolA.name} size="sm" />
                      <span className="text-xs font-semibold text-[var(--color-text-subtle)] shrink-0">
                        vs
                      </span>
                      <ToolAvatar name={pair.toolB.name} size="sm" />
                      <span className="font-mono text-xs text-[var(--color-text-subtle)] ml-1 truncate min-w-0">
                        {headingLabel}
                      </span>
                    </div>
                    <h3 className="type-h3 leading-snug">
                      <AppLink
                        href={`/compare/${pair.slug}`}
                        onNavigate={onNavigate}
                        className="hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                      >
                        {detail?.verdictHeadline ?? headingLabel}
                      </AppLink>
                    </h3>
                    <p className="type-small">{detail?.verdictSummary}</p>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-border)] space-y-2">
                    <p className="font-mono text-xs text-[var(--color-text-muted)] tabular-nums">
                      {pair.toolA.monthlyPrice} vs. {pair.toolB.monthlyPrice} · Last verified:{' '}
                      {formatUsDate(
                        pair.toolA.verifiedOn > pair.toolB.verifiedOn
                          ? pair.toolA.verifiedOn
                          : pair.toolB.verifiedOn
                      )}
                    </p>
                    <AppLink
                      href={`/compare/${pair.slug}`}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                    >
                      <span>Read {headingLabel} comparison</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </AppLink>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card padding="md" className="space-y-2 reading-measure">
            <h3 className="type-h3">Editorial comparisons awaiting first-hand test notes</h3>
            <p className="type-small">
              Individual comparison guides stay off public listings until real screenshots,
              first-hand pros and cons, and trial dates are added. Use the interactive comparison
              table above to inspect verified US pricing now.
            </p>
          </Card>
        )}
      </section>

      <EditorialNextSteps
        relatedHeading="Best Of Shortlists by Category"
        relatedItems={categories.map((cat) => ({
          href: `/best/${cat.slug}`,
          title: cat.headline,
          meta: `${cat.rankings.length} tools ranked`,
        }))}
        alternativesHeading="Individual Reviewed Tools"
        alternatives={tools.map((tool) => ({ tool }))}
        nextRead={{
          href: '/about#methodology',
          title: 'How SoloStack Tools Verifies Pricing & Runs Comparisons',
          summary:
            'See how we verify US pricing, avoid invented scores, and keep pages tracking-free.',
        }}
        onNavigate={onNavigate}
      />
    </article>
  );
};
