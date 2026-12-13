import toolsDataset from '../../data/tools.json';
import type { Tool, ToolsDataset } from '../types/tools';

const dataset = toolsDataset as ToolsDataset;

export function getAllTools(): Tool[] {
  return dataset.tools;
}

export function getReviewedTools(): Tool[] {
  return dataset.tools.filter((t) => t.reviewed !== false);
}

export function getCatalogTools(): Tool[] {
  return dataset.tools.filter(
    (t) => !t.isPlaceholder && t.monthlyPrice !== 'Check vendor site'
  );
}

export function getToolBySlug(slug: string): Tool | undefined {
  return dataset.tools.find((t) => t.slug === slug);
}

/**
 * Monetization rule: only treat a link as an affiliate link when hasAffiliate === true.
 * Read affiliateUrl first when hasAffiliate is true, falling back to officialUrl.
 */
export function hasActiveAffiliateUrl(tool: Tool): boolean {
  return Boolean(tool.hasAffiliate);
}

export function getOutboundUrl(tool: Tool): string {
  if (tool.hasAffiliate) {
    const affiliate = tool.affiliateUrl?.trim();
    if (affiliate && (affiliate.startsWith('https://') || affiliate.startsWith('http://'))) {
      return affiliate;
    }
  }
  return tool.officialUrl;
}

export function getAffiliateTools(): Tool[] {
  return dataset.tools.filter((t) => Boolean(t.hasAffiliate));
}

export function formatUsDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatShortUsDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function getLatestVerifiedDate(): string {
  const dates = dataset.tools.map((t) => t.verifiedOn).sort();
  return dates[dates.length - 1] ?? '2026-12-13';
}

export interface ComparisonPairRef {
  slug: string;
  toolA: Tool;
  toolB: Tool;
  label?: string;
}

const SPECIAL_COMPARE_ROUTES: Record<
  string,
  { toolASlug: string; toolBSlug: string; label: string }
> = {
  'jasper-vs-notion-ai': {
    toolASlug: 'jasper',
    toolBSlug: 'notion',
    label: 'Jasper vs. Notion AI',
  },
  'notion-vs-clickup-for-freelancers': {
    toolASlug: 'notion',
    toolBSlug: 'clickup',
    label: 'Notion vs. ClickUp for Freelancers',
  },
};

export function getAllComparisonPairs(): ComparisonPairRef[] {
  const tools = getCatalogTools();
  const pairs: ComparisonPairRef[] = [];
  for (let i = 0; i < tools.length; i++) {
    for (let j = i + 1; j < tools.length; j++) {
      const toolA = tools[i];
      const toolB = tools[j];
      pairs.push({
        slug: `${toolA.slug}-vs-${toolB.slug}`,
        toolA,
        toolB,
      });
    }
  }

  for (const [slug, def] of Object.entries(SPECIAL_COMPARE_ROUTES)) {
    const toolA = getToolBySlug(def.toolASlug);
    const toolB = getToolBySlug(def.toolBSlug);
    if (toolA && toolB) {
      pairs.push({
        slug,
        toolA,
        toolB,
        label: def.label,
      });
    }
  }

  return pairs;
}

export function getComparisonUrl(slugA: string, slugB: string): string {
  const pairs = getAllComparisonPairs();
  const direct = pairs.find(
    (p) => !SPECIAL_COMPARE_ROUTES[p.slug] && p.toolA.slug === slugA && p.toolB.slug === slugB
  );
  if (direct) return `/compare/${direct.slug}`;
  const reverse = pairs.find(
    (p) => !SPECIAL_COMPARE_ROUTES[p.slug] && p.toolA.slug === slugB && p.toolB.slug === slugA
  );
  if (reverse) return `/compare/${reverse.slug}`;
  return `/compare/${slugA}-vs-${slugB}`;
}

export function parseCompareSlug(compareSlug: string): {
  toolA: Tool;
  toolB: Tool;
  canonicalSlug: string;
  label?: string;
} | null {
  const special = SPECIAL_COMPARE_ROUTES[compareSlug];
  if (special) {
    const toolA = getToolBySlug(special.toolASlug);
    const toolB = getToolBySlug(special.toolBSlug);
    if (!toolA || !toolB) return null;
    return {
      toolA,
      toolB,
      canonicalSlug: compareSlug,
      label: special.label,
    };
  }

  const separatorIndex = compareSlug.indexOf('-vs-');
  if (separatorIndex === -1) return null;

  const slugA = compareSlug.slice(0, separatorIndex);
  const slugB = compareSlug.slice(separatorIndex + 4);
  if (!slugA || !slugB || slugA === slugB) return null;

  const toolA = getToolBySlug(slugA);
  const toolB = getToolBySlug(slugB);
  if (!toolA || !toolB) return null;

  const canonicalPair = getAllComparisonPairs().find(
    (p) =>
      !SPECIAL_COMPARE_ROUTES[p.slug] &&
      ((p.toolA.slug === slugA && p.toolB.slug === slugB) ||
        (p.toolA.slug === slugB && p.toolB.slug === slugA))
  );

  return {
    toolA,
    toolB,
    canonicalSlug: canonicalPair ? canonicalPair.slug : compareSlug,
  };
}

export function getRelatedComparisonsForTool(slug: string): ComparisonPairRef[] {
  return getAllComparisonPairs().filter(
    (p) => p.toolA.slug === slug || p.toolB.slug === slug
  );
}

export function getAlternativesForTool(slug: string): Tool[] {
  return getAllTools().filter((t) => t.slug !== slug);
}
