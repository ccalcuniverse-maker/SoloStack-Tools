import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../types/tools';

interface FAQAccordionProps {
  items: FaqItem[];
  heading?: string;
}

/**
 * Native <details>/<summary> accordion:
 * - Works without JavaScript (full answers remain in DOM for crawlers & progressive enhancement)
 * - Keyboard accessible (Tab + Enter/Space)
 */
export const FAQAccordion: React.FC<FAQAccordionProps> = ({
  items,
  heading = 'Frequently Asked Questions',
}) => {
  if (!items.length) return null;

  return (
    <section aria-labelledby="faq-accordion-heading" className="space-y-4">
      <h2 id="faq-accordion-heading" className="type-h2">
        {heading}
      </h2>
      <div className="divide-y divide-[var(--color-border)] rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)]">
        {items.map((faq) => (
          <details key={faq.question} className="group" open>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 text-base font-bold text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-primary)]">
              <span>{faq.question}</span>
              <ChevronDown
                className="w-4 h-4 shrink-0 text-[var(--color-text-subtle)] transition-transform duration-150 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 reading-measure">
              <p className="type-small">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};
