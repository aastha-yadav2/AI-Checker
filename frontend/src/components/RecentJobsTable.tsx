import type React from 'react';
import { Eye, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import type { RecentJob } from '../data/mockData';

interface RecentJobsTableProps {
  data: RecentJob[];
}

const statusStyles: Record<RecentJob['status'], { dot: string; text: string; bg: string }> = {
  active: { dot: 'bg-emerald-500', text: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  paused: { dot: 'bg-amber-500', text: 'text-amber-500', bg: 'bg-amber-500/10' },
  closed: { dot: 'bg-red-400', text: 'text-red-400', bg: 'bg-red-400/10' },
  draft: { dot: 'bg-surface-400', text: 'text-surface-400', bg: 'bg-surface-400/10' },
};

const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const RecentJobsTable: React.FC<RecentJobsTableProps> = ({ data }) => {
  const { isDark } = useTheme();

  return (
    <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: '100ms' }}>
      <div className="flex items-center justify-between p-5 pb-0">
        <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-surface-900'}`}>
          Recent Job Descriptions
        </h3>
        <button className="flex items-center gap-1 text-xs text-primary-500 hover:text-primary-400 font-medium transition-colors">
          View All <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="overflow-x-auto p-5 pt-4">
        <table className="w-full">
          <thead>
            <tr className={`border-b ${isDark ? 'border-white/5' : 'border-surface-200'}`}>
              {['Job Title', 'Company', 'Status', 'Uploaded', ''].map((h) => (
                <th
                  key={h || 'actions'}
                  className={`text-left pb-3 text-xs font-semibold uppercase tracking-wider ${
                    isDark ? 'text-surface-200' : 'text-surface-400'
                  } ${h === '' ? 'text-right' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((job, idx) => {
              const s = statusStyles[job.status];
              return (
                <tr
                  key={job.id}
                  className={`border-b last:border-b-0 transition-colors duration-150 animate-fade-in ${
                    isDark ? 'border-white/3 hover:bg-white/2' : 'border-surface-100 hover:bg-surface-50'
                  }`}
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <td className="py-3.5 pr-4">
                    <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-surface-800'}`}>
                      {job.title}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className={`text-sm ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>
                      {job.company}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${s.text} ${s.bg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                      {job.status}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className={`text-sm ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                      {formatDate(job.uploadedDate)}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                        isDark
                          ? 'text-primary-400 hover:bg-primary-600/10 hover:text-primary-300'
                          : 'text-primary-600 hover:bg-primary-50 hover:text-primary-700'
                      }`}
                    >
                      <Eye size={13} />
                      View
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentJobsTable;
