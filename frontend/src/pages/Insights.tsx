import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { PieChart, Pie, Legend } from 'recharts';
import { Activity, Target, Award, UserCheck, Printer } from 'lucide-react';
import { insightsService, InsightsData } from '../services/insightsService';

export default function Insights() {
  const [data, setData] = useState<InsightsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const result = await insightsService.getInsights();
      setData(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <div className="p-8 text-center th-muted animate-pulse">Loading recruiter insights...</div>;
  }

  if (!data || data.total_candidates === 0) {
    return <div className="p-8 text-center th-muted">No insights available. Please run the AI Ranking Engine first.</div>;
  }

  const confidenceData = [
    { name: 'High', value: data.confidence_distribution.High, fill: '#22c55e' },
    { name: 'Medium', value: data.confidence_distribution.Medium, fill: '#f59e0b' },
    { name: 'Low', value: data.confidence_distribution.Low, fill: '#ef4444' }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in print-area">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold th-heading flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-500" />
            Recruiter Insights
          </h1>
          <p className="th-muted mt-1">Deep analytics on the generated candidate pool</p>
        </div>
        <button 
          onClick={handlePrint}
          className="bg-white dark:bg-slate-800 border th-border th-body px-4 py-2 rounded-xl font-semibold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm no-print"
        >
          <Printer className="w-4 h-4" />
          Print / PDF
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm th-muted font-medium">Ranked Pool</p>
            <p className="text-2xl font-bold th-heading">{data.total_candidates}</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm th-muted font-medium">Avg Match Score</p>
            <p className="text-2xl font-bold th-heading">{data.average_score}%</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm th-muted font-medium">Avg Experience</p>
            <p className="text-2xl font-bold th-heading">{data.average_experience} Yrs</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm th-muted font-medium">High Confidence</p>
            <p className="text-2xl font-bold th-heading">{data.confidence_distribution.High}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="glass-card p-6 lg:col-span-2 flex flex-col min-h-[300px]">
          <h3 className="text-lg font-semibold th-heading mb-4">Top Skills Found</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.top_skills} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(148, 163, 184, 0.2)" />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 flex flex-col">
          <h3 className="text-lg font-semibold th-heading mb-4">Confidence Spread</h3>
          <div className="flex-1 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={confidenceData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} paddingAngle={5}>
                  {confidenceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold th-heading mb-4">Most Missing Skills</h3>
        <div className="flex flex-wrap gap-3">
          {data.missing_skills.map((skill) => (
            <div key={skill.name} className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full border th-border">
              <span className="text-sm font-medium th-heading">{skill.name}</span>
              <span className="text-xs bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 px-2 py-0.5 rounded-full">
                {skill.count} missed
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold th-heading mb-4">Top 5 Competitive Candidates</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b th-border text-sm th-muted">
                <th className="pb-3 font-medium">Candidate</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium text-right">Hybrid Score</th>
                <th className="pb-3 font-medium text-right">Semantic</th>
                <th className="pb-3 font-medium text-right">Skills</th>
              </tr>
            </thead>
            <tbody>
              {data.top_candidates.map((cand: any, i: number) => (
                <tr key={cand.candidate_id} className="border-b th-border last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-4">
                    <div className="font-semibold th-heading flex items-center gap-2">
                      <span className="text-blue-500">#{i + 1}</span> {cand.first_name} {cand.last_name}
                    </div>
                  </td>
                  <td className="py-4 text-sm th-body">{cand.current_title}</td>
                  <td className="py-4 text-right font-bold text-blue-600 dark:text-blue-400">{cand.final_score}</td>
                  <td className="py-4 text-right text-sm th-muted">{cand.components?.semantic_score}</td>
                  <td className="py-4 text-right text-sm th-muted">{cand.components?.skills_score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  );
}
