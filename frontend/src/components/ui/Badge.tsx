import type React from 'react';
import { cn } from '../../utils/helpers';

type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

/**
 * Small status pill. Tones use color/10 backgrounds + colored text that read
 * correctly in both light and dark themes.
 */
const tones: Record<Tone, string> = {
  neutral: 'th-surface-elevated th-body border th-border',
  primary: 'bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20',
  success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20',
  danger: 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20',
};

const Badge: React.FC<BadgeProps> = ({ tone = 'neutral', className, children, ...rest }) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
};

export default Badge;
