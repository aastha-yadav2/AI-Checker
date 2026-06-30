import type React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import type { RankedCandidate } from '../data/mockData';

interface TopCandidatesTableProps {
  data: RankedCandidate[];
}

const statusStyles: Record<RankedCandidate['status'], { text: string; bg: string }> = {
  shortlisted: { text: 'text-primary-400', bg: 'bg-primary-500/10' },
  interviewing: { text: 'text-accent-400', bg: 'bg-accent-500/10' },
  offered: { text: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  new: { text: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  rejected: { text: 'text-red-400', bg: 'bg-red-400/10' },
};

const avatarGradients = [
  'from-primary-500 to-primary-700',
  'from-accent-500 to-accent-700',
  'from-emerald-500 to-emerald-700',
  'from-amber-500 to-orange-600',
  'from-pink-500 to-rose-600',
  'from-cyan-500 to-teal-600',
];

const TopCandidatesTable: React.FC<TopCandidatesTableProps> = ({ data }) => {
  const { isDark } = useTheme();

  return (
    <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center justify-between p-5 pb-0">
        <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-surface-900'}`}>
          Top Ranked Candidates
        </h3>
        <button className="flex items-center gap-1 text-xs text-primary-500 hover:text-primary-400 font-medium transition-colors">
          View All <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="overflow-x-auto p-5 pt-4">
        <table className="w-full">
          <thead>
            <tr className={`border-b ${isDark ? 'border-white/5' : 'border-surface-200'}`}>
              {['Candidate', 'Experience', 'Match Score', 'Status', ''].map((h) => (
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
            {data.map((candidate, idx) => {
              const s = statusStyles[candidate.status];
              return (
                <tr
                  key={candidate.id}
                  className={`border-b last:border-b-0 transition-colors duration-150 animate-fade-in ${
                    isDark ? 'border-white/3 hover:bg-white/2' : 'border-surface-100 hover:bg-surface-50'
                  }`}
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg bg-gradient-to-br ${
                          avatarGradients[idx % avatarGradients.length]
                        } flex items-center justify-center text-[11px] font-bold text-white`}
                      >
                        {candidate.avatar}
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-surface-800'}`}>
                          {candidate.name}
                        </p>
                        <p className={`text-[11px] ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                          {candidate.topSkill}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className={`text-sm ${isDark ? 'text-surface-100' : 'text-surface-700'}`}>
                      {candidate.experience}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-16 h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-surface-900' : 'bg-surface-200'}`}>
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-400 transition-all duration-700"
                          style={{ width: `${candidate.matchScore}%` }}
                        />
                      </div>
                      <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-surface-800'}`}>
                        {candidate.matchScore}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${s.text} ${s.bg}`}>
                      {candidate.status}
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
                      View Profile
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

export default TopCandidatesTable;
