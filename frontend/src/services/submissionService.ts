import { api } from './api';

export const submissionService = {
  generateSubmission: async () => {
    const response = await api.post('/api/v1/submission/generate');
    return response.data;
  },
  
  validateSubmission: async () => {
    const response = await api.post('/api/v1/submission/validate');
    return response.data;
  },
  
  getStatus: async () => {
    const response = await api.get('/api/v1/submission/status');
    return response.data;
  },
  
  getDownloadUrl: () => {
    return `${api.defaults.baseURL || ''}/api/v1/submission/download`;
  }
};
