import React from 'react';
import { ExternalLink } from 'lucide-react';
import { AppLink } from '../AppLink';
import { getOutboundUrl, hasActiveAffiliateUrl } from '../../lib/tools';
import type { Tool } from '../../types/tools';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'buy';

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  onNavigate?: (href: string) => void;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  tool?: Tool;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  ariaLabel?: string;
  children?: React.ReactNode;
}

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 min-h-[44px] max-w-full px-5 py-2.5 text-sm font-semibold rounded-[10px] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-hover)]',
  secondary:
    'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border-strong)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary-text)]',
  ghost:
    'bg-transparent text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]',
  buy: 'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-hover)]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  href,
  onNavigate,
  onClick,
  tool,
  type = 'button',
  className = '',
  ariaLabel,
  children,
}) => {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if (variant === 'buy' && tool) {
    const outboundUrl = getOutboundUrl(tool);
    const isAffiliate = hasActiveAffiliateUrl(tool);
    return (
      <a
        href={outboundUrl}
        target="_blank"
        rel={isAffiliate ? 'sponsored noopener' : 'noopener'}
        title={
          isAffiliate
            ? 'Affiliate link: the company may pay us a commission. Your price is the same.'
            : undefined
        }
        aria-label={
          ariaLabel ??
          (isAffiliate
            ? `Check ${tool.name} price (affiliate link)`
            : `Check ${tool.name} price on official site`)
        }
        className={classes}
      >
        <span>{children ?? 'Check price'}</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  if (href) {
    return (
      <AppLink
        href={href}
        onNavigate={onNavigate}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </AppLink>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
};
