import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Notification handler type — set from AppContext to surface API errors in the UI.
 */
type NotifyFn = (notification: { type: 'success' | 'error' | 'warning' | 'info'; message: string }) => void;
let _notify: NotifyFn | null = null;

/** Call from AppContext to wire API errors into the toast notification system. */
export function setNotificationHandler(fn: NotifyFn) {
  _notify = fn;
}

/**
 * Configured Axios instance for API communication.
 * Includes request/response interceptors for auth and error handling.
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach auth token when available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — centralized error handling with UI notifications
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;
      const detail = error.response.data?.detail || error.message;

      switch (status) {
        case 401:
          localStorage.removeItem('auth_token');
          _notify?.({ type: 'warning', message: 'Session expired. Please log in again.' });
          break;
        case 403:
          _notify?.({ type: 'error', message: 'Access forbidden.' });
          break;
        case 404:
          // Don't toast on 404 — let the calling code handle it
          break;
        case 422:
          _notify?.({ type: 'warning', message: `Validation error: ${detail}` });
          break;
        case 500:
          _notify?.({ type: 'error', message: `Server error: ${detail}` });
          break;
        default:
          _notify?.({ type: 'error', message: `Request failed (${status}): ${detail}` });
      }
    } else if (error.code === 'ECONNABORTED') {
      _notify?.({ type: 'error', message: 'Request timed out. The server may be processing a large dataset.' });
    } else if (!error.response) {
      _notify?.({ type: 'error', message: 'Network error. Please check your connection.' });
    }
    return Promise.reject(error);
  }
);

/**
 * Generic API helper methods.
 */
export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    apiClient.get<T>(url, config),

  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    apiClient.post<T>(url, data, config),

  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    apiClient.put<T>(url, data, config),

  delete: <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    apiClient.delete<T>(url, config),

  patch: <T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> =>
    apiClient.patch<T>(url, data, config),
};

export default apiClient;

