import React from 'react';
import { Card } from './Card';

interface VerdictBoxProps {
  title?: string;
  headline?: string;
  summary: string;
  suits?: string;
  skipIf?: string;
  suitsLabel?: string;
  skipLabel?: string;
}

export const VerdictBox: React.FC<VerdictBoxProps> = ({
  title = 'Quick verdict',
  headline,
  summary,
  suits,
  skipIf,
  suitsLabel = 'Who it suits',
  skipLabel = 'Who should skip',
}) => {
  return (
    <Card padding="lg" className="space-y-4">
      <div className="space-y-2 reading-measure">
        <p className="text-xs font-bold text-[var(--color-accent-text)]">{title}</p>
        {headline && <h2 className="type-h2">{headline}</h2>}
        <p className="type-body">{summary}</p>
      </div>

      {(suits || skipIf) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {suits && (
            <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4 space-y-1">
              <h3 className="text-sm font-bold text-[var(--color-text)]">{suitsLabel}</h3>
              <p className="type-small">{suits}</p>
            </div>
          )}
          {skipIf && (
            <div className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4 space-y-1">
              <h3 className="text-sm font-bold text-[var(--color-text)]">{skipLabel}</h3>
              <p className="type-small">{skipIf}</p>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};
