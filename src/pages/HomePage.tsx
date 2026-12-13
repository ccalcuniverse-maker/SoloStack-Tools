import React from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  Button,
  Card,
  HeroComparisonIllustration,
  LastVerifiedChip,
  OptimizedImage,
  ToolAvatar,
} from '../components/ui';
import { getComparisonContent } from '../data/comparisons';
import {
  getReviewedCategories,
  getReviewedComparisonPairs,
} from '../lib/catalog';
import {
  formatShortUsDate,
  formatUsDate,
  getLatestVerifiedDate,
} from '../lib/tools';

interface HomePageProps {
  onNavigate?: (href: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const categories = getReviewedCategories().slice(0, 3);
  const comparisons = getReviewedComparisonPairs();
  const latestDate = getLatestVerifiedDate();

  return (
    <div className="space-y-12 sm:space-y-16 pb-8">
      {/* 1. Hero Section */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3 sm:space-y-4 min-w-0">
            <p className="text-xs font-medium text-[var(--color-text-subtle)] whitespace-nowrap">
              Prices checked: {formatShortUsDate(latestDate)}
            </p>
            <h1 className="text-[1.625rem] sm:text-4xl lg:text-[2.625rem] font-extrabold tracking-[-0.025em] leading-[1.14] text-[var(--color-text)] [text-wrap:balance]">
              Clear software comparisons for freelancers and solo businesses
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.55] text-[var(--color-text-muted)] reading-measure">
              Compare single-seat pricing, free plans, and clear trade-offs across AI writing
              tools and productivity hubs. No sign-ups, no paywalls, and no inflated scores.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button variant="primary" href="/compare" onNavigate={onNavigate}>
                <span>Compare Tools Side-by-Side</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>
              <Button variant="secondary" href="/about#methodology" onNavigate={onNavigate}>
                <span>Read our methodology</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <HeroComparisonIllustration />
          </div>
        </div>
      </section>

      {/* 2. Three Category Cards */}
      <section id="categories" className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="type-h2">Best Software by Solo Category</h2>
            <p className="type-small mt-1">
              Ranked shortlists organized around who each tool actually fits.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <LastVerifiedChip date={latestDate} />
            <AppLink
              href="/categories"
              onNavigate={onNavigate}
              className="inline-flex items-center min-h-[36px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4 whitespace-nowrap"
            >
              Browse all Best Of categories
            </AppLink>
          </div>
        </div>

        {categories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <AppLink
                key={cat.slug}
                href={`/best/${cat.slug}`}
                onNavigate={onNavigate}
                className="group min-w-0 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 hover:border-[var(--color-primary)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-xs font-bold text-[var(--color-primary-text)]">
                    0{idx + 1}. {cat.name} · {cat.rankings.length} tools ranked
                  </p>
                  <h3 className="type-h3 group-hover:text-[var(--color-primary-text)] transition-colors duration-150">
                    {cat.headline}
                  </h3>
                  <p className="type-small">{cat.intro}</p>
                </div>
                <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-sm font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary-text)]">
                  <span>View {cat.shortTitle} shortlist</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </div>
              </AppLink>
            ))}
          </div>
        ) : (
          <Card padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 reading-measure">
              <h3 className="type-h3">Category shortlists in hands-on review</h3>
              <p className="type-small">
                Ranked Best Of lists are held from public listing until first-hand testing notes
                and screenshots are complete.
              </p>
            </div>
            <Button variant="secondary" href="/categories" onNavigate={onNavigate}>
              <span>Visit Best Of hub</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
          </Card>
        )}
      </section>

      {/* 3. Popular Comparisons Grid (ONLY pages where reviewed === true) */}
      <section id="popular-comparisons" className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="type-h2">Popular comparisons</h2>
            <p className="type-small mt-1">
              Reviewed head-to-head guides built directly from verified single-seat US pricing.
            </p>
          </div>
          <AppLink
            href="/compare"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1 min-h-[36px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4 whitespace-nowrap"
          >
            <span>Open interactive comparison tool</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </AppLink>
        </div>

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
                        className="hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
                      >
                        {detail?.verdictHeadline ?? headingLabel}
                      </AppLink>
                    </h3>
                    <p className="type-small">{detail?.verdictSummary}</p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[var(--color-border)]">
                    <div className="text-xs font-mono text-[var(--color-text-muted)] space-y-1.5 tabular-nums">
                      <p>
                        <span className="font-semibold text-[var(--color-text)]">
                          {pair.toolA.name}:
                        </span>{' '}
                        {pair.toolA.monthlyPrice}{' '}
                        <span className="text-[var(--color-text-subtle)]">
                          (Last verified: {formatUsDate(pair.toolA.verifiedOn)})
                        </span>
                      </p>
                      <p>
                        <span className="font-semibold text-[var(--color-text)]">
                          {pair.toolB.name}:
                        </span>{' '}
                        {pair.toolB.monthlyPrice}{' '}
                        <span className="text-[var(--color-text-subtle)]">
                          (Last verified: {formatUsDate(pair.toolB.verifiedOn)})
                        </span>
                      </p>
                    </div>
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
          <Card padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 reading-measure">
              <h3 className="type-h3">Editorial comparisons awaiting first-hand test notes</h3>
              <p className="type-small">
                Head-to-head comparison guides stay off public listings until real screenshots,
                pros/cons, and test dates are added. You can still compare verified pricing in the
                interactive tool.
              </p>
            </div>
            <Button variant="secondary" href="/compare" onNavigate={onNavigate}>
              <span>Open Compare tool</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
          </Card>
        )}
      </section>

      {/* 4. "How we compare" section linking to Methodology */}
      <section aria-labelledby="how-we-compare-heading" className="max-w-6xl mx-auto px-4 sm:px-6">
        <Card padding="lg" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex">
            <div className="w-full h-56 lg:h-full overflow-hidden rounded-[10px] border border-[var(--color-border)]">
              <OptimizedImage
                imageKey="studio-laptops"
                alt="Two closed laptops resting side by side on a light oak table"
                width={1024}
                height={768}
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 reading-measure min-w-0">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-accent-text)]">
              <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Zero Sign-Up · Zero Tracking</span>
            </div>
            <h2 id="how-we-compare-heading" className="type-h2">
              How we compare tools for solo operators
            </h2>
            <p className="type-body">
              Most software directories lock pricing tables behind lead-capture forms or invent
              blended scores. SoloStack Tools checks public US single-seat pricing directly, marks
              unknown limits clearly, and publishes full static pages with zero tracking cookies.
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--color-text-muted)]">
              <li className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[var(--color-text)]">Verified US pricing dates:</strong>{' '}
                  every monthly, annual, and free-tier note carries an explicit verification date.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[var(--color-text)]">No invented ratings:</strong> we skip
                  arbitrary 1–100 scores and state who each tool suits and who should skip it.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[var(--color-text)]">Clearly labeled links:</strong>{' '}
                  outbound &ldquo;Check price&rdquo; buttons go straight to the vendor&apos;s
                  official site, label any active affiliate link with{' '}
                  <code className="font-mono text-xs">rel=&quot;sponsored noopener&quot;</code>,
                  never change your price, and never alter our verdicts.
                </span>
              </li>
            </ul>
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <Button variant="secondary" href="/about#methodology" onNavigate={onNavigate}>
                <span>Read our full methodology</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Button>
              <AppLink
                href="/tools"
                onNavigate={onNavigate}
                className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
              >
                Browse all reviewed tools
              </AppLink>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
};
