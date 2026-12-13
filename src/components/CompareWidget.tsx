import React, { useState } from 'react';
import { ArrowLeftRight, ArrowRight, Check } from 'lucide-react';
import { AppLink } from './AppLink';
import {
  AffiliateBar,
  Button,
  Card,
  ComparisonTable,
  LastVerifiedChip,
  PriceChip,
  ToolAvatar,
  type ComparisonTableColumn,
  type ComparisonTableRow,
} from './ui';
import { isComparisonUrlReviewed } from '../lib/catalog';
import { getCatalogTools } from '../lib/tools';

interface CompareWidgetProps {
  onNavigate?: (href: string) => void;
}

export const CompareWidget: React.FC<CompareWidgetProps> = ({ onNavigate }) => {
  const tools = getCatalogTools();
  const [slugA, setSlugA] = useState<string>(tools[0]?.slug ?? 'jasper');
  const [slugB, setSlugB] = useState<string>(tools[2]?.slug ?? 'notion');

  const toolA = tools.find((t) => t.slug === slugA) ?? tools[0];
  const toolB = tools.find((t) => t.slug === slugB) ?? tools[1];

  const handleSelectA = (nextSlug: string) => {
    if (nextSlug === slugB) {
      setSlugB(slugA);
    }
    setSlugA(nextSlug);
  };

  const handleSelectB = (nextSlug: string) => {
    if (nextSlug === slugA) {
      setSlugA(slugB);
    }
    setSlugB(nextSlug);
  };

  const handleSwap = () => {
    setSlugA(slugB);
    setSlugB(slugA);
  };

  if (!toolA || !toolB) {
    return null;
  }

  const compareCheck = isComparisonUrlReviewed(toolA.slug, toolB.slug);
  const latestChecked =
    toolA.verifiedOn > toolB.verifiedOn ? toolA.verifiedOn : toolB.verifiedOn;

  const columns: ComparisonTableColumn[] = [
    {
      key: toolA.slug,
      label: (
        <AppLink
          href={`/tools/${toolA.slug}`}
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2.5 hover:text-[var(--color-primary-text)] hover:underline underline-offset-4"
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
          className="inline-flex items-center gap-2.5 hover:text-[var(--color-primary-text)] hover:underline underline-offset-4"
        >
          <ToolAvatar name={toolB.name} size="sm" />
          <span>{toolB.name}</span>
        </AppLink>
      ),
    },
  ];

  const rows: ComparisonTableRow[] = [
    {
      id: 'monthly',
      label: 'Monthly price',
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
      id: 'annual',
      label: 'Annual rate',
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
      id: 'limits',
      label: 'Exact usage & add-on limits',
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
      id: 'top-features',
      label: 'Top features',
      cells: [
        <ul key="a" className="space-y-1.5 text-[var(--color-text)]">
          {toolA.features.slice(0, 3).map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <Check
                className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>,
        <ul key="b" className="space-y-1.5 text-[var(--color-text)]">
          {toolB.features.slice(0, 3).map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <Check
                className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>,
      ],
    },
  ];

  return (
    <section id="compare-widget" aria-labelledby="compare-widget-heading">
      <Card padding="lg" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[var(--color-border)]">
          <div className="space-y-1.5">
            <h2 id="compare-widget-heading" className="type-h2">
              Interactive Side-by-Side Comparison
            </h2>
            <p className="type-small">
              Select any two tools to inspect verified US pricing, free tiers, and decision fit.
            </p>
          </div>
          <LastVerifiedChip date={latestChecked} />
        </div>

        {/* Tool selector bar */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-4">
          <div className="min-w-0">
            <label
              htmlFor="compare-select-a"
              className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1.5"
            >
              First tool
            </label>
            <select
              id="compare-select-a"
              value={toolA.slug}
              onChange={(e) => handleSelectA(e.target.value)}
              className="w-full max-w-full min-w-0 truncate min-h-[44px] rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-3.5 py-2 text-sm font-semibold text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
            >
              {tools.map((tool) => (
                <option key={tool.slug} value={tool.slug}>
                  {tool.name} — {tool.monthlyPrice}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center">
            <Button
              variant="secondary"
              onClick={handleSwap}
              ariaLabel="Swap selected tools"
              className="!px-3"
            >
              <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="compare-select-b"
              className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1.5"
            >
              Second tool
            </label>
            <select
              id="compare-select-b"
              value={toolB.slug}
              onChange={(e) => handleSelectB(e.target.value)}
              className="w-full max-w-full min-w-0 truncate min-h-[44px] rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-3.5 py-2 text-sm font-semibold text-[var(--color-text)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
            >
              {tools.map((tool) => (
                <option key={tool.slug} value={tool.slug}>
                  {tool.name} — {tool.monthlyPrice}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ComparisonTable
          firstColumnHeader="Criteria"
          columns={columns}
          rows={rows}
          caption={`Comparison between ${toolA.name} and ${toolB.name}`}
        />

        <AffiliateBar
          verifiedOn={latestChecked}
          tools={[toolA, toolB]}
          showDateChip={false}
          onNavigate={onNavigate}
        />

        {/* End-of-comparison footer: Check price links + full breakdown */}
        <div className="pt-2 border-t border-[var(--color-border)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                {toolA.name}:
              </span>
              <Button variant="buy" tool={toolA} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                {toolB.name}:
              </span>
              <Button
                variant="buy"
                tool={toolB}
                className="!bg-[var(--color-surface)] !text-[var(--color-text)] !border !border-[var(--color-border-strong)] hover:!border-[var(--color-primary)] hover:!text-[var(--color-primary-text)]"
              />
            </div>
          </div>
          {compareCheck.reviewed ? (
            <AppLink
              href={compareCheck.href}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--color-primary-text)] hover:underline focus-visible:underline underline-offset-4"
            >
              <span>
                Read full {toolA.name} vs. {toolB.name} comparison
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </AppLink>
          ) : (
            <span className="text-xs font-medium text-[var(--color-text-subtle)]">
              Full editorial breakdown coming soon
            </span>
          )}
        </div>
      </Card>
    </section>
  );
};
