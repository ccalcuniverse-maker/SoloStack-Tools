import React from 'react';

export type LogoVariant = 'light' | 'dark' | 'monochrome';

interface LogoMarkProps {
  size?: number;
  variant?: LogoVariant;
}

export const LogoMark: React.FC<LogoMarkProps> = ({ size = 30, variant = 'light' }) => {
  if (variant === 'monochrome') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <rect x="7" y="8.5" width="18" height="3.2" rx="1.6" fill="var(--color-surface, #FFFFFF)" />
        <rect
          x="7"
          y="14.4"
          width="18"
          height="3.2"
          rx="1.6"
          fill="var(--color-surface, #FFFFFF)"
          fillOpacity="0.65"
        />
        <rect x="7" y="20.3" width="18" height="3.2" rx="1.6" fill="var(--color-surface, #FFFFFF)" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="8" fill="#4F46E5" />
      <rect x="7" y="8.5" width="18" height="3.2" rx="1.6" fill="#FFFFFF" />
      <rect x="7" y="14.4" width="18" height="3.2" rx="1.6" fill="#10B981" />
      <rect x="7" y="20.3" width="18" height="3.2" rx="1.6" fill="#FFFFFF" />
    </svg>
  );
};

interface BrandLogoProps {
  size?: number;
  variant?: LogoVariant;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 30,
  variant = 'light',
  className = '',
}) => {
  const textColor =
    variant === 'dark'
      ? 'text-[#F8FAFC]'
      : variant === 'monochrome'
        ? 'text-current'
        : 'text-[var(--color-text)]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 font-extrabold tracking-tight whitespace-nowrap shrink-0 ${textColor} ${className}`}
    >
      <LogoMark size={size} variant={variant} />
      <span>SoloStack Tools</span>
    </span>
  );
};
