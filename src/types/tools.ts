export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  categories: string[];
  pricingSummary: string;
  monthlyPrice: string;
  annualPrice: string;
  freePlan: string;
  features: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
  skipIf: string;
  officialUrl: string;
  affiliateUrl: string;
  hasAffiliate?: boolean;
  verifiedOn: string;
  reviewed?: boolean;
  isPlaceholder?: boolean;
}

export interface ToolsDataset {
  tools: Tool[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DecisionFactor {
  factor: string;
  summary: string;
  toolANote: string;
  toolBNote: string;
}

export interface ComparisonContent {
  slug: string;
  toolASlug: string;
  toolBSlug: string;
  title: string;
  metaDescription: string;
  verdictHeadline: string;
  verdictSummary: string;
  chooseAIf: string;
  chooseBIf: string;
  decisionFactors: DecisionFactor[];
  faqs: FaqItem[];
  reviewed?: boolean;
  isPlaceholder?: boolean;
}

export interface CategoryRanking {
  toolSlug: string;
  rank: number;
  bestForLabel: string;
  rationale: string;
}

export interface CategoryDefinition {
  slug: string;
  name: string;
  shortTitle: string;
  headline: string;
  metaDescription: string;
  intro: string;
  buyingCriteria: string[];
  rankings: CategoryRanking[];
  faqs: FaqItem[];
  imageKey: 'writing' | 'ops' | 'bench' | 'hero';
  reviewed?: boolean;
  isPlaceholder?: boolean;
}

export interface ContentPricingRow {
  label: string;
  price: string;
  freePlan: string;
  limits: string;
  lastVerified: string;
}

export interface ContentProConGroup {
  name: string;
  pros: string[];
  cons: string[];
}

export interface ContentSection {
  heading: string;
  paragraphs: string[];
}

export interface StructuredContentPage {
  path: string;
  title: string;
  h1: string;
  metaDescription: string;
  breadcrumbLabel: string;
  breadcrumbParent: { name: string; path: string };
  reviewed: boolean;
  verifiedOn: string;
  quickVerdict: {
    summary: string;
    suits: string;
    skipIf: string;
  };
  pricingTable: ContentPricingRow[];
  prosAndCons: ContentProConGroup[];
  sections: ContentSection[];
  testingSlotHint: string;
  relatedToolSlugs: string[];
  faqs: FaqItem[];
  buyToolSlugs: string[];
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  noindex?: boolean;
  robotsFollow?: boolean;
  jsonLd: Record<string, unknown>[];
}
