import React from 'react';
import { FileText, ImagePlus } from 'lucide-react';
import { Badge } from './Badge';
import { Card } from './Card';

interface TestingNotesProps {
  subject: string;
  slotHint?: string;
}

export const TestingNotes: React.FC<TestingNotesProps> = ({ subject, slotHint }) => {
  return (
    <section id="testing-notes" aria-labelledby="testing-notes-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 id="testing-notes-heading" className="type-h2">
            Our Testing Notes
          </h2>
          <p className="type-small">
            Reserved exclusively for verified first-hand trial observations on {subject}.
          </p>
        </div>
        <Badge tone="warning">[PLACEHOLDER — UNVERIFIED]</Badge>
      </div>

      <Card padding="md" className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[10px] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] p-6 flex flex-col items-center justify-center text-center min-h-[180px] space-y-2.5">
            <ImagePlus
              className="w-6 h-6 text-[var(--color-text-subtle)]"
              aria-hidden="true"
            />
            <p className="font-mono text-xs font-bold text-[var(--color-text)]">
              [PLACEHOLDER: REAL SCREENSHOT SLOT]
            </p>
            <p className="type-caption max-w-xs">
              {slotHint ??
                `Upload your own verified ${subject} dashboard or workflow screenshot here before publishing.`}
            </p>
          </div>

          <div className="rounded-[10px] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] p-6 flex flex-col justify-center space-y-2.5 min-h-[180px]">
            <div className="flex items-center gap-2 text-[var(--color-text)]">
              <FileText
                className="w-4 h-4 text-[var(--color-text-subtle)] shrink-0"
                aria-hidden="true"
              />
              <p className="font-mono text-xs font-bold">
                [PLACEHOLDER: PERSONAL TESTING NOTES]
              </p>
            </div>
            <p className="type-small">
              Add direct hands-on observations (setup friction, output quality, billing quirks, and
              solo workflow speed) once you test {subject}. No trial results have been fabricated.
            </p>
          </div>
        </div>
      </Card>
    </section>
  );
};
