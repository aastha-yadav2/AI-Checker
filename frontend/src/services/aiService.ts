import { api } from './api';
import type { AnalyzeJobResponse, JobDescriptionResponse } from '../types/ai';

export const aiService = {
  /** Fetch the raw job description text */
  getJobDescription: async (): Promise<JobDescriptionResponse> => {
    const response = await api.get<JobDescriptionResponse>('/api/v1/ai/job-description');
    return response.data;
  },

  /** Trigger AI analysis of the job description */
  analyzeJobDescription: async (): Promise<AnalyzeJobResponse> => {
    const response = await api.post<AnalyzeJobResponse>('/api/v1/ai/analyze-job');
    return response.data;
  },
};
