import React from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

export type CalloutTone = 'info' | 'success' | 'warning' | 'danger';

interface CalloutProps {
  tone?: CalloutTone;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const TONE_MAP: Record<
  CalloutTone,
  { container: string; iconColor: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  info: {
    container:
      'bg-[var(--color-primary-soft)] border-[var(--color-border-strong)] text-[var(--color-text)]',
    iconColor: 'text-[var(--color-primary-text)]',
    Icon: Info,
  },
  success: {
    container:
      'bg-[var(--color-success-bg)] border-[var(--color-success-border)] text-[var(--color-text)]',
    iconColor: 'text-[var(--color-success)]',
    Icon: CheckCircle2,
  },
  warning: {
    container:
      'bg-[var(--color-warning-bg)] border-[var(--color-warning-border)] text-[var(--color-text)]',
    iconColor: 'text-[var(--color-warning)]',
    Icon: AlertTriangle,
  },
  danger: {
    container:
      'bg-[var(--color-danger-bg)] border-[var(--color-danger-border)] text-[var(--color-text)]',
    iconColor: 'text-[var(--color-danger)]',
    Icon: XCircle,
  },
};

export const Callout: React.FC<CalloutProps> = ({
  tone = 'info',
  title,
  children,
  className = '',
}) => {
  const cfg = TONE_MAP[tone];
  const Icon = cfg.Icon;

  return (
    <div
      className={`rounded-[10px] border p-4 sm:p-5 flex items-start gap-3 text-sm leading-relaxed ${cfg.container} ${className}`}
    >
      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${cfg.iconColor}`} aria-hidden="true" />
      <div className="space-y-1">
        {title && <p className="font-bold text-[var(--color-text)]">{title}</p>}
        <div className="text-[var(--color-text-muted)]">{children}</div>
      </div>
    </div>
  );
};
