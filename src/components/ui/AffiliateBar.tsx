import React from 'react';
import { AppLink } from '../AppLink';
import { hasActiveAffiliateUrl } from '../../lib/tools';
import type { Tool } from '../../types/tools';
import { LastVerifiedChip } from './Chips';

interface AffiliateBarProps {
  verifiedOn: string;
  tools?: Tool[];
  show?: boolean;
  showDateChip?: boolean;
  onNavigate?: (href: string) => void;
}

export const AffiliateBar: React.FC<AffiliateBarProps> = ({
  verifiedOn,
  tools,
  show,
  showDateChip = true,
  onNavigate,
}) => {
  const hasAffiliate =
    typeof show === 'boolean'
      ? show
      : Boolean(tools && tools.some((tool) => hasActiveAffiliateUrl(tool)));

  if (!hasAffiliate) {
    return null;
  }

  return (
    <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[var(--color-text-muted)]">
      <p>
        Disclosure: if you sign up or buy through some links on this page, the company may pay us
        a commission. It does not change your price. You go straight to the official site, and we
        never collect your payment details.{' '}
        <AppLink
          href="/affiliate-disclosure"
          onNavigate={onNavigate}
          className="text-[var(--color-primary-text)] font-semibold hover:underline focus-visible:underline underline-offset-4"
        >
          Read affiliate disclosure
        </AppLink>
      </p>
      {showDateChip && <LastVerifiedChip date={verifiedOn} />}
    </div>
  );
};
