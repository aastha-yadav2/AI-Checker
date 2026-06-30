import { useState, useEffect, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { 
  ChevronDown, 
  ChevronUp, 
  Play, 
  Users,
  Target,
  Award,
  Sparkles,
  CheckCircle2,
  Info,
  AlertCircle,
  Search,
  Filter,
  Download,
  ArrowUpDown
} from 'lucide-react';
import { rankingService } from '../services/rankingService';
import type { RankingResult } from '../services/rankingService';

const MOCK_DATA: RankingResult[] = []; // empty mock data, rely on backend or empty state

export default function Rankings() {
  const [rankings, setRankings] = useState<RankingResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  // New states for controls
  const [searchQuery, setSearchQuery] = useState('');
  const [confidenceFilter, setConfidenceFilter] = useState('All');
  const [sortBy, setSortBy] = useState('finalScore');

  useEffect(() => {
    fetchRankings();
  }, []);

  const fetchRankings = async () => {
    setLoading(true);
    try {
      const data = await rankingService.getRankings();
      setRankings(data && data.length > 0 ? data : MOCK_DATA);
    } catch (err) {
      console.error('Failed to fetch rankings', err);
      setRankings(MOCK_DATA);
    } finally {
      setLoading(false);
    }
  };

  const handleRunRanking = async () => {
    setRunning(true);
    try {
      await rankingService.runRanking();
      await fetchRankings();
    } catch (err) {
      console.error('Failed to run ranking', err);
    } finally {
      setRunning(false);
    }
  };

  const toggleRow = (id: string) => {
    setExpandedRow(prev => prev === id ? null : id);
  };

  // Derived state for filtering and sorting
  const filteredAndSortedRankings = useMemo(() => {
    let result = [...rankings];

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(r => 
        r.candidateName?.toLowerCase().includes(q) || 
        r.role?.toLowerCase().includes(q)
      );
    }

    // Confidence filter
    if (confidenceFilter !== 'All') {
      result = result.filter(r => r.confidence === confidenceFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'finalScore') return b.finalScore - a.finalScore;
      if (sortBy === 'skillsScore') return b.skillsScore - a.skillsScore;
      if (sortBy === 'expScore') return b.expScore - a.expScore;
      if (sortBy === 'eduScore') return b.eduScore - a.eduScore;
      return 0;
    });

    return result;
  }, [rankings, searchQuery, confidenceFilter, sortBy]);

  const getChartData = () => {
    const buckets: Record<string, number> = { '90-100': 0, '80-89': 0, '70-79': 0, '<70': 0 };
    rankings.forEach(d => {
      if (d.finalScore >= 90) buckets['90-100']++;
      else if (d.finalScore >= 80) buckets['80-89']++;
      else if (d.finalScore >= 70) buckets['70-79']++;
      else buckets['<70']++;
    });
    return [
      { name: '90-100', count: buckets['90-100'] },
      { name: '80-89', count: buckets['80-89'] },
      { name: '70-79', count: buckets['70-79'] },
      { name: '<70', count: buckets['<70'] },
    ];
  };

  const getCommonMissingSkills = () => {
    const counts: Record<string, number> = {};
    rankings.forEach(d => {
      d.missingSkills?.forEach(skill => {
        counts[skill] = (counts[skill] || 0) + 1;
      });
    });
    return Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0, 5);
  };

  const renderProgressBar = (label: string, score: number, weight: string) => (
    <div className="flex-1 min-w-[80px]">
      <div className="flex justify-between text-[10px] th-muted mb-1 font-medium">
        <span>{label}</span>
        <span>{weight}</span>
      </div>
      <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full bg-blue-500 transition-all duration-500"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );

  const handleExportCSV = () => {
    if (!filteredAndSortedRankings.length) return;
    const headers = ['Rank,Candidate,Role,Final Score,Confidence,Semantic Score,Skills Score,Exp Score,Edu Score,Missing Skills'];
    const rows = filteredAndSortedRankings.map(r => 
      `${r.rank},"${r.candidateName}","${r.role}",${r.finalScore},${r.confidence},${r.semanticScore},${r.skillsScore},${r.expScore},${r.eduScore},"${r.missingSkills?.join(', ') || ''}"`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "rankings.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold th-heading flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-blue-500" />
            AI Ranking Engine
          </h1>
          <p className="th-muted mt-1">Intelligent, explainable candidate ranking</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="glass-card px-4 py-2 flex items-center gap-3">
            <Users className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-xs th-muted">Total Ranked</p>
              <p className="font-bold th-heading">{rankings.length}</p>
            </div>
          </div>
          <button 
            onClick={handleExportCSV}
            disabled={filteredAndSortedRankings.length === 0}
            className="bg-white dark:bg-slate-800 border th-border th-body px-4 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <button 
            onClick={handleRunRanking}
            disabled={running}
            className="gradient-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg hover:shadow-blue-500/25 disabled:opacity-50"
          >
            {running ? (
              <span className="animate-pulse flex items-center gap-2">
                 Analyzing...
              </span>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Run Engine
              </>
            )}
          </button>
        </div>
      </div>

      {/* Visualizations (Top Row) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Score Distribution Chart */}
        <div className="glass-card p-6 flex flex-col h-64">
          <h3 className="text-lg font-semibold th-heading mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-500" />
            Ranking Histogram
          </h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={getChartData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.2)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {getChartData().map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : index === 1 ? '#60a5fa' : index === 2 ? '#93c5fd' : '#cbd5e1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skills Gap Overview */}
        <div className="glass-card p-6 h-64">
          <h3 className="text-lg font-semibold th-heading mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-400" />
            Skills Gap Overview
          </h3>
          <p className="text-sm th-muted mb-4">Most frequently missing requirements:</p>
          <div className="space-y-3 overflow-y-auto pr-2" style={{ maxHeight: '130px' }}>
            {getCommonMissingSkills().map(([skill, count]) => (
              <div key={skill} className="flex items-center justify-between">
                <span className="th-heading font-medium text-sm truncate w-1/2">{skill}</span>
                <div className="flex items-center gap-2 w-1/2 justify-end">
                  <div className="h-2 w-24 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-400 rounded-full"
                      style={{ width: `${(count / Math.max(1, rankings.length)) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs th-muted w-8 text-right">{count}</span>
                </div>
              </div>
            ))}
            {getCommonMissingSkills().length === 0 && (
              <p className="th-muted italic text-sm">No significant skill gaps found.</p>
            )}
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border th-border">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search candidates..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border th-border bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              value={confidenceFilter}
              onChange={(e) => setConfidenceFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border th-border bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
            >
              <option value="All">All Confidence Levels</option>
              <option value="High">High Confidence</option>
              <option value="Medium">Medium Confidence</option>
              <option value="Low">Low Confidence</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg border th-border bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
            >
              <option value="finalScore">Sort by Final Score</option>
              <option value="skillsScore">Sort by Skills Match</option>
              <option value="expScore">Sort by Experience Match</option>
              <option value="eduScore">Sort by Education Match</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Table / List Area */}
      <div className="space-y-4">
        {loading && <div className="text-center p-12 th-muted animate-pulse">Loading intelligent rankings...</div>}
        
        {!loading && filteredAndSortedRankings.length === 0 && (
          <div className="text-center p-12 border th-border rounded-xl border-dashed">
            <Users className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-medium th-heading">No candidates found</h3>
            <p className="text-sm th-muted mt-1">Try adjusting your filters or search query.</p>
          </div>
        )}
        
        {!loading && filteredAndSortedRankings.map((candidate, idx) => (
          <div key={candidate.id} className="glass-card flex flex-col overflow-hidden animate-slide-in-left group">
            <div className="p-5 flex flex-col lg:flex-row gap-6 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                 onClick={() => toggleRow(candidate.id)}>
              
              {/* Rank & Basic Info */}
              <div className="flex items-center gap-5 lg:w-1/3 w-full">
                <div className={`w-12 h-12 flex items-center justify-center rounded-2xl font-bold text-xl shrink-0
                  ${idx === 0 ? 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400' : 
                    idx === 1 ? 'bg-slate-100 text-slate-600 dark:bg-slate-500/20 dark:text-slate-300' : 
                    idx === 2 ? 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' : 
                    'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'}`}
                >
                  #{idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg th-heading truncate group-hover:text-blue-500 transition-colors">{candidate.candidateName}</h3>
                  <p className="text-sm th-muted truncate">{candidate.role || 'Candidate'}</p>
                  
                  <div className="mt-2 flex flex-wrap gap-1">
                    {candidate.missingSkills?.slice(0, 3).map(skill => (
                      <span key={skill} className="px-2 py-0.5 rounded text-[10px] font-medium bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400 border border-red-200 dark:border-red-500/20">
                        Missing: {skill}
                      </span>
                    ))}
                    {(candidate.missingSkills?.length || 0) > 3 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border th-border">
                        +{(candidate.missingSkills?.length || 0) - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="flex gap-4 w-full lg:w-1/2 overflow-x-auto pb-2 lg:pb-0 hide-scrollbar" onClick={(e) => e.stopPropagation()}>
                {renderProgressBar('Semantic', candidate.semanticScore, '40%')}
                {renderProgressBar('Skills', candidate.skillsScore, '20%')}
                {renderProgressBar('Experience', candidate.expScore, '15%')}
                {renderProgressBar('Education', candidate.eduScore, '10%')}
                {renderProgressBar('Signals', candidate.signalsScore, '10%')}
              </div>

              {/* Final Score & Expand */}
              <div className="flex items-center justify-between lg:justify-end gap-6 w-full lg:w-1/6 shrink-0">
                <div className="text-center">
                  <div className="text-3xl font-extrabold gradient-text">{candidate.finalScore}</div>
                  <div className={`text-xs font-semibold mt-1 px-2 py-0.5 rounded-full inline-block
                    ${candidate.confidence === 'High' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' : 
                      candidate.confidence === 'Medium' ? 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400' : 
                      'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'}`}
                  >
                    {candidate.confidence} Match
                  </div>
                </div>
                
                <button 
                  className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-blue-500"
                  title="View Insights"
                >
                  {expandedRow === candidate.id ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* Expandable Panel */}
            {expandedRow === candidate.id && (
              <div className="border-t th-border p-6 bg-slate-50 dark:bg-slate-900/50 flex flex-col md:flex-row gap-8 animate-fade-in">
                
                <div className="flex-1 space-y-4">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-green-600 dark:text-green-400 mb-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Strengths
                    </h4>
                    <ul className="space-y-1">
                      {candidate.insights?.strengths?.map((strength, i) => (
                        <li key={i} className="text-sm th-body flex items-start gap-2">
                          <span className="text-green-500 mt-0.5">•</span>
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 mb-2">
                      <Info className="w-4 h-4" />
                      Improvement Suggestions
                    </h4>
                    <ul className="space-y-1">
                      {candidate.insights?.improvements?.map((imp, i) => (
                        <li key={i} className="text-sm th-body flex items-start gap-2">
                          <span className="text-blue-500 mt-0.5">•</span>
                          {imp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex-1">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-purple-600 dark:text-purple-400 mb-2">
                    <Award className="w-4 h-4" />
                    AI Reasoning
                  </h4>
                  <p className="text-sm th-body bg-purple-50 dark:bg-purple-500/10 p-3 rounded-lg border border-purple-100 dark:border-purple-500/20">
                    {candidate.insights?.reason}
                  </p>
                </div>
                
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
