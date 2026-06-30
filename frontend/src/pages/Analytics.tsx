import type React from 'react';
import { BarChart3, TrendingUp, Users, Clock, Download, Calendar } from 'lucide-react';

const Analytics: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Analytics</h1>
          <p className="text-surface-200 mt-1 text-sm">
            Recruitment insights and performance metrics.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/5 bg-surface-900/40 text-sm text-surface-200 hover:text-white hover:border-white/10 transition-all">
            <Calendar size={14} />
            Last 30 days
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/5 bg-surface-900/40 text-sm text-surface-200 hover:text-white hover:border-white/10 transition-all">
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Time to Hire',
            value: '18 days',
            change: '-3 days',
            positive: true,
            icon: <Clock size={20} />,
          },
          {
            label: 'Application Rate',
            value: '42/week',
            change: '+23%',
            positive: true,
            icon: <TrendingUp size={20} />,
          },
          {
            label: 'Offer Accept Rate',
            value: '78%',
            change: '+5%',
            positive: true,
            icon: <Users size={20} />,
          },
          {
            label: 'AI Accuracy',
            value: '92%',
            change: '+2.1%',
            positive: true,
            icon: <BarChart3 size={20} />,
          },
        ].map((metric, index) => (
          <div
            key={metric.label}
            className="glass-card p-5 animate-fade-in"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-surface-200">{metric.icon}</span>
              <span className="text-sm font-medium text-surface-200">{metric.label}</span>
            </div>
            <p className="text-2xl font-bold text-white mb-1">{metric.value}</p>
            <span
              className={`text-xs font-semibold ${
                metric.positive ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {metric.change}
            </span>
          </div>
        ))}
      </div>

      {/* Chart Placeholders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Hiring Pipeline */}
        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold text-white mb-4">Hiring Pipeline</h3>
          <div className="space-y-3">
            {[
              { stage: 'Applied', count: 384, width: '100%', color: 'from-primary-500 to-primary-400' },
              { stage: 'Screening', count: 186, width: '48%', color: 'from-accent-500 to-accent-400' },
              { stage: 'Interview', count: 72, width: '19%', color: 'from-amber-500 to-amber-400' },
              { stage: 'Offered', count: 28, width: '7%', color: 'from-emerald-500 to-emerald-400' },
              { stage: 'Hired', count: 18, width: '5%', color: 'from-emerald-400 to-teal-400' },
            ].map((item) => (
              <div key={item.stage}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-surface-200 font-medium">{item.stage}</span>
                  <span className="text-white font-semibold">{item.count}</span>
                </div>
                <div className="w-full h-2 bg-surface-900 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000`}
                    style={{ width: item.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Skills in Demand */}
        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold text-white mb-4">Top Skills in Demand</h3>
          <div className="space-y-3">
            {[
              { skill: 'React / TypeScript', demand: 89, supply: 72 },
              { skill: 'Python / ML', demand: 76, supply: 45 },
              { skill: 'Cloud / DevOps', demand: 68, supply: 58 },
              { skill: 'UI/UX Design', demand: 54, supply: 61 },
              { skill: 'Data Engineering', demand: 48, supply: 32 },
            ].map((item) => (
              <div key={item.skill} className="p-3 rounded-xl hover:bg-white/3 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-surface-100">{item.skill}</span>
                  <div className="flex gap-3 text-xs">
                    <span className="text-primary-400">Demand: {item.demand}%</span>
                    <span className="text-emerald-400">Supply: {item.supply}%</span>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <div className="flex-1 h-1.5 bg-surface-900 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary-500"
                      style={{ width: `${item.demand}%` }}
                    />
                  </div>
                  <div className="flex-1 h-1.5 bg-surface-900 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${item.supply}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
