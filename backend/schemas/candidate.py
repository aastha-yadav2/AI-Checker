from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class SkillSet(BaseModel):
    original: List[str]
    normalized: List[str]

class CandidateProfile(BaseModel):
    candidate_id: str
    full_name: str
    current_role: Optional[str] = None
    current_company: Optional[str] = None
    total_experience_years: Optional[float] = 0.0
    education: List[Dict[str, Any]] = Field(default_factory=list)
    skills: SkillSet
    technical_skills: List[str] = Field(default_factory=list)
    soft_skills: List[str] = Field(default_factory=list)
    certifications: List[Dict[str, Any]] = Field(default_factory=list)
    projects: List[Dict[str, Any]] = Field(default_factory=list)
    career_timeline: List[Dict[str, Any]] = Field(default_factory=list)
    languages: List[str] = Field(default_factory=list)
    location: Optional[str] = None
    summary: Optional[str] = None
    original_raw_profile: Dict[str, Any]

class CandidateListResponse(BaseModel):
    data: List[CandidateProfile]
    total: int
    page: int
    limit: int

class StatisticsResponse(BaseModel):
    total_candidates: int
    avg_experience: float
    top_skills: Dict[str, int]
