import type React from 'react';
import { useTheme } from '../context/ThemeContext';
import type { SkillDistribution, ExperienceDistribution, MatchScoreBucket } from '../data/mockData';

// ─── Skill Distribution Chart ───────────────────────────────────
interface SkillChartProps {
  data: SkillDistribution[];
}

export const SkillDistributionChart: React.FC<SkillChartProps> = ({ data }) => {
  const { isDark } = useTheme();

  return (
    <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <h3 className={`text-base font-semibold mb-4 ${isDark ? 'text-white' : 'text-surface-900'}`}>
        Skill Distribution
      </h3>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.skill}>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className={`font-medium ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>
                {item.skill}
              </span>
              <span className={`text-xs font-semibold ${isDark ? 'text-surface-100' : 'text-surface-800'}`}>
                {item.count} candidates
              </span>
            </div>
            <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-surface-900' : 'bg-surface-200'}`}>
              <div
                className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000 ease-out`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Experience Distribution Chart ──────────────────────────────
interface ExperienceChartProps {
  data: ExperienceDistribution[];
}

export const ExperienceDistributionChart: React.FC<ExperienceChartProps> = ({ data }) => {
  const { isDark } = useTheme();
  const maxCount = Math.max(...data.map((d) => d.count));

  return (
    <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: '300ms' }}>
      <h3 className={`text-base font-semibold mb-4 ${isDark ? 'text-white' : 'text-surface-900'}`}>
        Experience Distribution
      </h3>
      <div className="flex items-end gap-3 h-40">
        {data.map((item, idx) => {
          const height = (item.count / maxCount) * 100;
          return (
            <div key={item.range} className="flex-1 flex flex-col items-center gap-2">
              <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-surface-800'}`}>
                {item.percentage}%
              </span>
              <div
                className="w-full rounded-t-lg bg-gradient-to-t from-primary-600 to-accent-400 transition-all duration-700 ease-out hover:opacity-80"
                style={{
                  height: `${height}%`,
                  animationDelay: `${idx * 120}ms`,
                }}
              />
              <span className={`text-[10px] font-medium text-center ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                {item.range}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── Match Score Overview Chart ─────────────────────────────────
interface MatchScoreChartProps {
  data: MatchScoreBucket[];
}

const scoreColors = [
  'bg-emerald-500',
  'bg-primary-500',
  'bg-accent-500',
  'bg-amber-500',
  'bg-red-400',
];

export const MatchScoreOverviewChart: React.FC<MatchScoreChartProps> = ({ data }) => {
  const { isDark } = useTheme();
  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: '400ms' }}>
      <h3 className={`text-base font-semibold mb-4 ${isDark ? 'text-white' : 'text-surface-900'}`}>
        Match Score Overview
      </h3>

      {/* Horizontal stacked bar */}
      <div className={`w-full h-4 rounded-full overflow-hidden flex ${isDark ? 'bg-surface-900' : 'bg-surface-200'}`}>
        {data.map((item, idx) => (
          <div
            key={item.range}
            className={`h-full ${scoreColors[idx]} transition-all duration-1000`}
            style={{ width: `${(item.count / total) * 100}%` }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 space-y-2">
        {data.map((item, idx) => (
          <div key={item.range} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${scoreColors[idx]}`} />
              <span className={`text-xs font-medium ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>
                {item.range}
              </span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${isDark ? 'bg-surface-800 text-surface-200' : 'bg-surface-100 text-surface-500'}`}>
                {item.label}
              </span>
            </div>
            <span className={`text-xs font-bold ${isDark ? 'text-white' : 'text-surface-800'}`}>
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
