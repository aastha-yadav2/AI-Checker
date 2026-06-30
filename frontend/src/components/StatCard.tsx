import type React from 'react';
import { Users, Briefcase, Trophy, Target, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  gradient: string;
  delay?: number;
}

const iconMap: Record<string, React.ReactNode> = {
  users: <Users size={22} className="text-white" />,
  briefcase: <Briefcase size={22} className="text-white" />,
  trophy: <Trophy size={22} className="text-white" />,
  target: <Target size={22} className="text-white" />,
};

const trendIcon = (type: 'positive' | 'negative' | 'neutral') => {
  if (type === 'positive') return <TrendingUp size={14} />;
  if (type === 'negative') return <TrendingDown size={14} />;
  return <Minus size={14} />;
};

const StatCard: React.FC<StatCardProps> = ({ title, value, change, changeType, icon, gradient, delay = 0 }) => {
  const { isDark } = useTheme();

  return (
    <div
      className="glass-card p-5 group animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className={`text-sm font-medium ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
            {title}
          </p>
          <p className={`text-3xl font-bold tracking-tight animate-count-up ${isDark ? 'text-white' : 'text-surface-900'}`}>
            {value}
          </p>
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold ${
                changeType === 'positive'
                  ? 'text-emerald-500'
                  : changeType === 'negative'
                  ? 'text-red-500'
                  : isDark ? 'text-surface-400' : 'text-surface-500'
              }`}
            >
              {trendIcon(changeType)}
              {change}
            </span>
            <span className={`text-xs ${isDark ? 'text-surface-700' : 'text-surface-400'}`}>
              vs last month
            </span>
          </div>
        </div>
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          {iconMap[icon] || <Target size={22} className="text-white" />}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
