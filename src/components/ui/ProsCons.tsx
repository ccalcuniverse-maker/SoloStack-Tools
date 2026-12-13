import React from 'react';
import { Check, Minus } from 'lucide-react';
import { Card } from './Card';
import { ToolAvatar } from './ToolAvatar';

export interface ProsConsItem {
  name: string;
  pros: string[];
  cons: string[];
  bestFor?: string;
  skipIf?: string;
}

interface ProsConsProps {
  items: ProsConsItem[];
}

export const ProsCons: React.FC<ProsConsProps> = ({ items }) => {
  return (
    <div className={`grid grid-cols-1 ${items.length > 1 ? 'md:grid-cols-2' : ''} gap-6`}>
      {items.map((item) => (
        <Card key={item.name} className="space-y-5">
          <div className="flex items-center gap-3 pb-3 border-b border-[var(--color-border)]">
            <ToolAvatar name={item.name} size="sm" />
            <h3 className="type-h3">{item.name}</h3>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-[var(--color-accent-text)]">Pros</h4>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              {item.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-[var(--color-accent-text)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-[var(--color-text-subtle)]">Cons</h4>
            <ul className="space-y-2 text-sm text-[var(--color-text-muted)]">
              {item.cons.map((con) => (
                <li key={con} className="flex items-start gap-2.5">
                  <Minus
                    className="w-4 h-4 text-[var(--color-text-subtle)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>

          {(item.bestFor || item.skipIf) && (
            <div className="pt-3 border-t border-[var(--color-border)] space-y-2 text-sm">
              {item.bestFor && (
                <p>
                  <strong className="text-[var(--color-text)]">Who it’s for:</strong>{' '}
                  <span className="text-[var(--color-text-muted)]">{item.bestFor}</span>
                </p>
              )}
              {item.skipIf && (
                <p>
                  <strong className="text-[var(--color-text)]">Who should skip:</strong>{' '}
                  <span className="text-[var(--color-text-muted)]">{item.skipIf}</span>
                </p>
              )}
            </div>
          )}
        </Card>
      ))}
    </div>
  );
};
