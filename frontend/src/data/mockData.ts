/**
 * Centralized mock data for the TalentSense AI dashboard.
 * Stored separately for easy replacement with real API data later.
 */

// ─── Dashboard Stat Cards ──────────────────────────────────────
export interface DashboardStat {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  gradient: string;
}

export const dashboardStats: DashboardStat[] = [
  {
    id: 'total-candidates',
    title: 'Total Candidates',
    value: '1,284',
    change: '+12.5%',
    changeType: 'positive',
    icon: 'users',
    gradient: 'from-primary-600 to-primary-700',
  },
  {
    id: 'active-jobs',
    title: 'Active Job Descriptions',
    value: '24',
    change: '+3 new',
    changeType: 'positive',
    icon: 'briefcase',
    gradient: 'from-accent-500 to-accent-600',
  },
  {
    id: 'candidates-ranked',
    title: 'Candidates Ranked',
    value: '847',
    change: '+18.2%',
    changeType: 'positive',
    icon: 'trophy',
    gradient: 'from-emerald-500 to-emerald-600',
  },
  {
    id: 'avg-match-score',
    title: 'Average Match Score',
    value: '87.4%',
    change: '+5.2%',
    changeType: 'positive',
    icon: 'target',
    gradient: 'from-amber-500 to-orange-500',
  },
];

// ─── Recent Job Descriptions ────────────────────────────────────
export interface RecentJob {
  id: string;
  title: string;
  company: string;
  status: 'active' | 'closed' | 'draft' | 'paused';
  uploadedDate: string;
  applicants: number;
}

export const recentJobs: RecentJob[] = [
  {
    id: 'j-001',
    title: 'Senior React Developer',
    company: 'TechVault Inc.',
    status: 'active',
    uploadedDate: '2026-06-25',
    applicants: 42,
  },
  {
    id: 'j-002',
    title: 'ML Engineer',
    company: 'AI Dynamics',
    status: 'active',
    uploadedDate: '2026-06-23',
    applicants: 31,
  },
  {
    id: 'j-003',
    title: 'Product Designer',
    company: 'DesignLab Co.',
    status: 'paused',
    uploadedDate: '2026-06-20',
    applicants: 58,
  },
  {
    id: 'j-004',
    title: 'DevOps Engineer',
    company: 'CloudScale',
    status: 'active',
    uploadedDate: '2026-06-18',
    applicants: 27,
  },
  {
    id: 'j-005',
    title: 'Data Analyst',
    company: 'Insightful Analytics',
    status: 'closed',
    uploadedDate: '2026-06-10',
    applicants: 64,
  },
  {
    id: 'j-006',
    title: 'Backend Engineer (Go)',
    company: 'Microserve Ltd.',
    status: 'draft',
    uploadedDate: '2026-06-26',
    applicants: 0,
  },
];

// ─── Top Ranked Candidates ──────────────────────────────────────
export interface RankedCandidate {
  id: string;
  name: string;
  experience: string;
  matchScore: number;
  status: 'shortlisted' | 'interviewing' | 'offered' | 'new' | 'rejected';
  avatar: string;
  topSkill: string;
}

export const topRankedCandidates: RankedCandidate[] = [
  {
    id: 'c-001',
    name: 'Sarah Chen',
    experience: '6 years',
    matchScore: 96,
    status: 'interviewing',
    avatar: 'SC',
    topSkill: 'React',
  },
  {
    id: 'c-002',
    name: 'Alex Rivera',
    experience: '5 years',
    matchScore: 93,
    status: 'shortlisted',
    avatar: 'AR',
    topSkill: 'UI/UX',
  },
  {
    id: 'c-003',
    name: 'Marcus Johnson',
    experience: '8 years',
    matchScore: 91,
    status: 'offered',
    avatar: 'MJ',
    topSkill: 'DevOps',
  },
  {
    id: 'c-004',
    name: 'Priya Sharma',
    experience: '4 years',
    matchScore: 88,
    status: 'new',
    avatar: 'PS',
    topSkill: 'ML/AI',
  },
  {
    id: 'c-005',
    name: 'James Wright',
    experience: '3 years',
    matchScore: 84,
    status: 'shortlisted',
    avatar: 'JW',
    topSkill: 'Full-Stack',
  },
  {
    id: 'c-006',
    name: 'Emily Torres',
    experience: '7 years',
    matchScore: 82,
    status: 'new',
    avatar: 'ET',
    topSkill: 'Data',
  },
];

// ─── Skill Distribution (Analytics Preview) ─────────────────────
export interface SkillDistribution {
  skill: string;
  count: number;
  percentage: number;
  color: string;
}

export const skillDistribution: SkillDistribution[] = [
  { skill: 'React / TypeScript', count: 312, percentage: 85, color: 'from-primary-500 to-primary-400' },
  { skill: 'Python / ML', count: 245, percentage: 68, color: 'from-accent-500 to-accent-400' },
  { skill: 'Node.js', count: 198, percentage: 55, color: 'from-emerald-500 to-emerald-400' },
  { skill: 'AWS / Cloud', count: 176, percentage: 49, color: 'from-amber-500 to-amber-400' },
  { skill: 'SQL / Databases', count: 289, percentage: 80, color: 'from-cyan-500 to-cyan-400' },
  { skill: 'Docker / K8s', count: 142, percentage: 39, color: 'from-rose-500 to-rose-400' },
];

// ─── Experience Distribution (Analytics Preview) ────────────────
export interface ExperienceDistribution {
  range: string;
  count: number;
  percentage: number;
}

export const experienceDistribution: ExperienceDistribution[] = [
  { range: '0–2 yrs', count: 186, percentage: 14 },
  { range: '2–4 yrs', count: 342, percentage: 27 },
  { range: '4–6 yrs', count: 398, percentage: 31 },
  { range: '6–8 yrs', count: 214, percentage: 17 },
  { range: '8+ yrs', count: 144, percentage: 11 },
];

// ─── Match Score Overview (Analytics Preview) ───────────────────
export interface MatchScoreBucket {
  range: string;
  count: number;
  percentage: number;
  label: string;
}

export const matchScoreOverview: MatchScoreBucket[] = [
  { range: '90–100%', count: 84, percentage: 10, label: 'Excellent' },
  { range: '80–89%', count: 196, percentage: 23, label: 'Strong' },
  { range: '70–79%', count: 278, percentage: 33, label: 'Good' },
  { range: '60–69%', count: 168, percentage: 20, label: 'Fair' },
  { range: 'Below 60%', count: 121, percentage: 14, label: 'Low' },
];

// ─── Recent Activity ────────────────────────────────────────────
export interface ActivityItem {
  id: string;
  action: string;
  detail: string;
  time: string;
  type: 'candidate' | 'job' | 'ranking' | 'system';
}

export const recentActivity: ActivityItem[] = [
  {
    id: 'a-001',
    action: 'New candidate applied',
    detail: 'Sarah Chen — Senior React Developer',
    time: '2 minutes ago',
    type: 'candidate',
  },
  {
    id: 'a-002',
    action: 'Job posting published',
    detail: 'ML Engineer — AI Dynamics',
    time: '15 minutes ago',
    type: 'job',
  },
  {
    id: 'a-003',
    action: 'Rankings generated',
    detail: 'Full-Stack Developer — 24 candidates ranked',
    time: '1 hour ago',
    type: 'ranking',
  },
  {
    id: 'a-004',
    action: 'Interview scheduled',
    detail: 'Alex Rivera — Product Designer',
    time: '3 hours ago',
    type: 'candidate',
  },
  {
    id: 'a-005',
    action: 'System health check passed',
    detail: 'All services operational',
    time: '6 hours ago',
    type: 'system',
  },
];
