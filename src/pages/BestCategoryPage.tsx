import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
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
  OptimizedImage,
  PriceChip,
  PricesCheckedChip,
  ProsCons,
  TableOfContents,
  TestingNotes,
  ToolAvatar,
  type DecorativeImageKey,
  type TocItem,
} from '../components/ui';
import { getCategoryBySlug } from '../data/categories';
import {
  getReviewedCategories,
  getReviewedComparisonPairs,
} from '../lib/catalog';
import {
  formatUsDate,
  getLatestVerifiedDate,
  getReviewedTools,
  getToolBySlug,
} from '../lib/tools';
import type { Tool } from '../types/tools';

interface BestCategoryPageProps {
  categorySlug: string;
  onNavigate?: (href: string) => void;
}

const IMAGE_MAP: Record<
  'writing' | 'ops' | 'bench' | 'hero',
  { key: DecorativeImageKey; alt: string; width: number; height: number }
> = {
  writing: {
    key: 'writing-desk',
    alt: 'Overhead view of a laptop, notebook, pen, and coffee cup on a gray surface',
    width: 1024,
    height: 768,
  },
  ops: {
    key: 'ops-desk',
    alt: 'Desk with an ultrawide computer monitor, keyboard, and small indoor plant',
    width: 1024,
    height: 768,
  },
  bench: {
    key: 'studio-laptops',
    alt: 'Two closed laptops resting side by side on a wooden desk',
    width: 1024,
    height: 768,
  },
  hero: {
    key: 'hero-workspace',
    alt: 'Sunlit wooden desk with closed laptop and open paper notebook',
    width: 1280,
    height: 720,
  },
};

export const BestCategoryPage: React.FC<BestCategoryPageProps> = ({
  categorySlug,
  onNavigate,
}) => {
  const category = getCategoryBySlug(categorySlug);
  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-4">
        <h1 className="type-h1">Category not found</h1>
        <p className="type-body">We do not have a ranked list for that category yet.</p>
        <Button variant="primary" href="/categories" onNavigate={onNavigate}>
          Browse all categories
        </Button>
      </div>
    );
  }

  const latestDate = getLatestVerifiedDate();
  const img = IMAGE_MAP[category.imageKey];
  const rankedPairs = category.rankings
    .map((entry) => {
      const tool = getToolBySlug(entry.toolSlug);
      return tool ? { entry, tool } : null;
    })
    .filter((item): item is { entry: (typeof category.rankings)[number]; tool: Tool } =>
      Boolean(item)
    );

  const relevantComparisons = getReviewedComparisonPairs().filter((pair) =>
    category.rankings.some(
      (r) => r.toolSlug === pair.toolA.slug || r.toolSlug === pair.toolB.slug
    )
  );
  const rankedSlugs = new Set(rankedPairs.map((p) => p.tool.slug));
  const alternativeTools = getReviewedTools().filter((t) => !rankedSlugs.has(t.slug));
  const otherCategories = getReviewedCategories().filter((c) => c.slug !== category.slug);
  const topPick = rankedPairs[0]?.tool;

  const tocItems: TocItem[] = [
    { id: 'top-picks-table', label: 'Summary table of ranked picks' },
    { id: 'ranked-picks', label: 'Detailed pick breakdowns' },
    { id: 'buying-criteria', label: 'Evaluation & methodology' },
    { id: 'testing-notes', label: 'Our testing notes' },
    ...(category.faqs.length > 0
      ? [{ id: 'faq-accordion-heading', label: 'FAQ' }]
      : []),
    { id: 'related-module', label: 'Related & alternatives' },
  ];

  return (
    <>
      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <header className="space-y-4">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Best Of', path: '/categories' },
              { name: category.shortTitle, path: `/best/${category.slug}` },
            ]}
            onNavigate={onNavigate}
          />

          <Card padding="lg" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-3 reading-measure">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-bold text-[var(--color-primary-text)]">
                  {category.name}
                </p>
                <PricesCheckedChip date={latestDate} />
              </div>
              <h1 className="type-h1">{category.headline}</h1>
              <p className="type-body">{category.intro}</p>
            </div>
            <div className="lg:col-span-5 flex">
              <div className="w-full h-52 lg:h-full overflow-hidden rounded-[10px] border border-[var(--color-border)]">
                <OptimizedImage
                  imageKey={img.key}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  priority={true}
                  className="w-full h-full"
                />
              </div>
            </div>
          </Card>

          <AffiliateBar
            verifiedOn={latestDate}
            tools={rankedPairs.map((p) => p.tool)}
            showDateChip={false}
            onNavigate={onNavigate}
          />
        </header>

        {/* Summary table with ranked picks and "best for" labels at the top */}
        <section id="top-picks-table" aria-labelledby="summary-table-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 id="summary-table-heading" className="type-h2">
              Ranked Picks Summary
            </h2>
            <LastVerifiedChip date={latestDate} />
          </div>

          <ComparisonTable
            firstColumnHeader="Pick"
            caption={`Ranked shortlist for ${category.shortTitle}`}
            columns={[
              { key: 'best-for', label: 'Best for', minWidthClass: 'min-w-[200px]' },
              { key: 'price', label: 'Price', minWidthClass: 'min-w-[180px]' },
              { key: 'free-plan', label: 'Free plan / trial', minWidthClass: 'min-w-[180px]' },
              { key: 'action', label: 'Official link', minWidthClass: 'min-w-[150px]' },
            ]}
            rows={rankedPairs.map(({ entry, tool }) => ({
              id: tool.slug,
              label: `#${entry.rank} ${tool.name}`,
              cells: [
                <span key="best" className="font-semibold text-[var(--color-text)]">
                  {entry.bestForLabel}
                </span>,
                <div key="price" className="space-y-1">
                  <PriceChip price={tool.monthlyPrice} />
                  <div>
                    <LastVerifiedChip date={tool.verifiedOn} />
                  </div>
                </div>,
                tool.freePlan,
                <Button key="btn" variant="buy" tool={tool} />,
              ],
            }))}
          />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 lg:order-2">
            <TableOfContents items={tocItems} />
          </div>

          <div className="lg:col-span-9 lg:order-1 space-y-12 min-w-0">
            {/* One section per pick with pros/cons and a Check price button */}
            <section id="ranked-picks" aria-labelledby="ranked-picks-heading" className="space-y-6">
              <h2 id="ranked-picks-heading" className="type-h2">
                Detailed Breakdown by Ranked Pick
              </h2>

              <div className="space-y-6">
                {rankedPairs.map(({ entry, tool }) => (
                  <section key={tool.slug} aria-labelledby={`pick-${tool.slug}-heading`}>
                    <Card padding="lg" className="space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[var(--color-border)]">
                        <div className="flex items-start gap-3.5">
                          <ToolAvatar name={tool.name} size="md" />
                          <div className="space-y-1.5">
                            <p className="text-xs font-bold text-[var(--color-primary-text)]">
                              0{entry.rank}. {entry.bestForLabel}
                            </p>
                            <h3 id={`pick-${tool.slug}-heading`} className="type-h3 text-xl">
                              <AppLink
                                href={`/tools/${tool.slug}`}
                                onNavigate={onNavigate}
                                className="hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
                              >
                                {tool.name}
                              </AppLink>
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              <PriceChip price={tool.pricingSummary} />
                              <LastVerifiedChip date={tool.verifiedOn} />
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0">
                          <Button variant="buy" tool={tool} />
                        </div>
                      </div>

                      <p className="type-body reading-measure">{entry.rationale}</p>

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

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--color-border)] text-sm font-semibold">
                        <AppLink
                          href={`/tools/${tool.slug}`}
                          onNavigate={onNavigate}
                          className="inline-flex items-center gap-1.5 min-h-[44px] text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                        >
                          <span>Read full {tool.name} review & pricing</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </AppLink>
                      </div>
                    </Card>
                  </section>
                ))}
              </div>
            </section>

            {/* Methodology & Buying Criteria */}
            <section id="buying-criteria" aria-labelledby="criteria-heading">
              <Card padding="md" className="space-y-4">
                <h2 id="criteria-heading" className="type-h2">
                  How We Ranked {category.shortTitle}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[var(--color-text)]">
                  {category.buyingCriteria.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-[var(--color-border)]">
                  <AppLink
                    href="/about#methodology"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                  >
                    <span>Read our full evaluation and pricing verification methodology</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </AppLink>
                </div>
              </Card>
            </section>

            {/* Testing notes */}
            <TestingNotes
              subject={category.shortTitle}
              slotHint={`Placeholder for your real screenshots across ${category.shortTitle}`}
            />

            {/* FAQ */}
            {category.faqs.length > 0 && (
              <FAQAccordion items={category.faqs} heading="Frequently Asked Questions" />
            )}

            {/* Related, Alternatives & Next Read */}
            <EditorialNextSteps
              relatedHeading="Head-to-Head Comparisons in This Category"
              relatedItems={relevantComparisons.slice(0, 6).map((pair) => ({
                href: `/compare/${pair.slug}`,
                title: pair.label ?? `${pair.toolA.name} vs. ${pair.toolB.name}`,
                meta: `${pair.toolA.monthlyPrice} vs. ${pair.toolB.monthlyPrice} · Last verified: ${formatUsDate(pair.toolA.verifiedOn)}`,
              }))}
              alternativesHeading="Other Reviewed Solo Tools"
              alternatives={alternativeTools.map((tool) => ({ tool }))}
              nextRead={
                otherCategories[0]
                  ? {
                      href: `/best/${otherCategories[0].slug}`,
                      title: otherCategories[0].headline,
                      summary: otherCategories[0].intro,
                    }
                  : undefined
              }
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </article>

      {topPick && <MobileStickyBar topPick={topPick} tableHref="#top-picks-table" />}
    </>
  );
};
