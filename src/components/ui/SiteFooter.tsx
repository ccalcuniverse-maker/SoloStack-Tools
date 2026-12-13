import React from 'react';
import { AppLink } from '../AppLink';
import { getReviewedCategories, getReviewedComparisonPairs } from '../../lib/catalog';
import { getAffiliateTools, getLatestVerifiedDate, getReviewedTools } from '../../lib/tools';
import { LastVerifiedChip } from './Chips';
import { BrandLogo } from './Logo';

interface SiteFooterProps {
  onNavigate?: (href: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const latestDate = getLatestVerifiedDate();
  const tools = getReviewedTools();
  const categories = getReviewedCategories();
  const comparisons = getReviewedComparisonPairs();
  const affiliateTools = getAffiliateTools();

  return (
    <footer className="mt-16 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-24 md:pb-12 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--color-border)]">
          <AppLink
            href="/"
            onNavigate={onNavigate}
            className="inline-flex items-center focus-visible:underline underline-offset-4"
          >
            <BrandLogo size={26} className="text-base" />
          </AppLink>
          <LastVerifiedChip date={latestDate} label="Prices checked" shortDate={true} />
        </div>

        {/* Four footer link groups (< 8 links per group) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text)] mb-3">Compare</h3>
            <ul className="space-y-1.5 text-sm text-[var(--color-text-muted)]">
              <li>
                <AppLink
                  href="/compare"
                  onNavigate={onNavigate}
                  className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  All comparisons
                </AppLink>
              </li>
              {comparisons.slice(0, 6).map((pair) => (
                <li key={pair.slug}>
                  <AppLink
                    href={`/compare/${pair.slug}`}
                    onNavigate={onNavigate}
                    className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                  >
                    {pair.label ?? `${pair.toolA.name} vs. ${pair.toolB.name}`}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--color-text)] mb-3">Best Of</h3>
            <ul className="space-y-1.5 text-sm text-[var(--color-text-muted)]">
              <li>
                <AppLink
                  href="/categories"
                  onNavigate={onNavigate}
                  className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  All Best Of guides
                </AppLink>
              </li>
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <AppLink
                    href={`/best/${cat.slug}`}
                    onNavigate={onNavigate}
                    className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                  >
                    {cat.shortTitle}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--color-text)] mb-3">Tools</h3>
            <ul className="space-y-1.5 text-sm text-[var(--color-text-muted)]">
              <li>
                <AppLink
                  href="/tools"
                  onNavigate={onNavigate}
                  className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  All reviewed tools
                </AppLink>
              </li>
              {tools.slice(0, 6).map((tool) => (
                <li key={tool.slug}>
                  <AppLink
                    href={`/tools/${tool.slug}`}
                    onNavigate={onNavigate}
                    className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                  >
                    {tool.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--color-text)] mb-3">Company</h3>
            <ul className="space-y-1.5 text-sm text-[var(--color-text-muted)]">
              <li>
                <AppLink
                  href="/about"
                  onNavigate={onNavigate}
                  className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  About
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/about#methodology"
                  onNavigate={onNavigate}
                  className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  Methodology
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/affiliate-disclosure"
                  onNavigate={onNavigate}
                  className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  Affiliate Disclosure
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/privacy"
                  onNavigate={onNavigate}
                  className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  Privacy
                </AppLink>
              </li>
              <li>
                <AppLink
                  href="/terms"
                  onNavigate={onNavigate}
                  className="inline-flex items-center min-h-[36px] hover:text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
                >
                  Terms
                </AppLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--color-border)] space-y-2 type-caption">
          <p>
            {affiliateTools.length > 0
              ? 'Disclosure: if you sign up or buy through some links on this site, the company may pay us a commission. It does not change your price. You go straight to the official site, and we never collect your payment details.'
              : 'Disclosure: we currently have no active affiliate links. Outbound "Check price" links go straight to each company\u2019s official site with rel="noopener", and we never collect your payment details. If any affiliate relationship is added, it will never change your price.'}{' '}
            <AppLink
              href="/affiliate-disclosure"
              onNavigate={onNavigate}
              className="text-[var(--color-primary-text)] font-semibold hover:underline focus-visible:underline underline-offset-4"
            >
              Read affiliate disclosure
            </AppLink>
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <p>© 2026 SoloStack Tools. Written in US English for independent operators.</p>
            <p>Zero tracking cookies · All vendor trademarks belong to their respective owners.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
