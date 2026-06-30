import type React from 'react';
import { cn } from '../../utils/helpers';

interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional leading icon rendered next to the title. */
  icon?: React.ReactNode;
  /** Right-aligned actions (buttons, etc.). */
  actions?: React.ReactNode;
  className?: string;
}

/**
 * Consistent page title block used across all app pages. Replaces the many
 * ad-hoc header markup variations and keeps typography/spacing uniform.
 */
const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  icon,
  actions,
  className,
}) => {
  return (
    <header
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        <h1 className="th-heading flex items-center gap-3 text-2xl font-bold tracking-tight font-heading">
          {icon}
          <span className="text-balance">{title}</span>
        </h1>
        {description && (
          <p className="th-muted mt-1 text-sm leading-relaxed text-pretty">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
};

export default PageHeader;
