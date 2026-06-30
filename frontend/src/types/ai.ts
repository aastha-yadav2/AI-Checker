export interface JobAnalysis {
  job_title: string;
  department: string;
  employment_type: string;
  seniority_level: string;
  industry: string;
  summary: string;
  required_skills: string[];
  preferred_skills: string[];
  soft_skills: string[];
  responsibilities: string[];
  education: string[];
  certifications: string[];
  minimum_experience: string;
  preferred_experience: string;
  important_keywords: string[];
  technical_domains: string[];
}

export interface AnalyzeJobResponse {
  analysis: JobAnalysis;
  original_jd: string;
  processing_time: number;
  status: string;
  timestamp: string;
}

export interface JobDescriptionResponse {
  job_description: string;
  file_name: string;
  character_count: number;
}
