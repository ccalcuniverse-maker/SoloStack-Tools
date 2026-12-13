import React from 'react';
import { SiteFooter, SiteHeader } from './ui';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate?: (href: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onNavigate }) => {
  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[10px] focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-on-primary)]"
      >
        Skip to content
      </a>

      <SiteHeader onNavigate={onNavigate} />

      <main id="main-content" className="flex-1 w-full min-w-0">
        {children}
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
