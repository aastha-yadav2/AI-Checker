import { api } from './api';
import type { Job, CreateJobPayload, PaginatedResponse, MessageResponse } from '../types';

/**
 * Service for Job Description API endpoints.
 */
export const jobService = {
  /** Fetch all jobs with optional pagination */
  getAll: async (page = 1, pageSize = 10): Promise<PaginatedResponse<Job>> => {
    const response = await api.get<PaginatedResponse<Job>>('/api/jobs', {
      params: { page, page_size: pageSize },
    });
    return response.data;
  },

  /** Fetch a single job by ID */
  getById: async (jobId: string): Promise<Job> => {
    const response = await api.get<Job>(`/api/jobs/${jobId}`);
    return response.data;
  },

  /** Create a new job posting */
  create: async (payload: CreateJobPayload): Promise<Job> => {
    const response = await api.post<Job>('/api/jobs', payload);
    return response.data;
  },

  /** Update an existing job */
  update: async (jobId: string, payload: Partial<CreateJobPayload>): Promise<Job> => {
    const response = await api.put<Job>(`/api/jobs/${jobId}`, payload);
    return response.data;
  },

  /** Delete a job posting */
  delete: async (jobId: string): Promise<MessageResponse> => {
    const response = await api.delete<MessageResponse>(`/api/jobs/${jobId}`);
    return response.data;
  },
};
