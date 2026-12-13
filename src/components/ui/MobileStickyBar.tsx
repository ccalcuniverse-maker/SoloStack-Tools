import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from './Button';
import type { Tool } from '../../types/tools';

interface MobileStickyBarProps {
  topPick: Tool;
  tableHref?: string;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  topPick,
  tableHref = '#top-picks-table',
}) => {
  return (
    <div
      role="region"
      aria-label="Quick comparison actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-sm px-4 py-2.5 flex items-center justify-between gap-3"
    >
      <a
        href={tableHref}
        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] hover:underline focus-visible:underline underline-offset-4 shrink-0"
      >
        <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Back to table</span>
      </a>

      <div className="flex items-center gap-2 min-w-0">
        <span className="text-xs font-semibold text-[var(--color-text-muted)] truncate">
          {topPick.name}
        </span>
        <Button variant="buy" tool={topPick} className="!px-4" />
      </div>
    </div>
  );
};
