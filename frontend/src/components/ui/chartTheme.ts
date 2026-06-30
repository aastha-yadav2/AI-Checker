import { useTheme } from '../../context/ThemeContext';

export interface ChartTheme {
  axis: string;
  grid: string;
  cursorFill: string;
  tooltip: {
    backgroundColor: string;
    border: string;
    borderRadius: string;
    color: string;
    boxShadow: string;
  };
  /** Ordered palette for bars/series, safe in both themes. */
  palette: string[];
}

/**
 * Returns Recharts styling values that adapt to the active theme.
 * Replaces the hardcoded `#1e293b` tooltips that looked broken in light mode.
 */
export const useChartTheme = (): ChartTheme => {
  const { isDark } = useTheme();

  return {
    axis: isDark ? '#94a3b8' : '#64748b',
    grid: isDark ? 'rgba(148, 163, 184, 0.15)' : 'rgba(100, 116, 139, 0.15)',
    cursorFill: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.04)',
    tooltip: {
      backgroundColor: isDark ? '#1e293b' : '#ffffff',
      border: isDark ? '1px solid rgba(148,163,184,0.15)' : '1px solid rgba(226,232,240,0.9)',
      borderRadius: '12px',
      color: isDark ? '#f1f5f9' : '#0f172a',
      boxShadow: isDark
        ? '0 8px 24px rgba(0,0,0,0.4)'
        : '0 8px 24px rgba(15,23,42,0.12)',
    },
    palette: ['#3b82f6', '#60a5fa', '#93c5fd', '#cbd5e1', '#8b5cf6'],
  };
};
