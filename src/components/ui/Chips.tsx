import React from 'react';
import { CalendarCheck2 } from 'lucide-react';
import { formatShortUsDate, formatUsDate } from '../../lib/tools';

interface PriceChipProps {
  price: string;
  className?: string;
}

export const PriceChip: React.FC<PriceChipProps> = ({ price, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--color-text)] tabular-nums ${className}`}
    >
      {price}
    </span>
  );
};

interface LastVerifiedChipProps {
  date: string;
  label?: 'Last verified' | 'Prices checked';
  shortDate?: boolean;
  className?: string;
}

export const LastVerifiedChip: React.FC<LastVerifiedChipProps> = ({
  date,
  label = 'Last verified',
  shortDate = false,
  className = '',
}) => {
  const formatted = shortDate ? formatShortUsDate(date) : formatUsDate(date);
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-text-subtle)] tabular-nums whitespace-nowrap ${className}`}
    >
      <CalendarCheck2
        className="w-3.5 h-3.5 text-[var(--color-accent-text)] shrink-0"
        aria-hidden="true"
      />
      <span>{`${label}: ${formatted}`}</span>
    </span>
  );
};

export const PricesCheckedChip: React.FC<{ date: string; className?: string }> = ({
  date,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-text-muted)] tabular-nums whitespace-nowrap ${className}`}
    >
      <CalendarCheck2
        className="w-3.5 h-3.5 text-[var(--color-accent-text)] shrink-0"
        aria-hidden="true"
      />
      <span>{`Prices checked: ${formatShortUsDate(date)}`}</span>
    </span>
  );
};
