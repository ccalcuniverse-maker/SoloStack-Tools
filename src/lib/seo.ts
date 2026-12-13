import { getCategoryBySlug } from '../data/categories';
import { getComparisonContent } from '../data/comparisons';
import { getStructuredContentPageByPath } from '../data/contentPages';
import { getReviewedCategories, getReviewedComparisonPairs } from './catalog';
import {
  getLatestVerifiedDate,
  getReviewedTools,
  getToolBySlug,
  parseCompareSlug,
} from './tools';
import type { BreadcrumbItem, PageSeoMeta } from '../types/tools';

export const SITE_NAME = 'SoloStack Tools';

export function resolveSiteOrigin(originOverride?: string): string {
  if (originOverride && originOverride.startsWith('http')) {
    return originOverride.replace(/\/+$/, '');
  }
  if (typeof process !== 'undefined' && process.env) {
    const envUrl = process.env.SITE_URL || process.env.APP_URL;
    if (envUrl && envUrl.startsWith('http')) {
      return envUrl.replace(/\/+$/, '');
    }
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'http://localhost:3000';
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  siteOrigin: string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteOrigin}${item.path}`,
    })),
  };
}

export function getPageSeoMeta(pathname: string, siteOrigin: string): PageSeoMeta {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const latestDate = getLatestVerifiedDate();

  if (cleanPath === '/') {
    return {
      title: 'SoloStack Tools – AI & Productivity Software Comparisons',
      description:
        'Independent US-focused software comparisons for freelancers and solo businesses. Verified pricing, real decision factors, and zero tracking.',
      canonicalPath: '/',
      ogType: 'website',
      noindex: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_NAME,
          url: siteOrigin,
          description:
            'Independent US-focused AI and productivity software comparisons for freelancers and solo businesses.',
        },
        buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }], siteOrigin),
      ],
    };
  }

  // 5 Structured Content Pages (reviewed flag controls index vs noindex)
  const structuredPage = getStructuredContentPageByPath(cleanPath);
  if (structuredPage) {
    const breadcrumbs: BreadcrumbItem[] = [
      { name: 'Home', path: '/' },
      structuredPage.breadcrumbParent,
      { name: structuredPage.breadcrumbLabel, path: structuredPage.path },
    ];

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: structuredPage.h1,
        description: structuredPage.metaDescription,
        datePublished: structuredPage.verifiedOn,
        dateModified: structuredPage.verifiedOn,
        author: {
          '@type': 'Organization',
          name: SITE_NAME,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
        },
        mainEntityOfPage: `${siteOrigin}${structuredPage.path}`,
      },
      buildBreadcrumbJsonLd(breadcrumbs, siteOrigin),
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: structuredPage.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ];

    return {
      title: structuredPage.title,
      description: structuredPage.metaDescription,
      canonicalPath: structuredPage.path,
      ogType: 'article',
      noindex: !structuredPage.reviewed,
      jsonLd: schemas,
    };
  }

  if (cleanPath.startsWith('/compare/')) {
    const compareSlug = cleanPath.slice('/compare/'.length);
    const parsed = parseCompareSlug(compareSlug);
    if (parsed) {
      const content = getComparisonContent(parsed.canonicalSlug);
      const isPlaceholderOrUnreviewed =
        Boolean(content?.isPlaceholder) ||
        content?.reviewed === false ||
        Boolean(parsed.toolA.isPlaceholder) ||
        Boolean(parsed.toolB.isPlaceholder) ||
        parsed.toolA.reviewed === false ||
        parsed.toolB.reviewed === false ||
        !content;

      const displayTitle =
        parsed.label ?? `${parsed.toolA.name} vs. ${parsed.toolB.name}`;
      const title = content
        ? `${content.title} | ${SITE_NAME}`
        : `${displayTitle} | ${SITE_NAME}`;
      const description = content
        ? content.metaDescription
        : `Compare ${parsed.toolA.name} and ${parsed.toolB.name} pricing, free plans, pros, cons, and solo business fit.`;
      const canonicalPath = `/compare/${parsed.canonicalSlug}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { name: 'Home', path: '/' },
        { name: 'Comparisons', path: '/#comparisons' },
        { name: displayTitle, path: canonicalPath },
      ];
      const modifiedDate =
        parsed.toolA.verifiedOn > parsed.toolB.verifiedOn
          ? parsed.toolA.verifiedOn
          : parsed.toolB.verifiedOn;

      const schemas: Record<string, unknown>[] = [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: content?.title ?? displayTitle,
          description,
          datePublished: modifiedDate,
          dateModified: modifiedDate,
          author: {
            '@type': 'Organization',
            name: SITE_NAME,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
          },
          mainEntityOfPage: `${siteOrigin}${canonicalPath}`,
        },
        buildBreadcrumbJsonLd(breadcrumbs, siteOrigin),
      ];

      if (content && content.faqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: content.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }

      return {
        title,
        description,
        canonicalPath,
        ogType: 'article',
        noindex: isPlaceholderOrUnreviewed,
        jsonLd: schemas,
      };
    }
  }

  if (cleanPath.startsWith('/tools/')) {
    const slug = cleanPath.slice('/tools/'.length);
    const tool = getToolBySlug(slug);
    if (tool) {
      const title = `${tool.name} Review & Pricing | ${SITE_NAME}`;
      const description = `${tool.name} for solo businesses: ${tool.pricingSummary}. Review pros, cons, free plan details, and alternatives.`;
      const canonicalPath = `/tools/${tool.slug}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { name: 'Home', path: '/' },
        { name: 'Tools', path: '/#tools' },
        { name: tool.name, path: canonicalPath },
      ];

      return {
        title,
        description,
        canonicalPath,
        ogType: 'article',
        noindex: Boolean(tool.isPlaceholder) || tool.reviewed === false,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: `${tool.name} Review & Pricing for Freelancers`,
            description,
            datePublished: tool.verifiedOn,
            dateModified: tool.verifiedOn,
            author: { '@type': 'Organization', name: SITE_NAME },
            publisher: { '@type': 'Organization', name: SITE_NAME },
            mainEntityOfPage: `${siteOrigin}${canonicalPath}`,
          },
          buildBreadcrumbJsonLd(breadcrumbs, siteOrigin),
        ],
      };
    }
  }

  if (cleanPath.startsWith('/best/')) {
    const slug = cleanPath.slice('/best/'.length);
    const category = getCategoryBySlug(slug);
    if (category) {
      const title = `${category.headline} | ${SITE_NAME}`;
      const canonicalPath = `/best/${category.slug}`;
      const breadcrumbs: BreadcrumbItem[] = [
        { name: 'Home', path: '/' },
        { name: 'Categories', path: '/#categories' },
        { name: category.shortTitle, path: canonicalPath },
      ];

      const schemas: Record<string, unknown>[] = [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: category.headline,
          description: category.metaDescription,
          datePublished: latestDate,
          dateModified: latestDate,
          author: { '@type': 'Organization', name: SITE_NAME },
          publisher: { '@type': 'Organization', name: SITE_NAME },
          mainEntityOfPage: `${siteOrigin}${canonicalPath}`,
        },
        buildBreadcrumbJsonLd(breadcrumbs, siteOrigin),
      ];

      if (category.faqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: category.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }

      return {
        title,
        description: category.metaDescription,
        canonicalPath,
        ogType: 'article',
        noindex: Boolean(category.isPlaceholder) || category.reviewed === false,
        jsonLd: schemas,
      };
    }
  }

  const staticMeta: Record<
    string,
    { title: string; description: string; breadcrumb: string; noindex: boolean; robotsFollow?: boolean }
  > = {
    '/compare': {
      title: `Compare AI & Productivity Software | ${SITE_NAME}`,
      description:
        'Head-to-head comparisons of US pricing, free plans, and workflow fit for freelancers and solo businesses.',
      breadcrumb: 'Compare',
      noindex: getReviewedComparisonPairs().length < 3,
      robotsFollow: true,
    },
    '/tools': {
      title: `Reviewed Solo Business Software | ${SITE_NAME}`,
      description:
        'Browse reviewed AI writing and productivity tools with verified single-seat US pricing, free tiers, and skip criteria.',
      breadcrumb: 'Tools',
      noindex: getReviewedTools().length < 3,
      robotsFollow: true,
    },
    '/categories': {
      title: `Software Categories for Solo Businesses | ${SITE_NAME}`,
      description:
        'Browse ranked software categories for US freelancers and solo operators across AI writing, client portals, and task management.',
      breadcrumb: 'Best Of',
      noindex: getReviewedCategories().length < 3,
      robotsFollow: true,
    },
    '/about': {
      title: `About & Methodology | ${SITE_NAME}`,
      description:
        'How SoloStack Tools checks US software pricing, structures independent comparisons, and keeps reviews free of tracking cookies or pay-to-play rankings.',
      breadcrumb: 'About & Methodology',
      noindex: false,
    },
    '/affiliate-disclosure': {
      title: `Affiliate Disclosure | ${SITE_NAME}`,
      description:
        'FTC-compliant affiliate disclosure explaining how SoloStack Tools funds independent comparisons through clearly labeled sponsored vendor links.',
      breadcrumb: 'Affiliate Disclosure',
      noindex: false,
    },
    '/privacy': {
      title: `Privacy Policy | ${SITE_NAME}`,
      description:
        'SoloStack Tools collects zero personal data, sets zero tracking cookies, and runs zero forms, accounts, or newsletters.',
      breadcrumb: 'Privacy Policy',
      noindex: false,
    },
    '/terms': {
      title: `Terms of Use | ${SITE_NAME}`,
      description:
        'Terms of use and vendor pricing verification notice for SoloStack Tools.',
      breadcrumb: 'Terms of Use',
      noindex: false,
    },
  };

  const matchedStatic = staticMeta[cleanPath];
  if (matchedStatic) {
    return {
      title: matchedStatic.title,
      description: matchedStatic.description,
      canonicalPath: cleanPath,
      ogType: 'website',
      noindex: matchedStatic.noindex,
      robotsFollow: matchedStatic.robotsFollow,
      jsonLd: [
        buildBreadcrumbJsonLd(
          [
            { name: 'Home', path: '/' },
            { name: matchedStatic.breadcrumb, path: cleanPath },
          ],
          siteOrigin
        ),
      ],
    };
  }

  return {
    title: `Page Not Found | ${SITE_NAME}`,
    description: 'The requested software comparison or tool review could not be found.',
    canonicalPath: cleanPath,
    ogType: 'website',
    noindex: true,
    jsonLd: [buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }], siteOrigin)],
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLdString(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export function getOgImageFilename(canonicalPath: string): string {
  const clean = canonicalPath === '/' ? 'home' : canonicalPath.replace(/^\/+|\/+$/g, '').replace(/\//g, '-');
  return `${clean}.png`;
}

export function renderHeadTagsHtml(meta: PageSeoMeta, siteOrigin: string): string {
  const canonicalUrl = `${siteOrigin}${meta.canonicalPath}`;
  const ogImageUrl = `${siteOrigin}/og/${getOgImageFilename(meta.canonicalPath)}`;
  const robotsDirective = meta.noindex
    ? meta.robotsFollow
      ? 'noindex, follow'
      : 'noindex, nofollow'
    : 'index, follow';
  const lines = [
    `<title>${escapeHtmlAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta name="robots" content="${robotsDirective}" />`,
    `<meta property="og:type" content="${meta.ogType}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    ...meta.jsonLd.map(
      (schema) => `<script type="application/ld+json">${safeJsonLdString(schema)}</script>`
    ),
  ];
  return lines.join('\n    ');
}
