import { useState, useEffect } from 'react';
import { Scale, Search, ArrowRightLeft, Check, X, Printer } from 'lucide-react';
import { rankingService, RankingResult } from '../services/rankingService';
import { insightsService } from '../services/insightsService';

export default function Compare() {
  const [candidates, setCandidates] = useState<RankingResult[]>([]);
  const [search1, setSearch1] = useState('');
  const [search2, setSearch2] = useState('');
  const [selected1, setSelected1] = useState<string | null>(null);
  const [selected2, setSelected2] = useState<string | null>(null);
  const [compareData, setCompareData] = useState<{ candidate1: any; candidate2: any } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch base list to populate search dropdowns
    rankingService.getRankings().then(data => {
      setCandidates(data);
      if (data.length >= 2) {
        setSelected1(data[0].id);
        setSelected2(data[1].id);
      }
    });
  }, []);

  useEffect(() => {
    if (selected1 && selected2) {
      loadComparison(selected1, selected2);
    }
  }, [selected1, selected2]);

  const loadComparison = async (id1: string, id2: string) => {
    setLoading(true);
    try {
      const data = await insightsService.compareCandidates(id1, id2);
      setCompareData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered1 = candidates.filter(c => c.candidateName.toLowerCase().includes(search1.toLowerCase()));
  const filtered2 = candidates.filter(c => c.candidateName.toLowerCase().includes(search2.toLowerCase()));

  const handlePrint = () => {
    window.print();
  };

  const renderMetric = (label: string, val1: string | number, val2: string | number, isScore = false) => {
    const isVal1Better = isScore && typeof val1 === 'number' && typeof val2 === 'number' && val1 > val2;
    const isVal2Better = isScore && typeof val1 === 'number' && typeof val2 === 'number' && val2 > val1;

    return (
      <div className="grid grid-cols-3 items-center py-4 border-b th-border last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
        <div className={`text-center font-medium ${isVal1Better ? 'text-blue-600 dark:text-blue-400' : 'th-heading'}`}>
          {val1}
        </div>
        <div className="text-center text-sm font-semibold th-muted uppercase tracking-wider">
          {label}
        </div>
        <div className={`text-center font-medium ${isVal2Better ? 'text-blue-600 dark:text-blue-400' : 'th-heading'}`}>
          {val2}
        </div>
      </div>
    );
  };

  const renderList = (list: string[]) => (
    <ul className="text-sm th-body space-y-1 text-center">
      {list && list.length > 0 ? list.map((item, i) => <li key={i}>{item}</li>) : <li className="italic th-muted">None</li>}
    </ul>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in print-area">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold th-heading flex items-center gap-3">
            <Scale className="w-8 h-8 text-blue-500" />
            Candidate Comparison
          </h1>
          <p className="th-muted mt-1">Side-by-side detailed evaluation</p>
        </div>
        <button 
          onClick={handlePrint}
          className="bg-white dark:bg-slate-800 border th-border th-body px-4 py-2 rounded-xl font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm no-print"
        >
          <Printer className="w-4 h-4" />
          Print / PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 no-print">
        {/* Candidate 1 Selector */}
        <div className="glass-card p-6 space-y-4">
          <label className="text-sm font-bold th-heading">Candidate 1</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={search1}
              onChange={(e) => setSearch1(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border th-border bg-white dark:bg-slate-800 focus:outline-none"
            />
          </div>
          <select 
            size={4}
            className="w-full border th-border rounded-lg bg-white dark:bg-slate-800 p-2 text-sm"
            value={selected1 || ''}
            onChange={(e) => setSelected1(e.target.value)}
          >
            {filtered1.map(c => <option key={c.id} value={c.id}>{c.candidateName} ({c.role})</option>)}
          </select>
        </div>

        {/* Candidate 2 Selector */}
        <div className="glass-card p-6 space-y-4">
          <label className="text-sm font-bold th-heading">Candidate 2</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={search2}
              onChange={(e) => setSearch2(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border th-border bg-white dark:bg-slate-800 focus:outline-none"
            />
          </div>
          <select 
            size={4}
            className="w-full border th-border rounded-lg bg-white dark:bg-slate-800 p-2 text-sm"
            value={selected2 || ''}
            onChange={(e) => setSelected2(e.target.value)}
          >
            {filtered2.map(c => <option key={c.id} value={c.id}>{c.candidateName} ({c.role})</option>)}
          </select>
        </div>
      </div>

      {loading && <div className="text-center p-8 th-muted animate-pulse">Loading comparison data...</div>}

      {!loading && compareData && (
        <div className="glass-card overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-3 bg-slate-50 dark:bg-slate-900/50 border-b th-border p-6 items-center">
            <div className="text-center">
              <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400">{compareData.candidate1.candidateName}</h2>
              <p className="text-sm th-muted">{compareData.candidate1.role}</p>
            </div>
            <div className="flex justify-center">
              <div className="p-3 bg-white dark:bg-slate-800 rounded-full border th-border shadow-sm text-slate-400">
                <ArrowRightLeft className="w-5 h-5" />
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400">{compareData.candidate2.candidateName}</h2>
              <p className="text-sm th-muted">{compareData.candidate2.role}</p>
            </div>
          </div>

          {/* Scores */}
          <div className="p-2">
            {renderMetric('Hybrid Final Score', compareData.candidate1.finalScore, compareData.candidate2.finalScore, true)}
            {renderMetric('Semantic Score', compareData.candidate1.semanticScore, compareData.candidate2.semanticScore, true)}
            {renderMetric('Skills Score', compareData.candidate1.skillsScore, compareData.candidate2.skillsScore, true)}
            {renderMetric('Experience Score', compareData.candidate1.expScore, compareData.candidate2.expScore, true)}
            {renderMetric('Confidence Level', compareData.candidate1.confidence, compareData.candidate2.confidence, false)}
          </div>

          {/* Insights */}
          <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-t th-border grid grid-cols-3 gap-6">
            <div>
              <h4 className="text-center text-sm font-bold text-green-600 dark:text-green-400 mb-3 flex justify-center items-center gap-2"><Check className="w-4 h-4"/> Strengths</h4>
              {renderList(compareData.candidate1.insights.strengths)}
            </div>
            <div className="flex items-center justify-center font-semibold th-muted uppercase text-xs tracking-wider">Strengths</div>
            <div>
              <h4 className="text-center text-sm font-bold text-green-600 dark:text-green-400 mb-3 flex justify-center items-center gap-2"><Check className="w-4 h-4"/> Strengths</h4>
              {renderList(compareData.candidate2.insights.strengths)}
            </div>
          </div>

          <div className="p-6 border-t th-border grid grid-cols-3 gap-6">
            <div>
              <h4 className="text-center text-sm font-bold text-red-600 dark:text-red-400 mb-3 flex justify-center items-center gap-2"><X className="w-4 h-4"/> Missing Skills</h4>
              {renderList(compareData.candidate1.missingSkills)}
            </div>
            <div className="flex items-center justify-center font-semibold th-muted uppercase text-xs tracking-wider">Gaps</div>
            <div>
              <h4 className="text-center text-sm font-bold text-red-600 dark:text-red-400 mb-3 flex justify-center items-center gap-2"><X className="w-4 h-4"/> Missing Skills</h4>
              {renderList(compareData.candidate2.missingSkills)}
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/10 p-6 border-t border-blue-100 dark:border-blue-900/30 grid grid-cols-3 gap-6">
            <div className="text-sm th-body text-center">{compareData.candidate1.insights.reason}</div>
            <div className="flex items-center justify-center font-semibold text-blue-600 dark:text-blue-400 uppercase text-xs tracking-wider">Recommendation</div>
            <div className="text-sm th-body text-center">{compareData.candidate2.insights.reason}</div>
          </div>

        </div>
      )}

    </div>
  );
}
