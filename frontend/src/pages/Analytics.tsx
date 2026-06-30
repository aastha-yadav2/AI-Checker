import type React from 'react';
import { BarChart3, TrendingUp, Users, Clock, Download, Calendar } from 'lucide-react';
import { Card, PageHeader, Button, StatTile } from '../components/ui';

const metrics = [
  { label: 'Time to Hire', value: '18 days', change: '-3 days', positive: true, icon: <Clock size={18} /> },
  { label: 'Application Rate', value: '42/week', change: '+23%', positive: true, icon: <TrendingUp size={18} /> },
  { label: 'Offer Accept Rate', value: '78%', change: '+5%', positive: true, icon: <Users size={18} /> },
  { label: 'AI Accuracy', value: '92%', change: '+2.1%', positive: true, icon: <BarChart3 size={18} /> },
];

const pipeline = [
  { stage: 'Applied', count: 384, width: '100%', color: 'from-primary-500 to-primary-400' },
  { stage: 'Screening', count: 186, width: '48%', color: 'from-accent-500 to-accent-400' },
  { stage: 'Interview', count: 72, width: '19%', color: 'from-amber-500 to-amber-400' },
  { stage: 'Offered', count: 28, width: '7%', color: 'from-emerald-500 to-emerald-400' },
  { stage: 'Hired', count: 18, width: '5%', color: 'from-emerald-400 to-teal-400' },
];

const skills = [
  { skill: 'React / TypeScript', demand: 89, supply: 72 },
  { skill: 'Python / ML', demand: 76, supply: 45 },
  { skill: 'Cloud / DevOps', demand: 68, supply: 58 },
  { skill: 'UI/UX Design', demand: 54, supply: 61 },
  { skill: 'Data Engineering', demand: 48, supply: 32 },
];

const Analytics: React.FC = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Recruitment insights and performance metrics."
        actions={
          <>
            <Button variant="secondary">
              <Calendar size={14} />
              Last 30 days
            </Button>
            <Button variant="secondary">
              <Download size={14} />
              Export
            </Button>
          </>
        }
      />

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <StatTile
            key={metric.label}
            label={metric.label}
            value={metric.value}
            icon={metric.icon}
            change={metric.change}
            changePositive={metric.positive}
            style={{ animationDelay: `${index * 80}ms` }}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Hiring Pipeline */}
        <Card>
          <h3 className="th-heading mb-4 text-lg font-semibold">Hiring Pipeline</h3>
          <div className="space-y-3">
            {pipeline.map((item) => (
              <div key={item.stage}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="th-body font-medium">{item.stage}</span>
                  <span className="th-heading font-semibold">{item.count}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-200 dark:bg-surface-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000`}
                    style={{ width: item.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Skills in Demand */}
        <Card>
          <h3 className="th-heading mb-4 text-lg font-semibold">Top Skills in Demand</h3>
          <div className="space-y-3">
            {skills.map((item) => (
              <div key={item.skill} className="rounded-xl p-3 transition-colors hover:th-surface">
                <div className="mb-2 flex items-center justify-between">
                  <span className="th-heading text-sm font-medium">{item.skill}</span>
                  <div className="flex gap-3 text-xs">
                    <span className="text-primary-600 dark:text-primary-400">Demand: {item.demand}%</span>
                    <span className="text-emerald-600 dark:text-emerald-400">Supply: {item.supply}%</span>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-200 dark:bg-surface-800">
                    <div className="h-full rounded-full bg-primary-500" style={{ width: `${item.demand}%` }} />
                  </div>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-200 dark:bg-surface-800">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${item.supply}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
