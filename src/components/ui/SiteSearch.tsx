import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { AppLink } from '../AppLink';
import { getReviewedComparisonPairs } from '../../lib/catalog';
import { getReviewedTools } from '../../lib/tools';

interface SiteSearchProps {
  idPrefix?: string;
  onNavigate?: (href: string) => void;
  className?: string;
}

interface SearchEntry {
  kind: 'Tool' | 'Compare';
  name: string;
  href: string;
}

export const SiteSearch: React.FC<SiteSearchProps> = ({
  idPrefix = 'site-search',
  onNavigate,
  className = '',
}) => {
  const [query, setQuery] = useState('');

  // Client-side filter over reviewed tools & reviewed comparisons by name only (no noindex items)
  const entries = useMemo<SearchEntry[]>(() => {
    const tools = getReviewedTools().map((t) => ({
      kind: 'Tool' as const,
      name: t.name,
      href: `/tools/${t.slug}`,
    }));
    const comparisons = getReviewedComparisonPairs().map((pair) => ({
      kind: 'Compare' as const,
      name: pair.label ?? `${pair.toolA.name} vs. ${pair.toolB.name}`,
      href: `/compare/${pair.slug}`,
    }));
    return [...tools, ...comparisons];
  }, []);

  const trimmed = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!trimmed) return [];
    return entries.filter((entry) => entry.name.toLowerCase().includes(trimmed));
  }, [entries, trimmed]);

  const inputId = `${idPrefix}-input`;

  const handleSelect = (href: string) => {
    setQuery('');
    if (onNavigate) onNavigate(href);
  };

  return (
    <div role="search" className={`relative ${className}`}>
      <label htmlFor={inputId} className="sr-only">
        Search tools and comparisons by name
      </label>
      <div className="relative flex items-center">
        <Search
          className="w-4 h-4 text-[var(--color-text-subtle)] absolute left-3 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools..."
          autoComplete="off"
          spellCheck={false}
          className="w-full min-h-[44px] rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] pl-9 pr-9 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-1 inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-[6px] text-[var(--color-text-subtle)] hover:text-[var(--color-text)]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {trimmed.length > 0 && (
        <div
          aria-live="polite"
          className="mt-2 md:mt-1.5 md:absolute md:right-0 md:w-72 md:z-50 rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] shadow-sm overflow-hidden"
        >
          {matches.length > 0 ? (
            <ul className="divide-y divide-[var(--color-border)] max-h-72 overflow-y-auto">
              {matches.map((item) => (
                <li key={item.href}>
                  <AppLink
                    href={item.href}
                    onNavigate={handleSelect}
                    className="flex items-center justify-between gap-3 px-3.5 min-h-[44px] text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)] hover:underline focus-visible:underline underline-offset-4"
                  >
                    <span className="truncate">{item.name}</span>
                    <span className="text-[11px] font-mono text-[var(--color-text-subtle)] shrink-0">
                      {item.kind}
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3.5 py-3 text-xs text-[var(--color-text-muted)]">
              No matching tools or comparisons.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
