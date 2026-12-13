import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const PAD_CLASSES = {
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  interactive = false,
  padding = 'md',
}) => {
  const interactiveClasses = interactive
    ? 'transition-colors duration-150 hover:border-[var(--color-primary)]'
    : '';

  return (
    <div
      className={`min-w-0 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] ${PAD_CLASSES[padding]} ${interactiveClasses} ${className}`}
    >
      {children}
    </div>
  );
};
