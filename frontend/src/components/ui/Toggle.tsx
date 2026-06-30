import type React from 'react';
import { cn } from '../../utils/helpers';

interface ToggleProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

/**
 * Controlled labeled switch. Theme-aware track/thumb colors.
 */
const Toggle: React.FC<ToggleProps> = ({
  label,
  description,
  checked,
  onChange,
  className,
}) => {
  return (
    <div className={cn('flex items-center justify-between gap-4 py-3', className)}>
      <div className="min-w-0">
        <p className="th-heading text-sm font-medium">{label}</p>
        {description && <p className="th-muted mt-0.5 text-xs leading-relaxed">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative h-6 w-11 flex-shrink-0 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40',
          checked ? 'bg-primary-600' : 'bg-surface-300 dark:bg-surface-700',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200',
            checked && 'translate-x-5',
          )}
        />
      </button>
    </div>
  );
};

export default Toggle;
