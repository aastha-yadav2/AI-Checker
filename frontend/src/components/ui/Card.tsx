import type React from 'react';
import { cn } from '../../utils/helpers';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Padding preset. Defaults to `md` (p-5). */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: 'div' | 'section' | 'article';
}

const paddingMap: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

/**
 * Theme-aware surface card. Uses the global `.glass-card` token which already
 * handles both light and dark modes, so it never hardcodes colors.
 */
const Card: React.FC<CardProps> = ({
  padding = 'md',
  as: Tag = 'div',
  className,
  children,
  ...rest
}) => {
  return (
    <Tag className={cn('glass-card', paddingMap[padding], className)} {...rest}>
      {children}
    </Tag>
  );
};

export default Card;
