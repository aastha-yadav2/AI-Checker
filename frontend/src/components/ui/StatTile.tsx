import type React from 'react';
import { cn } from '../../utils/helpers';
import Card from './Card';

interface StatTileProps {
  label: string;
  value: React.ReactNode;
  icon?: React.ReactNode;
  /** Optional change indicator, e.g. "+23%". */
  change?: string;
  changePositive?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Compact metric card used on dashboards/analytics. Fully theme-aware.
 */
const StatTile: React.FC<StatTileProps> = ({
  label,
  value,
  icon,
  change,
  changePositive = true,
  className,
  style,
}) => {
  return (
    <Card padding="md" className={cn('animate-fade-in', className)} style={style}>
      <div className="mb-3 flex items-center gap-3">
        {icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
            {icon}
          </span>
        )}
        <span className="th-body text-sm font-medium">{label}</span>
      </div>
      <p className="th-heading mb-1 text-2xl font-bold">{value}</p>
      {change && (
        <span
          className={cn(
            'text-xs font-semibold',
            changePositive
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-red-600 dark:text-red-400',
          )}
        >
          {change}
        </span>
      )}
    </Card>
  );
};

export default StatTile;
