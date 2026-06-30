import type React from 'react';
import { Upload, FileText, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const QuickActions: React.FC = () => {
  const { isDark } = useTheme();

  const actions = [
    {
      label: 'Upload Job Description',
      description: 'Add a new JD for AI matching',
      icon: <FileText size={20} />,
      gradient: 'from-primary-600 to-primary-500',
      shadow: 'shadow-primary-600/20 hover:shadow-primary-600/40',
    },
    {
      label: 'Upload Candidate Dataset',
      description: 'Import resumes for analysis',
      icon: <Upload size={20} />,
      gradient: 'from-accent-600 to-accent-500',
      shadow: 'shadow-accent-600/20 hover:shadow-accent-600/40',
    },
    {
      label: 'Start AI Ranking',
      description: 'Run semantic candidate ranking',
      icon: <Sparkles size={20} />,
      gradient: 'from-emerald-600 to-emerald-500',
      shadow: 'shadow-emerald-600/20 hover:shadow-emerald-600/40',
    },
  ];

  return (
    <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: '150ms' }}>
      <h3 className={`text-base font-semibold mb-4 ${isDark ? 'text-white' : 'text-surface-900'}`}>
        Quick Actions
      </h3>
      <div className="space-y-2.5">
        {actions.map((action) => (
          <button
            key={action.label}
            className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all duration-200 group ${
              isDark
                ? 'hover:bg-white/5 border border-white/5 hover:border-white/10'
                : 'hover:bg-surface-50 border border-surface-200 hover:border-primary-200'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center text-white shadow-lg ${action.shadow} group-hover:scale-110 transition-transform duration-300`}
            >
              {action.icon}
            </div>
            <div>
              <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-surface-800'}`}>
                {action.label}
              </p>
              <p className={`text-xs ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                {action.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
