import { api } from './api';

export interface SemanticStatus {
  status: string;
  model: string;
  indexed_candidates: number;
  last_built: string | null;
}

export interface SemanticSearchRequest {
  jd_text?: string;
  [key: string]: any;
}

export interface SemanticSearchResult {
  candidate_id: string;
  name: string;
  current_role: string;
  experience_years: number;
  similarity_score: number;
  matched_skills: string[];
}

export const semanticService = {
  buildIndex: async () => {
    const response = await api.post('/api/v1/semantic/index');
    return response.data;
  },

  getStatus: async (): Promise<SemanticStatus> => {
    const response = await api.get<SemanticStatus>('/api/v1/semantic/status');
    return response.data;
  },

  searchCandidates: async (jdData: SemanticSearchRequest = {}): Promise<SemanticSearchResult[]> => {
    const response = await api.post<SemanticSearchResult[]>('/api/v1/semantic/search', jdData);
    return response.data;
  }
};
