import React from 'react';
import { Check } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  AffiliateBar,
  Breadcrumbs,
  Button,
  Card,
  EditorialNextSteps,
  LastVerifiedChip,
  MobileStickyBar,
  PriceChip,
  PricesCheckedChip,
  ProsCons,
  TableOfContents,
  TestingNotes,
  ToolAvatar,
  type TocItem,
} from '../components/ui';
import { getCategoryBySlug } from '../data/categories';
import { getStructuredContentPageByPath } from '../data/contentPages';
import {
  getReviewedAlternativesForTool,
  getReviewedRelatedComparisonsForTool,
} from '../lib/catalog';
import {
  formatUsDate,
  getComparisonUrl,
  getToolBySlug,
} from '../lib/tools';

interface ToolPageProps {
  slug: string;
  onNavigate?: (href: string) => void;
}

export const ToolPage: React.FC<ToolPageProps> = ({ slug, onNavigate }) => {
  const tool = getToolBySlug(slug);
  if (!tool) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-4">
        <h1 className="type-h1">Tool not found</h1>
        <p className="type-body">
          We could not find a review for that software slug in our catalog.
        </p>
        <Button variant="primary" href="/tools" onNavigate={onNavigate}>
          Browse reviewed tools
        </Button>
      </div>
    );
  }

  const alternatives = getReviewedAlternativesForTool(tool.slug);
  const comparisons = getReviewedRelatedComparisonsForTool(tool.slug);
  const categoryLinks = tool.categories
    .map((catSlug) => getCategoryBySlug(catSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const pricingPageReviewed = Boolean(
    getStructuredContentPageByPath(`/tools/${tool.slug}/pricing`)?.reviewed
  );
  const jasperAltsReviewed = Boolean(
    getStructuredContentPageByPath('/best/cheaper-jasper-alternatives')?.reviewed
  );

  const tocItems: TocItem[] = [
    { id: 'top-picks-table', label: 'Pricing & free plan' },
    { id: 'features-pros-cons', label: 'Features, pros & cons' },
    { id: 'testing-notes', label: 'Our testing notes' },
    { id: 'related-module', label: 'Comparisons & alternatives' },
    { id: 'official-store', label: 'Official vendor store' },
  ];

  const nextCategory = categoryLinks[0];

  return (
    <>
      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <header className="space-y-4">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Tools', path: '/tools' },
              { name: tool.name, path: `/tools/${tool.slug}` },
            ]}
            onNavigate={onNavigate}
          />

          <Card padding="lg" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold text-[var(--color-primary-text)]">
                Solo Software Review
              </p>
              <PricesCheckedChip date={tool.verifiedOn} />
            </div>

            <div className="flex items-start gap-4 reading-measure">
              <ToolAvatar name={tool.name} size="lg" />
              <div className="space-y-2">
                <h1 className="type-h1">{tool.name} Review & Pricing</h1>
                <p className="type-body">{tool.tagline}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <PriceChip price={tool.pricingSummary} />
              {pricingPageReviewed && (
                <AppLink
                  href={`/tools/${tool.slug}/pricing`}
                  onNavigate={onNavigate}
                  className="text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  Read {tool.name} pricing breakdown
                </AppLink>
              )}
              {tool.slug === 'jasper' && jasperAltsReviewed && (
                <AppLink
                  href="/best/cheaper-jasper-alternatives"
                  onNavigate={onNavigate}
                  className="text-sm font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  See cheaper Jasper alternatives
                </AppLink>
              )}
            </div>
          </Card>

          <AffiliateBar
            verifiedOn={tool.verifiedOn}
            tools={[tool]}
            showDateChip={false}
            onNavigate={onNavigate}
          />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 lg:order-2">
            <TableOfContents items={tocItems} />
          </div>

          <div className="lg:col-span-9 lg:order-1 space-y-12 min-w-0">
            {/* Pricing & Free Plan Breakdown */}
            <section id="top-picks-table" aria-labelledby="pricing-heading" className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h2 id="pricing-heading" className="type-h2">
                  Pricing & Free Plan Overview
                </h2>
                <LastVerifiedChip date={tool.verifiedOn} />
              </div>

              <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden">
                <dl className="divide-y divide-[var(--color-border)] text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-5">
                    <dt className="font-semibold text-[var(--color-text-muted)]">Pricing summary</dt>
                    <dd className="sm:col-span-2 flex flex-wrap items-center gap-2">
                      <PriceChip price={tool.pricingSummary} />
                      <LastVerifiedChip date={tool.verifiedOn} />
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-5">
                    <dt className="font-semibold text-[var(--color-text-muted)]">Monthly pricing</dt>
                    <dd className="sm:col-span-2 font-mono text-[var(--color-text)] tabular-nums">
                      {tool.monthlyPrice}{' '}
                      <span className="text-xs text-[var(--color-text-subtle)]">
                        (Last verified: {formatUsDate(tool.verifiedOn)})
                      </span>
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-5">
                    <dt className="font-semibold text-[var(--color-text-muted)]">Annual billing</dt>
                    <dd className="sm:col-span-2 font-mono text-[var(--color-text)] tabular-nums">
                      {tool.annualPrice}{' '}
                      <span className="text-xs text-[var(--color-text-subtle)]">
                        (Last verified: {formatUsDate(tool.verifiedOn)})
                      </span>
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-5">
                    <dt className="font-semibold text-[var(--color-text-muted)]">
                      Free plan / trial
                    </dt>
                    <dd className="sm:col-span-2 text-[var(--color-text)]">{tool.freePlan}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-5">
                    <dt className="font-semibold text-[var(--color-text-muted)]">
                      Exact quotas & add-ons
                    </dt>
                    <dd className="sm:col-span-2 text-[var(--color-text-muted)]">
                      Check vendor site
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-5">
                    <dt className="font-semibold text-[var(--color-text-muted)]">Last verified</dt>
                    <dd className="sm:col-span-2">
                      <LastVerifiedChip date={tool.verifiedOn} />
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Key Capabilities, Pros, Cons */}
            <section
              id="features-pros-cons"
              aria-labelledby="features-proscons-heading"
              className="space-y-5"
            >
              <h2 id="features-proscons-heading" className="type-h2">
                Core Features, Pros & Solo Fit
              </h2>

              <Card padding="md" className="space-y-3">
                <h3 className="type-h3">Core Features</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[var(--color-text)]">
                  {tool.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <ProsCons
                items={[
                  {
                    name: tool.name,
                    pros: tool.pros,
                    cons: tool.cons,
                    bestFor: tool.bestFor,
                    skipIf: tool.skipIf,
                  },
                ]}
              />
            </section>

            {/* Our Testing Notes Placeholder */}
            <TestingNotes
              subject={tool.name}
              slotHint={`Placeholder for your real ${tool.name} dashboard or pricing screenshot`}
            />

            {/* Related, Alternatives & Next read */}
            <EditorialNextSteps
              relatedHeading={`${tool.name} Head-to-Head Comparisons`}
              relatedItems={comparisons.map((pair) => {
                const other = pair.toolA.slug === tool.slug ? pair.toolB : pair.toolA;
                return {
                  href: `/compare/${pair.slug}`,
                  title: pair.label ?? `${tool.name} vs. ${other.name}`,
                  meta: `${other.monthlyPrice} · Last verified: ${formatUsDate(other.verifiedOn)}`,
                };
              })}
              alternativesHeading={`Top Alternatives to ${tool.name}`}
              alternatives={alternatives.map((alt) => ({
                tool: alt,
                compareHref: comparisons.some(
                  (c) => c.toolA.slug === alt.slug || c.toolB.slug === alt.slug
                )
                  ? getComparisonUrl(tool.slug, alt.slug)
                  : undefined,
                compareLabel: `Compare vs. ${tool.name}`,
              }))}
              nextRead={
                nextCategory
                  ? {
                      href: `/best/${nextCategory.slug}`,
                      title: nextCategory.headline,
                      summary: nextCategory.intro,
                    }
                  : {
                      href: '/about#methodology',
                      title: 'SoloStack Tools Comparison Methodology',
                      summary:
                        'Learn how we check US pricing, avoid invented scores, and keep pages tracking-free.',
                    }
              }
              onNavigate={onNavigate}
            />

            {/* Official Vendor Store */}
            <section id="official-store" aria-labelledby="official-store-heading">
              <Card padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 id="official-store-heading" className="type-h3">
                    Official {tool.name} Website
                  </h2>
                  <p className="type-caption font-mono tabular-nums">
                    Confirm live plan limits and single-seat billing · Last verified:{' '}
                    {formatUsDate(tool.verifiedOn)}
                  </p>
                </div>
                <Button variant="buy" tool={tool} />
              </Card>
            </section>
          </div>
        </div>
      </article>

      <MobileStickyBar topPick={tool} tableHref="#top-picks-table" />
    </>
  );
};
