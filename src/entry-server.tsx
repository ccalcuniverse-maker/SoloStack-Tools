import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { getAllCategories } from './data/categories';
import { getStructuredContentPages } from './data/contentPages';
import {
  getOgImageFilename,
  getPageSeoMeta,
  renderHeadTagsHtml,
  resolveSiteOrigin,
} from './lib/seo';
import {
  formatUsDate,
  getAllComparisonPairs,
  getAllTools,
  getLatestVerifiedDate,
} from './lib/tools';

export interface SsrRenderResult {
  html: string;
  headTags: string;
  statusCode: number;
  noindex: boolean;
  robotsDirective: 'index, follow' | 'noindex, follow' | 'noindex, nofollow';
}

export function getPageSeoMetaForOg(routePath: string, siteOrigin: string) {
  const meta = getPageSeoMeta(routePath, siteOrigin);
  return {
    title: meta.title,
    ogFilename: getOgImageFilename(meta.canonicalPath),
    verifiedText: `Last verified: ${formatUsDate(getLatestVerifiedDate())} · SoloStack Tools`,
  };
}

export function renderRoute(url: string, siteOrigin: string): SsrRenderResult {
  const meta = getPageSeoMeta(url, siteOrigin);
  const headTags = renderHeadTagsHtml(meta, siteOrigin);
  const html = renderToString(<App initialPath={url} />);
  const robotsDirective = meta.noindex
    ? meta.robotsFollow
      ? 'noindex, follow'
      : 'noindex, nofollow'
    : 'index, follow';

  return {
    html,
    headTags,
    statusCode: url === '/404' ? 404 : 200,
    noindex: Boolean(meta.noindex),
    robotsDirective,
  };
}

export interface SitemapEntry {
  path: string;
  lastModified: string;
  changeFrequency: 'weekly' | 'monthly';
  priority: string;
}

export function getSitemapEntries(siteOrigin?: string): SitemapEntry[] {
  const origin = resolveSiteOrigin(siteOrigin);
  const latestDate = getLatestVerifiedDate();
  const tools = getAllTools();
  const pairs = getAllComparisonPairs();
  const categories = getAllCategories();
  const contentPages = getStructuredContentPages();

  const seen = new Set<string>();
  const candidateEntries: SitemapEntry[] = [];

  const addEntry = (entry: SitemapEntry) => {
    if (seen.has(entry.path)) return;
    seen.add(entry.path);
    candidateEntries.push(entry);
  };

  addEntry({
    path: '/',
    lastModified: latestDate,
    changeFrequency: 'weekly',
    priority: '1.0',
  });

  // Add structured content pages first so they take precedence on shared paths (e.g. /compare/jasper-vs-copy-ai)
  for (const page of contentPages) {
    addEntry({
      path: page.path,
      lastModified: page.verifiedOn,
      changeFrequency: 'weekly',
      priority: '0.9',
    });
  }

  for (const pair of pairs) {
    addEntry({
      path: `/compare/${pair.slug}`,
      lastModified:
        pair.toolA.verifiedOn > pair.toolB.verifiedOn
          ? pair.toolA.verifiedOn
          : pair.toolB.verifiedOn,
      changeFrequency: 'weekly',
      priority: '0.9',
    });
  }

  for (const tool of tools) {
    addEntry({
      path: `/tools/${tool.slug}`,
      lastModified: tool.verifiedOn,
      changeFrequency: 'weekly',
      priority: '0.8',
    });
  }

  for (const cat of categories) {
    addEntry({
      path: `/best/${cat.slug}`,
      lastModified: latestDate,
      changeFrequency: 'weekly',
      priority: '0.8',
    });
  }

  addEntry({
    path: '/compare',
    lastModified: latestDate,
    changeFrequency: 'weekly',
    priority: '0.8',
  });
  addEntry({
    path: '/tools',
    lastModified: latestDate,
    changeFrequency: 'weekly',
    priority: '0.8',
  });
  addEntry({
    path: '/categories',
    lastModified: latestDate,
    changeFrequency: 'weekly',
    priority: '0.8',
  });
  addEntry({
    path: '/about',
    lastModified: latestDate,
    changeFrequency: 'monthly',
    priority: '0.5',
  });
  addEntry({
    path: '/affiliate-disclosure',
    lastModified: latestDate,
    changeFrequency: 'monthly',
    priority: '0.4',
  });
  addEntry({
    path: '/privacy',
    lastModified: latestDate,
    changeFrequency: 'monthly',
    priority: '0.3',
  });
  addEntry({
    path: '/terms',
    lastModified: latestDate,
    changeFrequency: 'monthly',
    priority: '0.3',
  });

  // Exclude any page where reviewed === false or noindex === true
  return candidateEntries.filter((entry) => !getPageSeoMeta(entry.path, origin).noindex);
}

export function getAllStaticPaths(): string[] {
  const tools = getAllTools();
  const pairs = getAllComparisonPairs();
  const categories = getAllCategories();
  const contentPages = getStructuredContentPages();

  const paths = new Set<string>([
    '/',
    ...contentPages.map((p) => p.path),
    ...pairs.map((p) => `/compare/${p.slug}`),
    ...tools.map((t) => `/tools/${t.slug}`),
    ...categories.map((c) => `/best/${c.slug}`),
    '/compare',
    '/tools',
    '/categories',
    '/about',
    '/affiliate-disclosure',
    '/privacy',
    '/terms',
  ]);

  return [...paths];
}

export function generateSitemapXml(siteOrigin: string): string {
  const origin = resolveSiteOrigin(siteOrigin);
  const entries = getSitemapEntries(origin);
  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${origin}${entry.path}</loc>
    <lastmod>${entry.lastModified}</lastmod>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function generateRobotsTxt(siteOrigin: string): string {
  const origin = resolveSiteOrigin(siteOrigin);
  return `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${origin}/sitemap.xml
`;
}
