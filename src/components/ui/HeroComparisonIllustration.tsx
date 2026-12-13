import React from 'react';

export const HeroComparisonIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      className={`w-full rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-2.5 sm:p-3 ${className}`}
    >
      <svg
        viewBox="0 0 420 206"
        className="w-full h-auto block"
        role="img"
        aria-label="Illustration of a two-column software comparison table"
      >
        {/* Inner table frame */}
        <rect
          x="1"
          y="1"
          width="418"
          height="204"
          rx="9"
          fill="var(--color-surface)"
          stroke="var(--color-border)"
          strokeWidth="1.5"
        />

        {/* Table header background */}
        <path
          d="M2 10C2 5.02944 6.02944 1 11 1H409C413.971 1 418 5.02944 418 10V46H2V10Z"
          fill="var(--color-surface-subtle)"
        />
        <line
          x1="1"
          y1="46"
          x2="419"
          y2="46"
          stroke="var(--color-border)"
          strokeWidth="1"
        />

        {/* Vertical column dividers */}
        <line
          x1="146"
          y1="1"
          x2="146"
          y2="205"
          stroke="var(--color-border)"
          strokeWidth="1"
        />
        <line
          x1="282"
          y1="1"
          x2="282"
          y2="205"
          stroke="var(--color-border)"
          strokeWidth="1"
        />

        {/* Header labels (schematic bars + neutral brand swatches) */}
        <rect x="18" y="19" width="76" height="9" rx="4.5" fill="var(--color-border-strong)" />

        <rect x="164" y="13" width="20" height="20" rx="5" fill="#4F46E5" />
        <rect x="170" y="18" width="8" height="2" rx="1" fill="#FFFFFF" />
        <rect x="170" y="22" width="8" height="2" rx="1" fill="#10B981" />
        <rect x="170" y="26" width="8" height="2" rx="1" fill="#FFFFFF" />
        <rect x="192" y="19" width="66" height="9" rx="4.5" fill="var(--color-text)" opacity="0.82" />

        <rect x="300" y="13" width="20" height="20" rx="5" fill="#10B981" />
        <rect x="305" y="21.5" width="10" height="3" rx="1.5" fill="#0B1B3A" />
        <rect x="328" y="19" width="66" height="9" rx="4.5" fill="var(--color-text)" opacity="0.82" />

        {/* Horizontal row dividers */}
        <line x1="1" y1="86" x2="419" y2="86" stroke="var(--color-border)" strokeWidth="1" />
        <line x1="1" y1="126" x2="419" y2="126" stroke="var(--color-border)" strokeWidth="1" />
        <line x1="1" y1="166" x2="419" y2="166" stroke="var(--color-border)" strokeWidth="1" />

        {/* Row 1: Pricing bars */}
        <rect x="18" y="61" width="88" height="9" rx="4.5" fill="var(--color-text-subtle)" opacity="0.45" />
        <rect x="164" y="56" width="78" height="19" rx="6" fill="var(--color-primary-soft)" stroke="var(--color-border)" />
        <rect x="174" y="62.5" width="58" height="6" rx="3" fill="#4F46E5" />
        <rect x="300" y="56" width="78" height="19" rx="6" fill="var(--color-accent-soft)" stroke="var(--color-success-border)" />
        <rect x="310" y="62.5" width="58" height="6" rx="3" fill="#059669" />

        {/* Row 2: Free tier indicators */}
        <rect x="18" y="101" width="74" height="9" rx="4.5" fill="var(--color-text-subtle)" opacity="0.45" />
        <circle cx="174" cy="106" r="9" fill="var(--color-accent-soft)" />
        <path d="M170 106L173 109L178.5 103" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="191" y="102" width="60" height="8" rx="4" fill="var(--color-border-strong)" />

        <circle cx="310" cy="106" r="9" fill="var(--color-accent-soft)" />
        <path d="M306 106L309 109L314.5 103" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="327" y="102" width="68" height="8" rx="4" fill="var(--color-border-strong)" />

        {/* Row 3: Feature check vs dash */}
        <rect x="18" y="141" width="96" height="9" rx="4.5" fill="var(--color-text-subtle)" opacity="0.45" />
        <circle cx="174" cy="146" r="9" fill="var(--color-accent-soft)" />
        <path d="M170 146L173 149L178.5 143" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="191" y="142" width="70" height="8" rx="4" fill="var(--color-border-strong)" />

        <circle cx="310" cy="146" r="9" fill="var(--color-surface-subtle)" />
        <line x1="306" y1="146" x2="314" y2="146" stroke="var(--color-text-subtle)" strokeWidth="2" strokeLinecap="round" />
        <rect x="327" y="142" width="54" height="8" rx="4" fill="var(--color-border)" />

        {/* Row 4: Workflow fit dash vs check */}
        <rect x="18" y="181" width="82" height="9" rx="4.5" fill="var(--color-text-subtle)" opacity="0.45" />
        <circle cx="174" cy="186" r="9" fill="var(--color-surface-subtle)" />
        <line x1="170" y1="186" x2="178" y2="186" stroke="var(--color-text-subtle)" strokeWidth="2" strokeLinecap="round" />
        <rect x="191" y="182" width="56" height="8" rx="4" fill="var(--color-border)" />

        <circle cx="310" cy="186" r="9" fill="var(--color-accent-soft)" />
        <path d="M306 186L309 189L314.5 183" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="327" y="182" width="72" height="8" rx="4" fill="var(--color-border-strong)" />
      </svg>
    </div>
  );
};
