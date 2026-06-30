// API response types

export interface HealthResponse {
  status: string;
  version: string;
  service: string;
}

export interface MessageResponse {
  message: string;
  success: boolean;
}

// Job types
export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  description: string;
  requirements: string[];
  status: 'open' | 'closed' | 'draft';
  created_at: string;
  updated_at: string;
  candidates_count: number;
}

export interface CreateJobPayload {
  title: string;
  department: string;
  location: string;
  type: Job['type'];
  description: string;
  requirements: string[];
}

// Candidate types
export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone?: string;
  resume_url?: string;
  skills: string[];
  experience_years: number;
  education: string;
  status: 'new' | 'screening' | 'interview' | 'offered' | 'hired' | 'rejected';
  applied_jobs: string[];
  created_at: string;
  updated_at: string;
  match_score?: number;
}

// Ranking types
export interface Ranking {
  candidate_id: string;
  candidate_name: string;
  job_id: string;
  overall_score: number;
  skill_match: number;
  experience_match: number;
  education_match: number;
  semantic_score: number;
  rank: number;
}

// Analytics types
export interface DashboardStats {
  total_jobs: number;
  active_jobs: number;
  total_candidates: number;
  candidates_this_month: number;
  avg_match_score: number;
  interviews_scheduled: number;
}

export interface AnalyticsReport {
  id: string;
  name: string;
  type: string;
  generated_at: string;
  data: Record<string, unknown>;
}

// Pagination
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

// Navigation types
export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export * from './candidate';

