import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { candidateService } from '../services/candidateService';
import type { CandidateProfile } from '../types/candidate';
import { 
  ArrowLeft, 
  MapPin, 
  Briefcase, 
  Sparkles, 
  Clock, 
  GraduationCap, 
  Award,
  Globe,
  FileText
} from 'lucide-react';

const CandidateDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await candidateService.getProfile(id);
        setProfile(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load candidate profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="p-8 max-w-7xl mx-auto animate-pulse flex flex-col gap-6">
        <div className="h-8 w-24 bg-slate-700/20 rounded"></div>
        <div className="glass-card p-8 h-48"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card p-6 h-96"></div>
          <div className="glass-card p-6 h-96"></div>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="p-8 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
          <FileText size={32} />
        </div>
        <h2 className="text-2xl font-bold th-heading">{error || 'Candidate not found'}</h2>
        <button 
          onClick={() => navigate('/candidates')}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors mt-4"
        >
          Back to Candidates
        </button>
      </div>
    );
  }

  const initials = profile.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto flex flex-col gap-6 animate-fade-in">
      <button 
        onClick={() => navigate('/candidates')}
        className="flex items-center gap-2 th-muted hover:text-blue-500 w-fit transition-colors mb-2"
      >
        <ArrowLeft size={16} /> Back to Candidates
      </button>

      {/* Header Section */}
      <div className="glass-card p-6 md:p-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <Sparkles size={120} />
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center relative z-10">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-3xl shadow-xl flex-shrink-0">
            {initials}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-3xl md:text-4xl font-bold th-heading">{profile.name}</h1>
              <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-lg">
                <Sparkles size={12} /> AI-Ready
              </span>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 th-muted mt-2">
              <p className="flex items-center gap-2 font-medium">
                <Briefcase size={16} className="text-blue-500" />
                {profile.current_role || 'Candidate'} {profile.current_company && `at ${profile.current_company}`}
              </p>
              {profile.location && (
                <p className="flex items-center gap-2">
                  <MapPin size={16} className="text-purple-500" /> {profile.location}
                </p>
              )}
              <p className="flex items-center gap-2">
                <Clock size={16} className="text-emerald-500" /> {profile.total_experience_years} Years Exp.
              </p>
            </div>
          </div>
          
          {/* Action buttons could go here */}
          <div className="flex gap-3">
             <button className="px-6 py-2 gradient-primary text-white rounded-lg font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                Contact
             </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2/3) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Summary */}
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-xl font-bold th-heading mb-4 flex items-center gap-2">
              <FileText size={20} className="text-blue-500" /> Resume Summary
            </h3>
            <p className="th-body whitespace-pre-line leading-relaxed">
              {profile.summary}
            </p>
          </div>

          {/* Career History */}
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-xl font-bold th-heading mb-6 flex items-center gap-2">
              <Briefcase size={20} className="text-purple-500" /> Career Timeline
            </h3>
            
            <div className="flex flex-col gap-8 relative before:absolute before:inset-0 before:ml-[11px] before:w-0.5 before:bg-slate-200 dark:before:bg-slate-700">
              {profile.career_history.map((job, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className="absolute left-0 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 border-4 border-blue-500 shadow-sm z-10 -ml-[5px]"></div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border th-border hover:border-blue-500/30 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-2">
                      <h4 className="font-bold th-heading text-lg">{job.role}</h4>
                      <span className="px-3 py-1 th-surface-elevated text-xs font-semibold rounded-full border th-border th-muted whitespace-nowrap">
                        {job.duration}
                      </span>
                    </div>
                    <h5 className="font-medium text-blue-600 dark:text-blue-400 mb-3">{job.company}</h5>
                    <p className="th-body text-sm">{job.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold th-heading mb-4 flex items-center gap-2">
                <GraduationCap size={18} className="text-emerald-500" /> Education
              </h3>
              <ul className="flex flex-col gap-4">
                {profile.education.map((edu, idx) => (
                  <li key={idx} className="flex flex-col">
                    <span className="font-semibold th-heading">{edu.degree}</span>
                    <span className="text-sm th-muted">{edu.institution}</span>
                    <span className="text-xs th-muted mt-1">{edu.year}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {profile.certifications && profile.certifications.length > 0 && (
              <div className="glass-card p-6">
                <h3 className="text-lg font-bold th-heading mb-4 flex items-center gap-2">
                  <Award size={18} className="text-amber-500" /> Certifications
                </h3>
                <ul className="flex flex-col gap-2">
                  {profile.certifications.map((cert, idx) => (
                    <li key={idx} className="flex items-start gap-2 th-body text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></div>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (1/3) */}
        <div className="flex flex-col gap-6">
          
          {/* Normalized Skills */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold th-heading mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-blue-500" /> AI-Extracted Skills
            </h3>
            
            <div className="flex flex-col gap-5">
              {profile.skills.normalized.languages?.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider th-muted mb-2">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.normalized.languages.map((skill, i) => (
                      <span key={i} className="px-2.5 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 rounded-md text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {profile.skills.normalized.frameworks?.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider th-muted mb-2">Frameworks</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.normalized.frameworks.map((skill, i) => (
                      <span key={i} className="px-2.5 py-1 bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 rounded-md text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {profile.skills.normalized.tools?.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider th-muted mb-2">Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.normalized.tools.map((skill, i) => (
                      <span key={i} className="px-2.5 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-md text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {profile.skills.normalized.soft_skills?.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider th-muted mb-2">Soft Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.normalized.soft_skills.map((skill, i) => (
                      <span key={i} className="px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-md text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Languages */}
          {profile.languages && profile.languages.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold th-heading mb-4 flex items-center gap-2">
                <Globe size={18} className="text-teal-500" /> Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.languages.map((lang, idx) => (
                  <span key={idx} className="px-3 py-1.5 th-surface-elevated border th-border rounded-lg text-sm font-medium th-heading">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Original Resume Skills */}
          <div className="glass-card p-6 opacity-75 hover:opacity-100 transition-opacity">
            <h3 className="text-sm font-bold th-heading mb-3 flex items-center gap-2">
              <FileText size={16} /> Original Resume Skills
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {profile.skills.original.map((skill, i) => (
                <span key={i} className="px-2 py-0.5 border th-border rounded text-xs th-muted bg-slate-50 dark:bg-slate-900/50">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default CandidateDetail;
