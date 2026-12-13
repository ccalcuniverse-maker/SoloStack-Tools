import React from 'react';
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
  VerdictBox,
  type TocItem,
} from '../components/ui';
import { getStructuredContentPages } from '../data/contentPages';
import { getReviewedComparisonPairs } from '../lib/catalog';
import { formatUsDate, getReviewedTools, getToolBySlug } from '../lib/tools';
import type { StructuredContentPage, Tool } from '../types/tools';

interface StructuredContentPageProps {
  page: StructuredContentPage;
  onNavigate?: (href: string) => void;
}

export const StructuredContentPageView: React.FC<StructuredContentPageProps> = ({
  page,
  onNavigate,
}) => {
  const allPages = getStructuredContentPages();
  const otherContentPages = allPages.filter((p) => p.path !== page.path);
  const reviewedTools = getReviewedTools();
  const reviewedComparisons = getReviewedComparisonPairs();
  const buyTools = page.buyToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is Tool => Boolean(t));

  const tocItems: TocItem[] = [
    { id: 'quick-verdict', label: 'Quick verdict' },
    { id: 'top-picks-table', label: 'Pricing & limits table' },
    { id: 'pros-cons', label: 'Pros, cons & deep dive' },
    { id: 'testing-notes', label: 'Our testing notes' },
    { id: 'related-module', label: 'Related guides & tools' },
    { id: 'faq-accordion-heading', label: 'FAQ' },
    { id: 'official-links', label: 'Official vendor stores' },
  ];

  const parentBreadcrumb =
    page.breadcrumbParent.path === '/#comparisons'
      ? { name: 'Compare', path: '/compare' }
      : page.breadcrumbParent.path === '/#categories'
        ? { name: 'Best Of', path: '/categories' }
        : page.breadcrumbParent;

  return (
    <>
      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <header className="space-y-4">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              parentBreadcrumb,
              { name: page.breadcrumbLabel, path: page.path },
            ]}
            onNavigate={onNavigate}
          />

          {/* 1. One-line affiliate disclosure + Prices checked chip */}
          <div className="flex flex-wrap items-center gap-3">
            <PricesCheckedChip date={page.verifiedOn} />
          </div>
          <AffiliateBar
            verifiedOn={page.verifiedOn}
            tools={buyTools}
            showDateChip={false}
            onNavigate={onNavigate}
          />

          <div className="pt-1 space-y-2 reading-measure">
            <h1 className="type-h1">{page.h1}</h1>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 lg:order-2">
            <TableOfContents items={tocItems} />
          </div>

          <div className="lg:col-span-9 lg:order-1 space-y-12 min-w-0">
            {/* 2. Quick verdict (who it suits, who should skip) */}
            <section id="quick-verdict" aria-labelledby="quick-verdict-heading">
              <VerdictBox
                title="Quick Verdict"
                summary={page.quickVerdict.summary}
                suits={page.quickVerdict.suits}
                skipIf={page.quickVerdict.skipIf}
              />
            </section>

            {/* 3. Pricing table: price, free plan, limits, "Last verified" date */}
            <section id="top-picks-table" aria-labelledby="pricing-table-heading" className="space-y-4">
              <h2 id="pricing-table-heading" className="type-h2">
                Pricing, Free Plan & Limits
              </h2>
              <ComparisonTable
                firstColumnHeader="Tool / Plan"
                caption={`${page.h1} pricing and limits`}
                columns={[
                  { key: 'price', label: 'Price', minWidthClass: 'min-w-[160px]' },
                  { key: 'free-plan', label: 'Free Plan / Trial', minWidthClass: 'min-w-[170px]' },
                  { key: 'limits', label: 'Limits', minWidthClass: 'min-w-[190px]' },
                  { key: 'verified', label: 'Last Verified', minWidthClass: 'min-w-[150px]' },
                ]}
                rows={page.pricingTable.map((row) => ({
                  id: row.label,
                  label: row.label,
                  cells: [
                    <PriceChip key="price" price={row.price} />,
                    row.freePlan,
                    row.limits,
                    <LastVerifiedChip key="verified" date={row.lastVerified} />,
                  ],
                }))}
              />
            </section>

            {/* 4. Pros and cons + page-specific editorial sections */}
            <section id="pros-cons" aria-labelledby="pros-cons-heading" className="space-y-6">
              <h2 id="pros-cons-heading" className="type-h2">
                Pros and Cons
              </h2>

              <ProsCons items={page.prosAndCons} />

              <div className="space-y-4 pt-2">
                {page.sections.map((section) => (
                  <Card key={section.heading} padding="md" className="space-y-3">
                    <h2 className="type-h3">{section.heading}</h2>
                    <div className="space-y-3 reading-measure">
                      {section.paragraphs.map((para) => (
                        <p key={para} className="type-body">
                          {para}
                        </p>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* 5. "Our testing notes" block with [PLACEHOLDER] slots */}
            <TestingNotes subject={page.breadcrumbLabel} slotHint={page.testingSlotHint} />

            {/* 6. Related pages, Alternatives & Next read */}
            <EditorialNextSteps
              relatedHeading="Related Guides & Comparisons"
              relatedItems={otherContentPages.map((other) => ({
                href: other.path,
                title: other.title,
              }))}
              alternativesHeading="Reviewed Tools"
              alternatives={reviewedTools.map((tool) => ({ tool }))}
              nextRead={
                reviewedComparisons[0]
                  ? {
                      href: `/compare/${reviewedComparisons[0].slug}`,
                      title:
                        reviewedComparisons[0].label ??
                        `${reviewedComparisons[0].toolA.name} vs. ${reviewedComparisons[0].toolB.name}`,
                      summary: `${reviewedComparisons[0].toolA.monthlyPrice} vs. ${reviewedComparisons[0].toolB.monthlyPrice}`,
                    }
                  : undefined
              }
              onNavigate={onNavigate}
            />

            {/* 7. FAQ (3 questions) */}
            <FAQAccordion items={page.faqs} />

            {/* 8. Buy buttons at the end only */}
            <section id="official-links" aria-labelledby="official-links-heading">
              <Card padding="md" className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <h2 id="official-links-heading" className="type-h3">
                      Official Vendor Stores
                    </h2>
                    <p className="type-caption font-mono tabular-nums">
                      Confirm live pricing and plan limits before checkout · Last verified:{' '}
                      {formatUsDate(page.verifiedOn)}
                    </p>
                  </div>
                  <PricesCheckedChip date={page.verifiedOn} />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  {buyTools.map((tool, idx) => (
                    <div key={tool.slug} className="flex items-center gap-2.5">
                      <span className="text-sm font-bold text-[var(--color-text)]">
                        {tool.name}:
                      </span>
                      <Button
                        variant="buy"
                        tool={tool}
                        className={
                          idx === 0
                            ? ''
                            : '!bg-[var(--color-surface)] !text-[var(--color-text)] !border !border-[var(--color-border-strong)] hover:!border-[var(--color-primary)] hover:!text-[var(--color-primary-text)]'
                        }
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </section>
          </div>
        </div>
      </article>

      {buyTools[0] && <MobileStickyBar topPick={buyTools[0]} tableHref="#top-picks-table" />}
    </>
  );
};
