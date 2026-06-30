import type React from 'react';
import { cn } from '../../utils/helpers';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<Variant, string> = {
  // gradient-primary token already produces readable white text in both themes
  primary:
    'gradient-primary text-white shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 hover:scale-[1.02]',
  // theme-aware elevated surface + body text + border
  secondary:
    'th-surface-elevated th-body border th-border hover:border-primary-500/50',
  ghost: 'th-body hover:th-surface',
};

const sizes: Record<Size, string> = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-4 py-2.5 text-sm',
};

/**
 * Theme-aware button. Never hardcodes light/dark colors — relies on the
 * `gradient-primary` and `th-*` tokens so it adapts automatically.
 */
const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}) => {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
};

export default Button;
