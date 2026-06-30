import { api } from './api';
import type { RankingResult } from './rankingService';

export interface InsightsData {
  total_candidates: number;
  average_score: number;
  average_experience: number;
  top_skills: { name: string; count: number }[];
  missing_skills: { name: string; count: number }[];
  confidence_distribution: { High: number; Medium: number; Low: number };
  top_candidates: any[];
}

export const insightsService = {
  getInsights: async (): Promise<InsightsData> => {
    const response = await api.get('/api/v1/insights/');
    return response.data;
  },
  
  compareCandidates: async (id1: string, id2: string): Promise<{ candidate1: RankingResult, candidate2: RankingResult }> => {
    const response = await api.get(`/api/v1/insights/compare?id1=${id1}&id2=${id2}`);
    return response.data;
  }
};
