import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  Breadcrumbs,
  Card,
  EditorialNextSteps,
  LastVerifiedChip,
  PriceChip,
  PricesCheckedChip,
  ToolAvatar,
} from '../components/ui';
import {
  getReviewedCategories,
  getReviewedComparisonPairs,
} from '../lib/catalog';
import {
  formatUsDate,
  getLatestVerifiedDate,
  getReviewedTools,
} from '../lib/tools';

interface ToolsHubPageProps {
  onNavigate?: (href: string) => void;
}

export const ToolsHubPage: React.FC<ToolsHubPageProps> = ({ onNavigate }) => {
  const tools = getReviewedTools();
  const comparisons = getReviewedComparisonPairs();
  const categories = getReviewedCategories();
  const latestDate = getLatestVerifiedDate();

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Tools', path: '/tools' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="space-y-3 reading-measure">
          <PricesCheckedChip date={latestDate} />
          <h1 className="type-h1">Reviewed Software for Freelancers & Solo Businesses</h1>
          <p className="type-body">
            Every reviewed tool below includes verified US monthly and annual single-seat pricing,
            free tier limits, specific pros and cons, and explicit skip criteria.
          </p>
        </div>
      </header>

      <section aria-labelledby="reviewed-tools-heading" className="space-y-6">
        <h2 id="reviewed-tools-heading" className="type-h2">
          Reviewed Tools{tools.length > 0 ? ` (${tools.length})` : ''}
        </h2>

        {tools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tools.map((tool) => (
              <Card key={tool.slug} className="flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-4">
                    <div className="flex items-center gap-3">
                      <ToolAvatar name={tool.name} size="md" />
                      <h3 className="type-h3">
                        <AppLink
                          href={`/tools/${tool.slug}`}
                          onNavigate={onNavigate}
                          className="hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                        >
                          {tool.name}
                        </AppLink>
                      </h3>
                    </div>
                    <LastVerifiedChip date={tool.verifiedOn} />
                  </div>

                  <p className="type-small">{tool.tagline}</p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <PriceChip price={tool.pricingSummary} />
                  </div>

                  <div className="space-y-1 text-sm">
                    <p className="type-small">
                      <strong className="font-semibold text-[var(--color-text)]">Best for:</strong>{' '}
                      {tool.bestFor}
                    </p>
                    <p className="type-small">
                      <strong className="font-semibold text-[var(--color-text)]">Skip if:</strong>{' '}
                      {tool.skipIf}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
                  <AppLink
                    href={`/tools/${tool.slug}`}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                  >
                    <span>Read {tool.name} review & pricing</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </AppLink>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card padding="md" className="space-y-3 reading-measure">
            <h3 className="type-h3">Individual tool reviews are in hands-on testing</h3>
            <p className="type-small">
              Tool review pages remain out of public listings until first-hand screenshots,
              hands-on pros and cons, and trial dates are complete. You can compare verified US
              pricing directly on the Compare hub.
            </p>
            <div className="pt-1">
              <AppLink
                href="/compare"
                onNavigate={onNavigate}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
              >
                <span>Open interactive pricing comparison</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </div>
          </Card>
        )}
      </section>

      <EditorialNextSteps
        relatedHeading="Popular Head-to-Head Comparisons"
        relatedItems={comparisons.slice(0, 6).map((pair) => ({
          href: `/compare/${pair.slug}`,
          title: pair.label ?? `${pair.toolA.name} vs. ${pair.toolB.name}`,
          meta: `${pair.toolA.monthlyPrice} vs. ${pair.toolB.monthlyPrice} · Last verified: ${formatUsDate(pair.toolA.verifiedOn)}`,
        }))}
        alternativesHeading="Explore by Category"
        alternatives={[]}
        nextRead={
          categories[0]
            ? {
                href: `/best/${categories[0].slug}`,
                title: categories[0].headline,
                summary: categories[0].intro,
              }
            : undefined
        }
        onNavigate={onNavigate}
      />
    </article>
  );
};
