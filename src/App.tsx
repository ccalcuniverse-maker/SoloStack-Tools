import React, { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { BestCategoryPage } from './pages/BestCategoryPage';
import { CategoryHubPage } from './pages/CategoryHubPage';
import { CompareHubPage } from './pages/CompareHubPage';
import { ComparePage } from './pages/ComparePage';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  AffiliateDisclosurePage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/StaticPages';
import { ToolPage } from './pages/ToolPage';
import { ToolsHubPage } from './pages/ToolsHubPage';
import { getStructuredContentPageByPath } from './data/contentPages';
import { getPageSeoMeta, resolveSiteOrigin } from './lib/seo';
import { StructuredContentPageView } from './pages/StructuredContentPage';

interface AppProps {
  initialPath?: string;
}

function normalizePath(rawPath: string): string {
  const [pathname] = rawPath.split('#');
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  if (cleaned === '/compare/clickup-vs-notion-for-freelancers') {
    return '/compare/notion-vs-clickup-for-freelancers';
  }
  return cleaned;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname);
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((href: string) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hash] = href.split('#');
    const nextPath = normalizePath(rawPath || '/');

    if (nextPath !== currentPath) {
      window.history.pushState({}, '', href);
      setCurrentPath(nextPath);
      const meta = getPageSeoMeta(nextPath, resolveSiteOrigin());
      document.title = meta.title;
      const descTag = document.querySelector('meta[name="description"]');
      if (descTag) descTag.setAttribute('content', meta.description);
    } else if (hash) {
      window.history.replaceState({}, '', href);
    }

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    const contentPage = getStructuredContentPageByPath(currentPath);
    if (contentPage) {
      return <StructuredContentPageView page={contentPage} onNavigate={navigate} />;
    }
    if (currentPath === '/compare') {
      return <CompareHubPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/compare/')) {
      const slug = currentPath.slice('/compare/'.length);
      return <ComparePage compareSlug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/tools') {
      return <ToolsHubPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/tools/')) {
      const slug = currentPath.slice('/tools/'.length);
      return <ToolPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/categories') {
      return <CategoryHubPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/best/')) {
      const slug = currentPath.slice('/best/'.length);
      return <BestCategoryPage categorySlug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/affiliate-disclosure') {
      return <AffiliateDisclosurePage onNavigate={navigate} />;
    }
    if (currentPath === '/privacy') {
      return <PrivacyPolicyPage onNavigate={navigate} />;
    }
    if (currentPath === '/terms') {
      return <TermsPage onNavigate={navigate} />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return <Layout onNavigate={navigate}>{renderPage()}</Layout>;
}
