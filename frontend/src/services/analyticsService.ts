import { api } from './api';
import type { DashboardStats, AnalyticsReport } from '../types';

/**
 * Service for Analytics API endpoints.
 */
export const analyticsService = {
  /** Get dashboard statistics */
  getDashboardStats: async (): Promise<DashboardStats> => {
    const response = await api.get<DashboardStats>('/api/analytics/dashboard');
    return response.data;
  },

  /** Get analytics reports */
  getReports: async (): Promise<AnalyticsReport[]> => {
    const response = await api.get<AnalyticsReport[]>('/api/analytics/reports');
    return response.data;
  },
};
