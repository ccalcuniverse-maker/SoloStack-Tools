import React from 'react';

interface ToolAvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

function getInitials(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9\s.]/g, ' ').trim();
  const words = cleaned.split(/[\s.]+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

/**
 * Neutral initials avatar—strictly avoids vendor logos and trademarked imagery.
 */
export const ToolAvatar: React.FC<ToolAvatarProps> = ({
  name,
  size = 'md',
  className = '',
}) => {
  const initials = getInitials(name);
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-[10px] border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] font-bold tracking-tight text-[var(--color-text)] shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      {initials}
    </span>
  );
};
