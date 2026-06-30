export interface NormalizedSkills {
  languages: string[];
  frameworks: string[];
  tools: string[];
  soft_skills: string[];
}

export interface CareerHistoryItem {
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface CandidateProfile {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  location?: string;
  current_role?: string;
  current_company?: string;
  total_experience_years: number;
  summary: string;
  skills: {
    original: string[];
    normalized: NormalizedSkills;
  };
  career_history: CareerHistoryItem[];
  education: EducationItem[];
  certifications?: string[];
  languages?: string[];
  social_links?: {
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
}

export interface CandidateStatistics {
  total_candidates: number;
  avg_experience_years: number;
  top_skills: Array<{ skill: string; count: number }>;
  location_distribution: Record<string, number>;
}

export interface PaginatedCandidates {
  items: CandidateProfile[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}
