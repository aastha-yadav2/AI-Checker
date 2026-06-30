import type React from 'react';
import { useState, useEffect } from 'react';
import {
  Sparkles,
  FileText,
  Brain,
  CheckCircle,
  AlertCircle,
  Clock,
  Briefcase,
  GraduationCap,
  Award,
  Target,
  Loader2,
  Tags,
  Users,
  BookOpen,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { aiService } from '../services/aiService';
import type { JobAnalysis, AnalyzeJobResponse } from '../types/ai';

const JobDescriptions: React.FC = () => {
  const { isDark } = useTheme();

  // ── State ──────────────────────────────────────────────────────
  const [jdText, setJdText] = useState<string>('');
  const [jdLoading, setJdLoading] = useState(true);
  const [jdError, setJdError] = useState<string | null>(null);

  const [analysis, setAnalysis] = useState<JobAnalysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [processedAt, setProcessedAt] = useState<string | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);

  // ── Inline skeleton helper ────────────────────────────────────
  const Skeleton = ({ className = '' }: { className?: string }) => (
    <div className={`animate-pulse rounded-lg ${isDark ? 'bg-surface-800' : 'bg-surface-200'} ${className}`} />
  );

  // ── Fetch JD text on mount ────────────────────────────────────
  useEffect(() => {
    const loadJD = async () => {
      try {
        setJdLoading(true);
        setJdError(null);
        const data = await aiService.getJobDescription();
        setJdText(data.job_description);
      } catch {
        setJdError('Failed to load job description. Make sure the backend is running.');
      } finally {
        setJdLoading(false);
      }
    };
    loadJD();
  }, []);

  // ── Trigger AI analysis ───────────────────────────────────────
  const handleAnalyze = async () => {
    try {
      setAnalyzing(true);
      setAnalyzeError(null);
      const data: AnalyzeJobResponse = await aiService.analyzeJobDescription();
      setAnalysis(data.analysis);
      setProcessedAt(data.timestamp);
      setProcessingTime(data.processing_time);
    } catch {
      setAnalyzeError('AI analysis failed. Check your Gemini API key and try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  // ── Section wrapper with staggered animation ──────────────────
  const Section = ({ children, delay = 0, title, icon }: { children: React.ReactNode; delay?: number; title: string; icon: React.ReactNode }) => (
    <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-primary-500">{icon}</span>
        <h3 className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
          {title}
        </h3>
      </div>
      {children}
    </div>
  );

  // ── Detail row helper ─────────────────────────────────────────
  const DetailRow = ({ label, value }: { label: string; value: string }) => (
    <div className={`flex items-start justify-between py-2.5 border-b last:border-b-0 ${isDark ? 'border-white/5' : 'border-surface-200'}`}>
      <span className={`text-xs font-medium ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>{label}</span>
      <span className={`text-sm font-semibold text-right max-w-[60%] ${isDark ? 'text-white' : 'text-surface-800'}`}>{value || '—'}</span>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* ── Page Header ── */}
      <div>
        <h1 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-surface-900'}`}>
          Job Description <span className="gradient-text">Analysis</span>
        </h1>
        <p className={`mt-1 text-sm ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
          Load a job description and use Gemini AI to extract structured hiring requirements.
        </p>
      </div>

      {/* ── Two-Column Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ════════ Left Column (2 cols) ════════ */}
        <div className="lg:col-span-2 space-y-6">

          {/* ── Original JD Card ── */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-primary-500" />
                <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-surface-900'}`}>
                  Original Job Description
                </h3>
              </div>
              {jdText && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isDark ? 'bg-surface-800 text-surface-200' : 'bg-surface-100 text-surface-500'}`}>
                  {jdText.length.toLocaleString()} chars
                </span>
              )}
            </div>

            {jdLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ) : jdError ? (
              <div className={`flex items-center gap-3 p-4 rounded-xl ${isDark ? 'bg-red-500/10 border border-red-500/20' : 'bg-red-50 border border-red-200'}`}>
                <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
                <p className="text-sm text-red-500">{jdError}</p>
              </div>
            ) : (
              <div className={`max-h-[400px] overflow-y-auto pr-2 text-sm leading-relaxed whitespace-pre-wrap ${isDark ? 'text-surface-100' : 'text-surface-700'}`}>
                {jdText}
              </div>
            )}
          </div>

          {/* ── AI Analysis Results (shown after analysis) ── */}
          {analysis && (
            <>
              {/* AI Summary */}
              <div className="glass-card p-5 border-l-4 border-l-accent-500 animate-fade-in" style={{ animationDelay: '100ms' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Brain size={18} className="text-accent-400" />
                  <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-surface-900'}`}>
                    AI Summary
                  </h3>
                </div>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-surface-100' : 'text-surface-600'}`}>
                  {analysis.summary}
                </p>
              </div>

              {/* Required Skills */}
              <Section title="Required Skills" icon={<Target size={16} />} delay={200}>
                <div className="flex flex-wrap gap-2">
                  {analysis.required_skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-semibold rounded-full bg-primary-500/15 text-primary-400 border border-primary-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Section>

              {/* Preferred Skills */}
              <Section title="Preferred Skills" icon={<Award size={16} />} delay={300}>
                <div className="flex flex-wrap gap-2">
                  {analysis.preferred_skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full border ${
                        isDark ? 'border-white/10 text-surface-200' : 'border-surface-300 text-surface-600'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Section>

              {/* Responsibilities */}
              <Section title="Responsibilities" icon={<BookOpen size={16} />} delay={400}>
                <ol className="space-y-2">
                  {analysis.responsibilities.map((r, i) => (
                    <li key={i} className="flex gap-3">
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center ${
                        isDark ? 'bg-primary-600/15 text-primary-400' : 'bg-primary-50 text-primary-600'
                      }`}>
                        {i + 1}
                      </span>
                      <span className={`text-sm leading-relaxed ${isDark ? 'text-surface-100' : 'text-surface-700'}`}>
                        {r}
                      </span>
                    </li>
                  ))}
                </ol>
              </Section>

              {/* Education & Certifications Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Section title="Education" icon={<GraduationCap size={16} />} delay={500}>
                  <ul className="space-y-2">
                    {analysis.education.map((edu, i) => (
                      <li key={i} className={`text-sm flex items-start gap-2 ${isDark ? 'text-surface-100' : 'text-surface-700'}`}>
                        <span className="text-primary-500 mt-1">•</span>
                        {edu}
                      </li>
                    ))}
                    {analysis.education.length === 0 && (
                      <p className={`text-sm italic ${isDark ? 'text-surface-700' : 'text-surface-400'}`}>Not specified</p>
                    )}
                  </ul>
                </Section>

                <Section title="Certifications" icon={<Award size={16} />} delay={600}>
                  <ul className="space-y-2">
                    {analysis.certifications.map((cert, i) => (
                      <li key={i} className={`text-sm flex items-start gap-2 ${isDark ? 'text-surface-100' : 'text-surface-700'}`}>
                        <span className="text-accent-400 mt-1">•</span>
                        {cert}
                      </li>
                    ))}
                    {analysis.certifications.length === 0 && (
                      <p className={`text-sm italic ${isDark ? 'text-surface-700' : 'text-surface-400'}`}>None required</p>
                    )}
                  </ul>
                </Section>
              </div>

              {/* Soft Skills */}
              <Section title="Soft Skills" icon={<Users size={16} />} delay={700}>
                <div className="flex flex-wrap gap-2">
                  {analysis.soft_skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full ${
                        isDark ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Section>
            </>
          )}
        </div>

        {/* ════════ Right Column ════════ */}
        <div className="space-y-6">

          {/* ── Analysis Controls ── */}
          <div className="glass-card p-5">
            <h3 className={`text-base font-semibold mb-4 ${isDark ? 'text-white' : 'text-surface-900'}`}>
              AI Analysis
            </h3>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={analyzing || jdLoading || !!jdError}
              className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 ${
                analyzing || jdLoading || !!jdError
                  ? 'opacity-50 cursor-not-allowed bg-surface-600'
                  : 'gradient-primary shadow-lg shadow-primary-600/20 hover:shadow-primary-600/40 hover:scale-[1.02]'
              }`}
            >
              {analyzing ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Sparkles size={18} />
              )}
              {analyzing ? 'Analyzing...' : 'Analyze with AI'}
            </button>

            {/* Analysis Loading State */}
            {analyzing && (
              <div className="mt-4 flex flex-col items-center gap-3 animate-fade-in">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${isDark ? 'bg-accent-500/10' : 'bg-accent-50'}`}>
                  <Brain size={32} className="text-accent-400 animate-pulse" />
                </div>
                <p className={`text-sm font-medium ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                  AI is analyzing the job description...
                </p>
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-accent-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-accent-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-accent-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            {/* Success State */}
            {analysis && !analyzing && (
              <div className="mt-4 flex flex-col gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 animate-fade-in">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
                  <p className="text-xs font-semibold text-emerald-400">Analysis Complete (cached if unchanged)</p>
                </div>
                {processedAt && (
                  <p className={`text-[10px] flex items-center gap-1 mt-0.5 ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                    <Clock size={10} />
                    {new Date(processedAt).toLocaleString()}
                    {processingTime !== null && ` • Processed in ${processingTime}s`}
                  </p>
                )}
              </div>
            )}

            {/* Error State */}
            {analyzeError && !analyzing && (
              <div className="mt-4 space-y-3 animate-fade-in">
                <div className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                  <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-red-400">{analyzeError}</p>
                </div>
                <button
                  onClick={handleAnalyze}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    isDark ? 'text-surface-200 border border-white/10 hover:bg-white/5' : 'text-surface-600 border border-surface-200 hover:bg-surface-50'
                  }`}
                >
                  Retry Analysis
                </button>
              </div>
            )}
          </div>

          {/* ── Job Details Card (shown after analysis) ── */}
          {analysis && (
            <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: '150ms' }}>
              <div className="flex items-center gap-2 mb-4">
                <Briefcase size={16} className="text-primary-500" />
                <h3 className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                  Job Details
                </h3>
              </div>
              <DetailRow label="Job Title" value={analysis.job_title} />
              <DetailRow label="Department" value={analysis.department} />
              <DetailRow label="Industry" value={analysis.industry} />
              <DetailRow label="Employment Type" value={analysis.employment_type} />
              <DetailRow label="Seniority Level" value={analysis.seniority_level} />
              <DetailRow label="Min Experience" value={analysis.minimum_experience} />
              <DetailRow label="Preferred Exp." value={analysis.preferred_experience} />
            </div>
          )}

          {/* ── Technical Domains Card (shown after analysis) ── */}
          {analysis && analysis.technical_domains && analysis.technical_domains.length > 0 && (
            <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center gap-2 mb-4">
                <Briefcase size={16} className="text-primary-500" />
                <h3 className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                  Technical Domains
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysis.technical_domains.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-primary-500/20 text-primary-400"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* ── Important Keywords Card (shown after analysis) ── */}
          {analysis && (
            <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: '250ms' }}>
              <div className="flex items-center gap-2 mb-4">
                <Tags size={16} className="text-primary-500" />
                <h3 className={`text-sm font-semibold uppercase tracking-wide ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                  Important Keywords
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysis.important_keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 text-[10px] font-bold rounded-full gradient-primary text-white"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDescriptions;
