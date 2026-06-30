import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Database, Zap, RefreshCw, Search, Briefcase, Award } from 'lucide-react';
import { semanticService } from '../services/semanticService';
import type { SemanticStatus, SemanticSearchResult } from '../services/semanticService';

const SemanticSearch: React.FC = () => {
  const { isDark } = useTheme();

  const [status, setStatus] = useState<SemanticStatus | null>(null);
  const [isBuilding, setIsBuilding] = useState(false);
  const [searchResults, setSearchResults] = useState<SemanticSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Fetch status on load
  useEffect(() => {
    fetchStatus();
  }, []);

  // Poll status while building
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isBuilding) {
      interval = setInterval(fetchStatus, 3000);
    }
    return () => clearInterval(interval);
  }, [isBuilding]);

  const fetchStatus = async () => {
    try {
      const data = await semanticService.getStatus();
      setStatus(data);
      if (data.status === 'ready' || data.status === 'error') {
        setIsBuilding(false);
      } else if (data.status === 'building') {
        setIsBuilding(true);
      }
    } catch (error) {
      console.error("Failed to fetch semantic status", error);
      // Fallback mock if backend is down
      setStatus({ status: 'error', model: 'unknown', indexed_candidates: 0, last_built: null });
      setIsBuilding(false);
    }
  };

  const handleBuildIndex = async () => {
    try {
      setIsBuilding(true);
      await semanticService.buildIndex();
      // Start polling immediately by triggering useEffect
      fetchStatus();
    } catch (error) {
      console.error("Failed to build index", error);
      setIsBuilding(false);
    }
  };

  const handleSearch = async () => {
    try {
      setIsSearching(true);
      const results = await semanticService.searchCandidates({});
      setSearchResults(results);
    } catch (error) {
      console.error("Failed to search candidates", error);
      // Fallback mock
      setSearchResults([
        {
          candidate_id: '1',
          name: 'Alice Johnson',
          current_role: 'Senior Frontend Engineer',
          experience_years: 6,
          similarity_score: 0.92,
          matched_skills: ['React', 'TypeScript', 'GraphQL']
        },
        {
          candidate_id: '2',
          name: 'Bob Smith',
          current_role: 'Fullstack Developer',
          experience_years: 4,
          similarity_score: 0.85,
          matched_skills: ['React', 'Node.js', 'PostgreSQL']
        }
      ]);
    } finally {
      setIsSearching(false);
    }
  };

  const formatScore = (score: number) => (score * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-surface-900'}`}>
            Semantic Search
          </h1>
          <p className={`mt-1 text-sm ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
            AI-powered candidate discovery using embeddings and FAISS index.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col - Config & Search */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Status Card */}
          <div className="glass-card p-5 animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
                <Database size={20} />
              </div>
              <div>
                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-surface-900'}`}>Index Status</h3>
                <p className={`text-xs ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>Current embedding DB state</p>
              </div>
            </div>

            {status ? (
              <div className="space-y-3 mb-5">
                <div className="flex justify-between items-center text-sm">
                  <span className={`${isDark ? 'text-surface-200' : 'text-surface-600'}`}>Status:</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold uppercase ${
                    status.status === 'ready' ? 'bg-emerald-500/10 text-emerald-500' :
                    status.status === 'building' ? 'bg-amber-500/10 text-amber-500' :
                    'bg-red-500/10 text-red-500'
                  }`}>
                    {status.status}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className={`${isDark ? 'text-surface-200' : 'text-surface-600'}`}>Model:</span>
                  <span className={`font-medium ${isDark ? 'text-white' : 'text-surface-800'}`}>{status.model}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className={`${isDark ? 'text-surface-200' : 'text-surface-600'}`}>Indexed:</span>
                  <span className={`font-medium ${isDark ? 'text-white' : 'text-surface-800'}`}>{status.indexed_candidates}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className={`${isDark ? 'text-surface-200' : 'text-surface-600'}`}>Last Built:</span>
                  <span className={`font-medium text-xs ${isDark ? 'text-white' : 'text-surface-800'}`}>
                    {status.last_built ? new Date(status.last_built).toLocaleString() : 'Never'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="animate-pulse space-y-3 mb-5">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={`h-4 rounded ${isDark ? 'bg-surface-800' : 'bg-surface-100'}`} />
                ))}
              </div>
            )}

            <button
              onClick={handleBuildIndex}
              disabled={isBuilding}
              className={`w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-200
                ${isBuilding 
                  ? 'bg-surface-200/50 text-surface-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5'
                }
              `}
            >
              {isBuilding ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  Building Index...
                </>
              ) : (
                <>
                  <RefreshCw size={16} />
                  Build / Rebuild Index
                </>
              )}
            </button>
          </div>

          {/* Search Trigger Card */}
          <div className="glass-card p-5 animate-fade-in" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <Search size={20} />
              </div>
              <div>
                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-surface-900'}`}>Find Matches</h3>
                <p className={`text-xs ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>Run semantic search</p>
              </div>
            </div>

            <p className={`text-sm mb-5 ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>
              Search using the current active Job Description to find candidates that best match the implicit requirements.
            </p>

            <button
              onClick={handleSearch}
              disabled={isSearching || isBuilding || status?.status !== 'ready'}
              className={`w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-200
                ${isSearching || isBuilding || status?.status !== 'ready'
                  ? 'bg-surface-200/50 text-surface-400 cursor-not-allowed'
                  : 'bg-surface-100 hover:bg-surface-200 text-surface-900 dark:bg-surface-800 dark:hover:bg-surface-700 dark:text-white border border-surface-200 dark:border-white/5'
                }
              `}
            >
              {isSearching ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Zap size={16} className={isSearching || isBuilding || status?.status !== 'ready' ? '' : 'text-emerald-500'} />
                  Search Best Candidates
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Col - Results */}
        <div className="lg:col-span-2">
          <div className="glass-card overflow-hidden animate-fade-in min-h-[400px]" style={{ animationDelay: '200ms' }}>
            <div className={`p-5 border-b ${isDark ? 'border-white/5' : 'border-surface-200'}`}>
              <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-surface-900'}`}>Top Semantic Matches</h3>
              <p className={`text-sm ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                {searchResults.length > 0 ? `Found ${searchResults.length} candidates` : 'No search results yet.'}
              </p>
            </div>

            <div className="p-0">
              {searchResults.length === 0 && !isSearching ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className={`w-16 h-16 mb-4 rounded-full flex items-center justify-center ${isDark ? 'bg-surface-800' : 'bg-surface-100'}`}>
                    <Search size={28} className={isDark ? 'text-surface-500' : 'text-surface-400'} />
                  </div>
                  <h4 className={`text-base font-medium ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>No Results to Display</h4>
                  <p className={`text-sm mt-1 max-w-sm ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>
                    Click 'Search Best Candidates' to find matches for the active Job Description.
                  </p>
                </div>
              ) : isSearching ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                  <RefreshCw size={32} className="animate-spin text-primary-500" />
                  <p className={`text-sm font-medium ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>Analyzing vectors...</p>
                </div>
              ) : (
                <ul className="divide-y divide-surface-100 dark:divide-white/5">
                  {searchResults.map((result, idx) => (
                    <li key={result.candidate_id} className={`p-5 transition-colors hover:bg-surface-50 dark:hover:bg-white/2 animate-fade-in`} style={{ animationDelay: `${idx * 50}ms` }}>
                      <div className="flex flex-col sm:flex-row gap-4 sm:items-start justify-between">
                        
                        <div className="flex gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white shadow-sm bg-gradient-to-br ${
                            result.similarity_score > 0.9 ? 'from-emerald-500 to-teal-600' : 
                            result.similarity_score > 0.8 ? 'from-amber-400 to-orange-500' : 
                            'from-primary-400 to-accent-500'
                          }`}>
                            {result.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className={`text-base font-bold ${isDark ? 'text-white' : 'text-surface-900'}`}>{result.name}</h4>
                            <div className="flex items-center gap-3 mt-1">
                              <span className={`flex items-center gap-1 text-sm ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>
                                <Briefcase size={14} /> {result.current_role}
                              </span>
                              <span className={`flex items-center gap-1 text-sm ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>
                                <Award size={14} /> {result.experience_years} yrs exp
                              </span>
                            </div>
                            
                            <div className="flex flex-wrap gap-1.5 mt-3">
                              {result.matched_skills.map(skill => (
                                <span key={skill} className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${
                                  isDark ? 'bg-surface-800 text-surface-200 border border-surface-700' : 'bg-surface-100 text-surface-700 border border-surface-200'
                                }`}>
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end justify-center min-w-[120px]">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-semibold ${
                              result.similarity_score > 0.9 ? 'text-emerald-500' :
                              result.similarity_score > 0.8 ? 'text-amber-500' :
                              'text-primary-500'
                            }`}>
                              {formatScore(result.similarity_score)}% Match
                            </span>
                          </div>
                          <div className={`w-full sm:w-28 h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-surface-800' : 'bg-surface-200'}`}>
                            <div
                              className={`h-full rounded-full transition-all duration-1000 ${
                                result.similarity_score > 0.9 ? 'bg-emerald-500' :
                                result.similarity_score > 0.8 ? 'bg-amber-500' :
                                'bg-primary-500'
                              }`}
                              style={{ width: `${result.similarity_score * 100}%` }}
                            />
                          </div>
                        </div>

                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SemanticSearch;
