import { useState, useEffect } from 'react';
import { candidateService } from '../services/candidateService';
import type { CandidateProfile, PaginatedCandidates } from '../types/candidate';
import { 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight,
  MapPin,
  Briefcase
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CandidateCard = ({ candidate }: { candidate: CandidateProfile }) => {
  const navigate = useNavigate();
  const initials = candidate.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  const topSkills = candidate.skills.normalized.languages.concat(
    candidate.skills.normalized.frameworks, 
    candidate.skills.normalized.tools
  ).slice(0, 5);

  return (
    <div 
      onClick={() => navigate(`/candidates/${candidate.id}`)}
      className="glass-card p-6 cursor-pointer flex flex-col gap-4 group"
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
            {initials}
          </div>
          <div>
            <h3 className="th-heading text-lg font-semibold group-hover:text-blue-500 transition-colors">
              {candidate.name}
            </h3>
            <p className="th-muted text-sm font-medium flex items-center gap-1">
              <Briefcase size={14} />
              {candidate.current_role || 'Candidate'} {candidate.current_company && `at ${candidate.current_company}`}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-500 border border-blue-500/20">
            {candidate.total_experience_years} yrs exp
          </span>
          {candidate.location && (
            <span className="flex items-center gap-1 text-xs th-muted">
              <MapPin size={12} /> {candidate.location}
            </span>
          )}
        </div>
      </div>
      
      <p className="th-body text-sm line-clamp-2">
        {candidate.summary}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {topSkills.map((skill, i) => (
          <span 
            key={i} 
            className="px-2 py-1 rounded-md text-xs font-medium th-surface-elevated th-body border th-border"
          >
            {skill}
          </span>
        ))}
        {topSkills.length === 0 && candidate.skills.original.slice(0, 5).map((skill, i) => (
          <span 
            key={i} 
            className="px-2 py-1 rounded-md text-xs font-medium th-surface-elevated th-body border th-border"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const SkeletonCard = () => (
  <div className="glass-card p-6 flex flex-col gap-4 animate-pulse">
    <div className="flex gap-4 items-center">
      <div className="w-12 h-12 rounded-full bg-slate-700/20"></div>
      <div className="flex flex-col gap-2 flex-1">
        <div className="h-4 w-1/3 bg-slate-700/20 rounded"></div>
        <div className="h-3 w-1/4 bg-slate-700/20 rounded"></div>
      </div>
    </div>
    <div className="h-3 w-full bg-slate-700/20 rounded mt-2"></div>
    <div className="h-3 w-5/6 bg-slate-700/20 rounded"></div>
    <div className="flex gap-2 mt-4">
      {[1, 2, 3].map(i => (
        <div key={i} className="h-6 w-16 bg-slate-700/20 rounded-md"></div>
      ))}
    </div>
  </div>
);

const Candidates = () => {
  // const { isDark } = useTheme(); // Not currently used inside CandidateCard directly, CSS takes care of it
  const [data, setData] = useState<PaginatedCandidates | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('experience_desc');
  
  const limit = 9;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await candidateService.getIntelligence({ page, limit, search, sortBy });
        setData(res);
      } catch (err) {
        console.error('Failed to fetch candidates', err);
      } finally {
        setLoading(false);
      }
    };
    
    const debounceTimer = setTimeout(fetchData, 300);
    return () => clearTimeout(debounceTimer);
  }, [page, limit, search, sortBy]);

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8 animate-fade-in">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold th-heading">Candidate Intelligence</h1>
          <p className="th-muted mt-1">Discover AI-ready profiles structured for precise matching.</p>
        </div>
      </header>

      {/* Controls */}
      <div className="glass p-4 rounded-xl flex flex-col md:flex-row gap-4 justify-between items-center z-10">
        <div className="relative w-full md:w-96 flex-shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search candidates by name, role, or skill..."
            className="w-full pl-10 pr-4 py-2 rounded-lg th-input th-body border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        
        <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg th-surface-elevated th-body border th-border hover:border-blue-500 transition-colors whitespace-nowrap">
            <Filter size={16} /> Filters
          </button>
          <select 
            value={sortBy}
            onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
            className="px-4 py-2 rounded-lg th-surface-elevated th-body border th-border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer whitespace-nowrap"
          >
            <option value="experience_desc">Experience: High to Low</option>
            <option value="experience_asc">Experience: Low to High</option>
            <option value="name_asc">Alphabetical: A-Z</option>
            <option value="name_desc">Alphabetical: Z-A</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-0">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
        ) : data?.items.length === 0 ? (
          <div className="col-span-full py-12 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-slate-700/10 flex items-center justify-center mb-4 text-slate-400">
              <Search size={24} />
            </div>
            <h3 className="th-heading text-lg font-medium">No candidates found</h3>
            <p className="th-muted mt-2">Try adjusting your search or filters.</p>
          </div>
        ) : (
          data?.items.map(candidate => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))
        )}
      </div>

      {/* Pagination */}
      {!loading && data && data.total_pages > 1 && (
        <div className="flex items-center justify-between mt-4 p-4 glass rounded-xl">
          <p className="th-muted text-sm">
            Showing <span className="th-heading font-medium">{(page - 1) * limit + 1}</span> to <span className="th-heading font-medium">{Math.min(page * limit, data.total)}</span> of <span className="th-heading font-medium">{data.total}</span> candidates
          </p>
          <div className="flex gap-2">
            <button 
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="p-2 rounded-lg th-surface-elevated th-body border th-border hover:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center px-4 th-heading font-medium">
              Page {page} of {data.total_pages}
            </div>
            <button 
              disabled={page === data.total_pages}
              onClick={() => setPage(p => p + 1)}
              className="p-2 rounded-lg th-surface-elevated th-body border th-border hover:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Candidates;
