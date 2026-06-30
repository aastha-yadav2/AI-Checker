import { api } from './api';
import type { 
  CandidateProfile, 
  CandidateStatistics, 
  PaginatedCandidates 
} from '../types/candidate';

/**
 * Service for Candidate Intelligence API endpoints.
 */
export const candidateService = {
  /** Fetch intelligent candidates with optional pagination, search, and sorting */
  getIntelligence: async (params: { page: number; limit: number; search?: string; sortBy?: string }): Promise<PaginatedCandidates> => {
    const response = await api.get<PaginatedCandidates>('/api/v1/candidates/intelligence', {
      params,
    });
    return response.data;
  },

  /** Fetch statistics for candidates */
  getStatistics: async (): Promise<CandidateStatistics> => {
    const response = await api.get<CandidateStatistics>('/api/v1/candidates/statistics');
    return response.data;
  },

  /** Fetch a single candidate detailed profile by ID */
  getProfile: async (id: string): Promise<CandidateProfile> => {
    const response = await api.get<CandidateProfile>(`/api/v1/candidates/${id}/profile`);
    return response.data;
  },
};
