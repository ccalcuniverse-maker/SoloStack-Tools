import { getAllCategories, getBuyerTypeLabel } from '../data/categories';
import { getComparisonContent } from '../data/comparisons';
import { getStructuredContentPageByPath } from '../data/contentPages';
import {
  getAllComparisonPairs,
  getComparisonUrl,
  getReviewedTools,
  type ComparisonPairRef,
} from './tools';
import type { CategoryDefinition, Tool } from '../types/tools';

/**
 * Returns ONLY comparison pairs whose page is reviewed === true (indexable).
 * Never exposes noindex placeholder comparisons in public navigation, home grids, or search.
 */
export function getReviewedComparisonPairs(): ComparisonPairRef[] {
  return getAllComparisonPairs().filter((pair) => {
    if (pair.toolA.reviewed === false || pair.toolB.reviewed === false) return false;
    const structured = getStructuredContentPageByPath(`/compare/${pair.slug}`);
    if (structured && structured.reviewed === false) return false;
    const content = getComparisonContent(pair.slug);
    if (!content || content.reviewed === false || content.isPlaceholder) return false;
    return true;
  });
}

export function getReviewedCategories(): CategoryDefinition[] {
  return getAllCategories().filter(
    (cat) => cat.reviewed !== false && !cat.isPlaceholder
  );
}

export function isComparisonUrlReviewed(slugA: string, slugB: string): {
  href: string;
  reviewed: boolean;
} {
  const href = getComparisonUrl(slugA, slugB);
  const slug = href.replace(/^\/compare\//, '');
  const reviewed = getReviewedComparisonPairs().some((p) => p.slug === slug);
  return { href, reviewed };
}

export function getReviewedRelatedComparisonsForTool(toolSlug: string): ComparisonPairRef[] {
  return getReviewedComparisonPairs().filter(
    (p) => p.toolA.slug === toolSlug || p.toolB.slug === toolSlug
  );
}

export function getReviewedAlternativesForTool(toolSlug: string): Tool[] {
  return getReviewedTools().filter((t) => t.slug !== toolSlug);
}

export function getToolBuyerLabel(tool: Tool): string {
  return getBuyerTypeLabel(tool.slug) ?? tool.bestFor;
}
