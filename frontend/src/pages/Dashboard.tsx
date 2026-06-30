import type React from 'react';
import { useTheme } from '../context/ThemeContext';
import StatCard from '../components/StatCard';
import QuickActions from '../components/QuickActions';
import RecentJobsTable from '../components/RecentJobsTable';
import TopCandidatesTable from '../components/TopCandidatesTable';
import DemoMode from '../components/DemoMode';
import { SkillDistributionChart, ExperienceDistributionChart, MatchScoreOverviewChart } from '../components/AnalyticsCharts';

import {
  dashboardStats,
  recentJobs,
  topRankedCandidates,
  skillDistribution,
  experienceDistribution,
  matchScoreOverview
} from '../data/mockData';

const Dashboard: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <div className="space-y-6">
      <DemoMode />
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-surface-900'}`}>
            Welcome back, <span className="gradient-text">Recruiter</span>
          </h1>
          <p className={`mt-1 text-sm ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
            Here's what's happening with your recruitment pipeline today.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {dashboardStats.map((stat, idx) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
            icon={stat.icon}
            gradient={stat.gradient}
            delay={idx * 50}
          />
        ))}
      </div>

      {/* Main Content Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content (Spans 2 columns on large screens) */}
        <div className="lg:col-span-2 space-y-6">
          <RecentJobsTable data={recentJobs.slice(0, 4)} />
          <TopCandidatesTable data={topRankedCandidates.slice(0, 5)} />
          
          {/* Analytics Previews Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SkillDistributionChart data={skillDistribution} />
            <ExperienceDistributionChart data={experienceDistribution} />
          </div>
        </div>

        {/* Right Column - Side Panel */}
        <div className="space-y-6">
          <QuickActions />
          <MatchScoreOverviewChart data={matchScoreOverview} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
