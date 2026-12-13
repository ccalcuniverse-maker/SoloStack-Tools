import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppLink } from '../AppLink';
import { BrandLogo } from './Logo';
import { SiteSearch } from './SiteSearch';

interface SiteHeaderProps {
  onNavigate?: (href: string) => void;
}

const NAV_LINKS = [
  { href: '/compare', label: 'Compare' },
  { href: '/categories', label: 'Best Of' },
  { href: '/tools', label: 'Tools' },
  { href: '/about#methodology', label: 'Methodology' },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkNavigate = (href: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-sm">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-6">
        {/* Brand wordmark + icon */}
        <AppLink
          href="/"
          onNavigate={handleLinkNavigate}
          className="inline-flex items-center min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] rounded-[6px]"
        >
          <BrandLogo size={28} className="text-base sm:text-lg" />
        </AppLink>

        {/* Desktop navigation links: Compare, Best Of, Tools, Methodology */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[var(--color-text-muted)] shrink-0"
        >
          {NAV_LINKS.map((item) => (
            <AppLink
              key={item.href}
              href={item.href}
              onNavigate={handleLinkNavigate}
              className="inline-flex items-center min-h-[44px] hover:text-[var(--color-text)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        {/* Desktop client-side search (hidden on mobile header bar to keep it compact <= 390px) */}
        <div className="hidden md:block w-44 lg:w-56 shrink-0">
          <SiteSearch idPrefix="desktop-nav-search" onNavigate={handleLinkNavigate} />
        </div>

        {/* Mobile menu button only (no CTA inside mobile header) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-site-nav"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] shrink-0 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)] transition-colors duration-150"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Accessible mobile menu drawer: same 4 nav items + client-side search */}
      {mobileMenuOpen && (
        <nav
          id="mobile-site-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 space-y-2"
        >
          <SiteSearch idPrefix="mobile-nav-search" onNavigate={handleLinkNavigate} />
          <div className="space-y-1 pt-1">
            {NAV_LINKS.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                onNavigate={handleLinkNavigate}
                className="flex items-center min-h-[44px] rounded-[8px] px-3 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)] hover:underline focus-visible:underline underline-offset-4 transition-colors duration-150"
              >
                {item.label}
              </AppLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
