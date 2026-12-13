import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  Breadcrumbs,
  Card,
  EditorialNextSteps,
  LastVerifiedChip,
  OptimizedImage,
  PricesCheckedChip,
  ToolAvatar,
  type DecorativeImageKey,
} from '../components/ui';
import {
  getReviewedCategories,
  getReviewedComparisonPairs,
} from '../lib/catalog';
import {
  getLatestVerifiedDate,
  getReviewedTools,
  getToolBySlug,
} from '../lib/tools';

interface CategoryHubPageProps {
  onNavigate?: (href: string) => void;
}

const IMAGE_KEY_MAP: Record<
  string,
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

export const CategoryHubPage: React.FC<CategoryHubPageProps> = ({ onNavigate }) => {
  const categories = getReviewedCategories();
  const latestDate = getLatestVerifiedDate();
  const tools = getReviewedTools();
  const comparisons = getReviewedComparisonPairs();

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <header className="space-y-4">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Best Of', path: '/categories' },
          ]}
          onNavigate={onNavigate}
        />

        <div className="space-y-3 reading-measure">
          <PricesCheckedChip date={latestDate} />
          <h1 className="type-h1">Best Software Categories for Solo Businesses</h1>
          <p className="type-body">
            Browse ranked shortlists organized by how solo freelancers and independent operators
            work. Every shortlist reflects verified single-seat US pricing and explicit skip
            criteria—with zero pay-to-play placement.
          </p>
        </div>
      </header>

      <section aria-labelledby="category-hub-grid-heading" className="space-y-6">
        <h2 id="category-hub-grid-heading" className="type-h2">
          Ranked Shortlists{categories.length > 0 ? ` (${categories.length})` : ''}
        </h2>

        {categories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, idx) => {
              const img = IMAGE_KEY_MAP[cat.imageKey] ?? IMAGE_KEY_MAP.hero;
              return (
                <Card
                  key={cat.slug}
                  interactive
                  padding="md"
                  className="flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="h-44 overflow-hidden rounded-[10px] border border-[var(--color-border)]">
                      <OptimizedImage
                        imageKey={img.key}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        priority={idx < 2}
                        className="w-full h-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[var(--color-primary-text)]">
                        0{idx + 1}. {cat.name} · {cat.rankings.length} tools ranked
                      </p>
                      <h3 className="type-h3">
                        <AppLink
                          href={`/best/${cat.slug}`}
                          onNavigate={onNavigate}
                          className="hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
                        >
                          {cat.headline}
                        </AppLink>
                      </h3>
                      <p className="type-small">{cat.intro}</p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[var(--color-border)]">
                      <p className="text-xs font-semibold text-[var(--color-text-subtle)]">
                        Included tools
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {cat.rankings.map((r) => {
                          const tool = getToolBySlug(r.toolSlug);
                          if (!tool) return null;
                          return (
                            <span
                              key={tool.slug}
                              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2 py-1 text-xs font-semibold text-[var(--color-text)]"
                            >
                              <ToolAvatar
                                name={tool.name}
                                size="sm"
                                className="!w-5 !h-5 !text-[10px] !rounded-[4px]"
                              />
                              <span>
                                #{r.rank} {tool.name}
                              </span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2">
                    <AppLink
                      href={`/best/${cat.slug}`}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                    >
                      <span>Open {cat.shortTitle} shortlist</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </AppLink>
                    <LastVerifiedChip date={latestDate} />
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card padding="md" className="space-y-3 reading-measure">
            <h3 className="type-h3">Ranked Best Of guides are in hands-on testing</h3>
            <p className="type-small">
              Category shortlists stay off public listings until real trial notes, screenshots, and
              verified pricing checks are finished. You can compare verified USD pricing now on the
              Compare hub.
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
        relatedHeading="Explore Reviewed Head-to-Head Comparisons"
        relatedItems={comparisons.slice(0, 6).map((pair) => ({
          href: `/compare/${pair.slug}`,
          title: pair.label ?? `${pair.toolA.name} vs. ${pair.toolB.name}`,
          meta: `${pair.toolA.monthlyPrice} vs. ${pair.toolB.monthlyPrice}`,
        }))}
        alternativesHeading="Reviewed Solo Tools"
        alternatives={tools.map((tool) => ({ tool }))}
        nextRead={{
          href: '/compare',
          title: 'Interactive Side-by-Side Comparison Tool',
          summary: 'Pick any two reviewed tools to compare pricing, free plans, and workflow fit.',
        }}
        onNavigate={onNavigate}
      />
    </article>
  );
};
