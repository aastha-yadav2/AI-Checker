import { api } from './api';
import type { HealthResponse } from '../types';

/**
 * Service for health check endpoint.
 */
export const healthService = {
  /** Check API health status */
  check: async (): Promise<HealthResponse> => {
    const response = await api.get<HealthResponse>('/health');
    return response.data;
  },
};
