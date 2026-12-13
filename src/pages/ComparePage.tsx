import React from 'react';
import { Check } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  AffiliateBar,
  Breadcrumbs,
  Button,
  Card,
  ComparisonTable,
  EditorialNextSteps,
  FAQAccordion,
  LastVerifiedChip,
  MobileStickyBar,
  PriceChip,
  PricesCheckedChip,
  ProsCons,
  TableOfContents,
  TestingNotes,
  ToolAvatar,
  type ComparisonTableColumn,
  type ComparisonTableRow,
  type TocItem,
} from '../components/ui';
import { getComparisonContent } from '../data/comparisons';
import {
  getReviewedAlternativesForTool,
  getReviewedComparisonPairs,
  getToolBuyerLabel,
  isComparisonUrlReviewed,
} from '../lib/catalog';
import {
  formatUsDate,
  parseCompareSlug,
} from '../lib/tools';

interface ComparePageProps {
  compareSlug: string;
  onNavigate?: (href: string) => void;
}

export const ComparePage: React.FC<ComparePageProps> = ({ compareSlug, onNavigate }) => {
  const parsed = parseCompareSlug(compareSlug);
  if (!parsed) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-4">
        <h1 className="type-h1">Comparison not found</h1>
        <p className="type-body">
          We could not match those two tools in our verified catalog.
        </p>
        <Button variant="primary" href="/" onNavigate={onNavigate}>
          Return to home
        </Button>
      </div>
    );
  }

  const { toolA, toolB, canonicalSlug, label } = parsed;
  const content = getComparisonContent(canonicalSlug);
  const verifiedOn =
    toolA.verifiedOn > toolB.verifiedOn ? toolA.verifiedOn : toolB.verifiedOn;
  const displayName = label ?? `${toolA.name} vs. ${toolB.name}`;

  const reviewedComparisons = getReviewedComparisonPairs().filter(
    (p) => p.slug !== canonicalSlug
  );
  const otherTools = getReviewedAlternativesForTool(toolA.slug).filter(
    (t) => t.slug !== toolB.slug
  );
  const topPickColumns = [toolA, toolB, ...otherTools.slice(0, 1)];

  const tocItems: TocItem[] = [
    { id: 'verdict-box', label: 'Verdict & who should skip' },
    { id: 'top-picks-table', label: 'Our top picks' },
    { id: 'full-comparison-table', label: 'Full comparison table' },
    { id: 'pros-cons', label: 'Pros and cons' },
    ...(content && content.decisionFactors.length > 0
      ? [{ id: 'decision-factors', label: 'Key decision factors' }]
      : []),
    { id: 'testing-notes', label: 'Our testing notes' },
    ...(content && content.faqs.length > 0
      ? [{ id: 'faq-accordion-heading', label: 'FAQ' }]
      : []),
    { id: 'related-module', label: 'Related & alternatives' },
    { id: 'final-buy-block', label: 'Official vendor stores' },
  ];

  const fullColumns: ComparisonTableColumn[] = [
    {
      key: toolA.slug,
      label: (
        <AppLink
          href={`/tools/${toolA.slug}`}
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2.5 hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
        >
          <ToolAvatar name={toolA.name} size="sm" />
          <span>{toolA.name}</span>
        </AppLink>
      ),
    },
    {
      key: toolB.slug,
      label: (
        <AppLink
          href={`/tools/${toolB.slug}`}
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2.5 hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
        >
          <ToolAvatar name={toolB.name} size="sm" />
          <span>{toolB.name}</span>
        </AppLink>
      ),
    },
  ];

  const fullRows: ComparisonTableRow[] = [
    {
      id: 'monthly-price',
      label: 'Monthly pricing',
      cells: [
        <div key="a" className="space-y-1.5">
          <PriceChip price={toolA.monthlyPrice} />
          <div>
            <LastVerifiedChip date={toolA.verifiedOn} />
          </div>
        </div>,
        <div key="b" className="space-y-1.5">
          <PriceChip price={toolB.monthlyPrice} />
          <div>
            <LastVerifiedChip date={toolB.verifiedOn} />
          </div>
        </div>,
      ],
    },
    {
      id: 'annual-price',
      label: 'Annual billing',
      cells: [
        <div key="a" className="space-y-1">
          <p className="font-mono text-[13px] font-medium text-[var(--color-text)] tabular-nums">
            {toolA.annualPrice}
          </p>
          <LastVerifiedChip date={toolA.verifiedOn} />
        </div>,
        <div key="b" className="space-y-1">
          <p className="font-mono text-[13px] font-medium text-[var(--color-text)] tabular-nums">
            {toolB.annualPrice}
          </p>
          <LastVerifiedChip date={toolB.verifiedOn} />
        </div>,
      ],
    },
    {
      id: 'free-plan',
      label: 'Free plan / trial',
      cells: [toolA.freePlan, toolB.freePlan],
    },
    {
      id: 'quotas',
      label: 'Unlisted quotas & add-ons',
      cells: ['Check vendor site', 'Check vendor site'],
    },
    {
      id: 'best-for',
      label: 'Best for',
      cells: [toolA.bestFor, toolB.bestFor],
    },
    {
      id: 'skip-if',
      label: 'Skip if',
      cells: [toolA.skipIf, toolB.skipIf],
    },
    {
      id: 'capabilities',
      label: 'Core capabilities',
      cells: [
        <ul key="a" className="space-y-1.5 text-[var(--color-text)]">
          {toolA.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check
                className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{f}</span>
            </li>
          ))}
        </ul>,
        <ul key="b" className="space-y-1.5 text-[var(--color-text)]">
          {toolB.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check
                className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{f}</span>
            </li>
          ))}
        </ul>,
      ],
    },
  ];

  const nextReadTarget = reviewedComparisons[0];

  return (
    <>
      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* 1. Breadcrumbs, H1, "Prices checked" chip, one-line affiliate disclosure (NO buttons before verdict text) */}
        <header className="space-y-4">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Compare', path: '/compare' },
              { name: displayName, path: `/compare/${canonicalSlug}` },
            ]}
            onNavigate={onNavigate}
          />

          <div className="space-y-3 reading-measure">
            <h1 className="type-h1">
              {content?.title ?? `${displayName}: Solo Business Comparison`}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <PricesCheckedChip date={verifiedOn} />
            </div>
            {content?.metaDescription && (
              <p className="type-body">{content.metaDescription}</p>
            )}
          </div>

          <AffiliateBar
            verifiedOn={verifiedOn}
            tools={topPickColumns}
            showDateChip={false}
            onNavigate={onNavigate}
          />
        </header>

        {/* 2. Verdict box: short answer, who it suits, who should skip with the reason */}
        <section id="verdict-box" aria-labelledby="verdict-heading">
          <Card padding="lg" className="space-y-5">
            <div className="space-y-2 reading-measure">
              <p className="text-xs font-bold text-[var(--color-accent-text)]">Verdict</p>
              <h2 id="verdict-heading" className="type-h2">
                {content?.verdictHeadline ?? displayName}
              </h2>
              <p className="type-body">
                {content?.verdictSummary ??
                  `Compare ${toolA.name} (${toolA.monthlyPrice}) and ${toolB.name} (${toolB.monthlyPrice}) on solo pricing and workflow fit.`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4 space-y-2">
                <h3 className="text-sm font-bold text-[var(--color-text)]">
                  Who {toolA.name} suits
                </h3>
                <p className="type-small">{content?.chooseAIf ?? toolA.bestFor}</p>
                <p className="type-small pt-1 border-t border-[var(--color-border)]">
                  <strong className="text-[var(--color-text)]">Skip {toolA.name} if:</strong>{' '}
                  {toolA.skipIf}
                </p>
              </div>

              <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4 space-y-2">
                <h3 className="text-sm font-bold text-[var(--color-text)]">
                  Who {toolB.name} suits
                </h3>
                <p className="type-small">{content?.chooseBIf ?? toolB.bestFor}</p>
                <p className="type-small pt-1 border-t border-[var(--color-border)]">
                  <strong className="text-[var(--color-text)]">Skip {toolB.name} if:</strong>{' '}
                  {toolB.skipIf}
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* 3. "Our top picks" table (up to 3 columns, buyer-type label from data, avatar, price, free plan, 1 key fact, Check price button) */}
        <section id="top-picks-table" aria-labelledby="top-picks-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 id="top-picks-heading" className="type-h2">
              Our top picks
            </h2>
            <PricesCheckedChip date={verifiedOn} />
          </div>

          <ComparisonTable
            firstColumnHeader="Compare"
            caption={`Top solo picks for ${displayName}`}
            columns={topPickColumns.map((pick) => ({
              key: pick.slug,
              minWidthClass: 'min-w-[210px]',
              label: (
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[var(--color-primary-text)]">
                    {getToolBuyerLabel(pick)}
                  </p>
                  <AppLink
                    href={`/tools/${pick.slug}`}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 text-base font-bold text-[var(--color-text)] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                  >
                    <ToolAvatar name={pick.name} size="sm" />
                    <span>{pick.name}</span>
                  </AppLink>
                </div>
              ),
            }))}
            rows={[
              {
                id: 'top-price',
                label: 'Price',
                cells: topPickColumns.map((pick) => (
                  <div key={pick.slug} className="space-y-1">
                    <PriceChip price={pick.monthlyPrice} />
                    <div>
                      <LastVerifiedChip date={pick.verifiedOn} />
                    </div>
                  </div>
                )),
              },
              {
                id: 'top-free',
                label: 'Free plan',
                cells: topPickColumns.map((pick) => pick.freePlan),
              },
              {
                id: 'top-key-fact',
                label: 'Key fact',
                cells: topPickColumns.map((pick) => pick.features[0] ?? 'Check vendor site'),
              },
              {
                id: 'top-action',
                label: 'Official link',
                cells: topPickColumns.map((pick) => (
                  <Button key={pick.slug} variant="buy" tool={pick} />
                )),
              },
            ]}
          />
        </section>

        {/* 4. Table of contents + 5-7. Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 lg:order-2">
            <TableOfContents items={tocItems} />
          </div>

          <div className="lg:col-span-9 lg:order-1 space-y-12 min-w-0">
            {/* 5a. Full comparison table */}
            <section
              id="full-comparison-table"
              aria-labelledby="full-table-heading"
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h2 id="full-table-heading" className="type-h2">
                  Full Side-by-Side Comparison Table
                </h2>
                <LastVerifiedChip date={verifiedOn} />
              </div>

              <ComparisonTable
                firstColumnHeader="Dimension"
                columns={fullColumns}
                rows={fullRows}
                caption={`${toolA.name} vs ${toolB.name} full pricing and feature comparison`}
              />
            </section>

            {/* 5b. Pros and cons */}
            <section id="pros-cons" aria-labelledby="proscons-heading" className="space-y-5">
              <h2 id="proscons-heading" className="type-h2">
                Pros and Cons
              </h2>
              <ProsCons
                items={[
                  {
                    name: toolA.name,
                    pros: toolA.pros,
                    cons: toolA.cons,
                    bestFor: toolA.bestFor,
                    skipIf: toolA.skipIf,
                  },
                  {
                    name: toolB.name,
                    pros: toolB.pros,
                    cons: toolB.cons,
                    bestFor: toolB.bestFor,
                    skipIf: toolB.skipIf,
                  },
                ]}
              />
            </section>

            {/* 5c. Page-specific sections */}
            {content && content.decisionFactors.length > 0 && (
              <section
                id="decision-factors"
                aria-labelledby="factors-heading"
                className="space-y-5"
              >
                <h2 id="factors-heading" className="type-h2">
                  Key Decision Factors for Solo Operators
                </h2>
                <div className="space-y-4">
                  {content.decisionFactors.map((df, idx) => (
                    <Card key={df.factor} padding="md" className="space-y-3">
                      <h3 className="type-h3">
                        0{idx + 1}. {df.factor}
                      </h3>
                      <p className="type-small reading-measure">{df.summary}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[var(--color-border)] text-xs">
                        <div>
                          <span className="font-semibold text-[var(--color-text)]">
                            {toolA.name}:
                          </span>{' '}
                          <span className="text-[var(--color-text-muted)]">{df.toolANote}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[var(--color-text)]">
                            {toolB.name}:
                          </span>{' '}
                          <span className="text-[var(--color-text-muted)]">{df.toolBNote}</span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* 6. Our testing notes block */}
            <TestingNotes
              subject={displayName}
              slotHint={`Upload your real screenshots from ${toolA.name} and ${toolB.name} here`}
            />

            {/* 7a. FAQ */}
            {content && content.faqs.length > 0 && <FAQAccordion items={content.faqs} />}

            {/* 7b. Related comparisons, Alternatives & Next read */}
            <EditorialNextSteps
              relatedHeading="Related Comparisons"
              relatedItems={reviewedComparisons.slice(0, 6).map((pair) => {
                const date =
                  pair.toolA.verifiedOn > pair.toolB.verifiedOn
                    ? pair.toolA.verifiedOn
                    : pair.toolB.verifiedOn;
                return {
                  href: `/compare/${pair.slug}`,
                  title: pair.label ?? `${pair.toolA.name} vs. ${pair.toolB.name}`,
                  meta: `${pair.toolA.monthlyPrice} vs. ${pair.toolB.monthlyPrice} · Last verified: ${formatUsDate(date)}`,
                };
              })}
              alternativesHeading={`Alternatives to ${toolA.name} & ${toolB.name}`}
              alternatives={otherTools.map((alt) => {
                const pairCheck = isComparisonUrlReviewed(toolA.slug, alt.slug);
                return {
                  tool: alt,
                  compareHref: pairCheck.reviewed ? pairCheck.href : undefined,
                  compareLabel: pairCheck.reviewed
                    ? `Compare ${toolA.name} vs. ${alt.name}`
                    : undefined,
                };
              })}
              nextRead={
                nextReadTarget
                  ? {
                      href: `/compare/${nextReadTarget.slug}`,
                      title:
                        nextReadTarget.label ??
                        `${nextReadTarget.toolA.name} vs. ${nextReadTarget.toolB.name}`,
                      summary: `${nextReadTarget.toolA.monthlyPrice} vs. ${nextReadTarget.toolB.monthlyPrice} — inspect single-seat pricing and solo fit.`,
                    }
                  : undefined
              }
              onNavigate={onNavigate}
            />

            {/* 7c. Final buy block */}
            <section id="final-buy-block" aria-labelledby="final-buy-heading">
              <Card padding="md" className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <h2 id="final-buy-heading" className="type-h3">
                      Check Official Vendor Pricing
                    </h2>
                    <p className="type-caption font-mono tabular-nums">
                      Confirm live single-seat billing before checkout · Prices checked:{' '}
                      {formatUsDate(verifiedOn)}
                    </p>
                  </div>
                  <PricesCheckedChip date={verifiedOn} />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-bold text-[var(--color-text)]">
                      {toolA.name}:
                    </span>
                    <Button variant="buy" tool={toolA} />
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-bold text-[var(--color-text)]">
                      {toolB.name}:
                    </span>
                    <Button
                      variant="buy"
                      tool={toolB}
                      className="!bg-[var(--color-surface)] !text-[var(--color-text)] !border !border-[var(--color-border-strong)] hover:!border-[var(--color-primary)] hover:!text-[var(--color-primary-text)]"
                    />
                  </div>
                </div>
              </Card>
            </section>
          </div>
        </div>
      </article>

      <MobileStickyBar topPick={toolA} tableHref="#top-picks-table" />
    </>
  );
};
