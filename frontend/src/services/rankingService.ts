import { api } from './api';

export interface RankingResult {
  id: string;
  rank: number;
  candidateName: string;
  role: string;
  finalScore: number;
  confidence: 'High' | 'Medium' | 'Low';
  semanticScore: number;
  skillsScore: number;
  expScore: number;
  eduScore: number;
  signalsScore: number;
  missingSkills: string[];
  insights: {
    strengths: string[];
    improvements: string[];
    reason: string;
  };
}

export const rankingService = {
  runRanking: async () => {
    const response = await api.post('/api/v1/rankings/run');
    return response.data;
  },
  
  getRankings: async (): Promise<RankingResult[]> => {
    const response = await api.get('/api/v1/rankings/results');
    // Map backend paginated response format to frontend format
    const items = response.data?.data || [];
    return items.map((item: any, index: number) => ({
      id: item.candidate_id,
      rank: index + 1,
      candidateName: `${item.first_name} ${item.last_name}`.trim(),
      role: item.current_title,
      finalScore: item.final_score,
      confidence: item.explainability?.confidence || 'Low',
      semanticScore: item.components?.semantic_score || 0,
      skillsScore: item.components?.skills_score || 0,
      expScore: item.components?.experience_score || 0,
      eduScore: item.components?.education_score || 0,
      signalsScore: item.components?.signal_score || 0,
      missingSkills: item.explainability?.missing_skills || [],
      insights: {
        strengths: item.explainability?.strengths || [],
        improvements: item.explainability?.improvement_suggestions || [],
        reason: item.explainability?.reason || ''
      }
    }));
  },
  
  getCandidateRanking: async (id: string): Promise<RankingResult> => {
    const response = await api.get(`/api/v1/rankings/${id}`);
    const item = response.data;
    return {
      id: item.candidate_id,
      rank: 1, // we don't have rank here directly without context
      candidateName: `${item.first_name} ${item.last_name}`.trim(),
      role: item.current_title,
      finalScore: item.final_score,
      confidence: item.explainability?.confidence || 'Low',
      semanticScore: item.components?.semantic_score || 0,
      skillsScore: item.components?.skills_score || 0,
      expScore: item.components?.experience_score || 0,
      eduScore: item.components?.education_score || 0,
      signalsScore: item.components?.signal_score || 0,
      missingSkills: item.explainability?.missing_skills || [],
      insights: {
        strengths: item.explainability?.strengths || [],
        improvements: item.explainability?.improvement_suggestions || [],
        reason: item.explainability?.reason || ''
      }
    };
  }
};
