"""
TalentSense AI - Ranking Service.

Business logic layer for AI-powered candidate ranking.
"""

import logging
import hashlib
import asyncio
from typing import Any, Dict, List, Optional
from services.jd_loader import get_job_description
from services.ai_service import get_gemini_service
from services.semantic_service import semantic_service

logger = logging.getLogger(__name__)

WEIGHTS = {
    "semantic": 0.40,
    "skills": 0.20,
    "experience": 0.15,
    "education": 0.10,
    "signals": 0.10,
    "soft_skills": 0.05
}

class HybridRankingService:
    def __init__(self):
        self._cached_rankings = []
        self._cached_rankings_dict = {}
        self._last_jd_hash = None
        self._is_running = False
        self._task = None

    def _hash_jd(self, jd_text: str) -> str:
        return hashlib.md5(jd_text.encode("utf-8")).hexdigest()

    def _calculate_skills_score(self, jd_skills: List[str], candidate_skills: List[Dict[str, Any]]):
        if not jd_skills:
            return 100.0, []
            
        # extract candidate skill names
        cand_skill_names = [str(s.get("name", "")).lower() for s in candidate_skills if isinstance(s, dict)]
        if not cand_skill_names and candidate_skills and isinstance(candidate_skills[0], str):
            cand_skill_names = [str(s).lower() for s in candidate_skills]
            
        matched_count = 0
        missing = []
        
        for skill in jd_skills:
            if str(skill).lower() in cand_skill_names:
                matched_count += 1
            else:
                missing.append(skill)
                
        score = (matched_count / len(jd_skills)) * 100
        return score, missing

    def _calculate_experience_score(self, min_exp_str: str, cand_exp_years: float, candidate_history: List[Dict]):
        # Base experience matching
        try:
            import re
            numbers = re.findall(r'\d+', str(min_exp_str))
            min_exp = float(numbers[0]) if numbers else 0.0
            
            # career progression / stability checks
            progression_bonus = 0
            if candidate_history and len(candidate_history) > 0:
                progression_bonus = min(len(candidate_history) * 2, 10) # Simple bonus for having history
            
            if min_exp == 0:
                base_score = 90.0
            elif cand_exp_years >= min_exp:
                base_score = 100.0
            else:
                base_score = (cand_exp_years / min_exp) * 100
                
            return min(base_score + progression_bonus, 100.0)
        except Exception:
            return 70.0

    def _calculate_education_score(self, jd_edu_req: str, candidate_edu: List[Dict], candidate_certs: List[Dict]):
        # Simple heuristic: having degree / certs yields higher score
        score = 50.0
        if candidate_edu:
            score += 30
        if candidate_certs:
            score += 20
        return min(score, 100.0)

    def _calculate_redrob_signals_score(self, signals: Dict[str, Any]):
        if not signals or not isinstance(signals, dict):
            return 50.0
            
        # Completeness
        completeness = float(signals.get("profile_completeness_score", 50.0))
        
        # Activity
        response_rate = float(signals.get("recruiter_response_rate", 0.5)) * 100
        interview_rate = float(signals.get("interview_completion_rate", 0.5)) * 100
        github_score = float(signals.get("github_activity_score", 0))
        if github_score < 0: github_score = 50.0
        
        # Composite score
        score = (completeness * 0.4) + (response_rate * 0.3) + (interview_rate * 0.2) + (github_score * 0.1)
        return min(max(score, 0), 100.0)
        
    def _calculate_soft_skills_score(self, jd_soft: List[str], cand_soft: List[str]):
        if not jd_soft: return 100.0
        cand_soft_lower = [str(s).lower() for s in cand_soft]
        matched = sum(1 for s in jd_soft if str(s).lower() in cand_soft_lower)
        return (matched / len(jd_soft)) * 100

    async def run_ranking_async(self):
        """Asynchronous execution of the ranking pipeline."""
        self._is_running = True
        try:
            jd_text = get_job_description()
            if not jd_text:
                logger.warning("No JD text found.")
                return 0

            jd_hash = self._hash_jd(jd_text)
            if self._last_jd_hash == jd_hash and self._cached_rankings:
                logger.info("JD unchanged, returning cached rankings.")
                return len(self._cached_rankings)

            ai_service = get_gemini_service()
            try:
                jd_analysis = await ai_service.analyze_job_description(jd_text)
            except Exception as e:
                logger.error(f"JD analysis failed: {e}")
                jd_analysis = {}

            # Get semantic candidates
            candidates = semantic_service.search_candidates(jd_analysis, limit=100)
            if not candidates:
                logger.warning("No candidates returned from semantic search.")
                return 0

            results = []
            jd_req_skills = jd_analysis.get("required_skills", []) or []
            jd_pref_skills = jd_analysis.get("preferred_skills", []) or []
            jd_all_skills = jd_req_skills + jd_pref_skills
            jd_soft_skills = jd_analysis.get("soft_skills", []) or []
            jd_min_exp = jd_analysis.get("minimum_experience", "")
            jd_edu_req = jd_analysis.get("education_requirements", "")

            for cand in candidates:
                cid = cand.get("candidate_id")
                profile = cand.get("profile", {})
                
                # Semantic Similarity (40%)
                semantic_score = min(float(cand.get("match_score", 0.0)) * 100, 100.0)

                # Skills Match (20%)
                cand_tech_skills = cand.get("skills", []) or cand.get("technical_skills", []) or []
                skills_score, missing_skills = self._calculate_skills_score(jd_all_skills, cand_tech_skills)

                # Experience Match (15%)
                cand_exp_years = float(profile.get("years_of_experience", 0))
                cand_history = cand.get("career_history", [])
                exp_score = self._calculate_experience_score(jd_min_exp, cand_exp_years, cand_history)

                # Education & Certs (10%)
                cand_edu = cand.get("education", [])
                cand_certs = cand.get("certifications", [])
                edu_score = self._calculate_education_score(jd_edu_req, cand_edu, cand_certs)

                # Redrob Signals (10%)
                signals = cand.get("redrob_signals", {})
                signal_score = self._calculate_redrob_signals_score(signals)

                # Soft Skills (5%)
                cand_soft = cand.get("soft_skills", []) or cand.get("languages", []) or []
                soft_skills_score = self._calculate_soft_skills_score(jd_soft_skills, cand_soft)

                # Final Score Calculation
                final_score = (
                    semantic_score * WEIGHTS["semantic"] +
                    skills_score * WEIGHTS["skills"] +
                    exp_score * WEIGHTS["experience"] +
                    edu_score * WEIGHTS["education"] +
                    signal_score * WEIGHTS["signals"] +
                    soft_skills_score * WEIGHTS["soft_skills"]
                )
                
                final_score = round(final_score, 1)

                # Explainability
                if final_score >= 80: confidence = "High"
                elif final_score >= 60: confidence = "Medium"
                else: confidence = "Low"

                strengths = []
                if skills_score >= 80: strengths.append("Strong technical skill match")
                if exp_score >= 90: strengths.append("Meets or exceeds experience requirements")
                if semantic_score >= 80: strengths.append("Highly relevant profile context")
                if signal_score >= 85: strengths.append("Excellent platform engagement signals")

                suggestions = []
                if missing_skills: suggestions.append(f"Consider acquiring skills: {', '.join(missing_skills[:3])}")
                if edu_score < 70: suggestions.append("Consider pursuing relevant certifications")
                
                if not strengths: strengths.append("Average profile fit")
                if not suggestions: suggestions.append("Profile is well-aligned with requirements")

                reason = f"Candidate achieved a {confidence.lower()} confidence match based on overall profile fit and semantic alignment."

                ranked_item = {
                    "candidate_id": cid,
                    "first_name": profile.get("anonymized_name", cand.get("first_name", "Unknown")),
                    "last_name": cand.get("last_name", ""),
                    "current_title": profile.get("current_title", cand.get("current_title", "")),
                    "final_score": final_score,
                    "components": {
                        "semantic_score": round(semantic_score, 1),
                        "skills_score": round(skills_score, 1),
                        "experience_score": round(exp_score, 1),
                        "education_score": round(edu_score, 1),
                        "signal_score": round(signal_score, 1),
                        "soft_skills_score": round(soft_skills_score, 1)
                    },
                    "explainability": {
                        "confidence": confidence,
                        "strengths": strengths,
                        "missing_skills": missing_skills,
                        "improvement_suggestions": suggestions,
                        "reason": reason
                    },
                    "raw_profile": cand
                }
                results.append(ranked_item)

            results.sort(key=lambda x: x["final_score"], reverse=True)
            self._cached_rankings = results
            self._cached_rankings_dict = {str(r["candidate_id"]): r for r in results}
            self._last_jd_hash = jd_hash
            logger.info(f"Hybrid ranking complete. Ranked {len(results)} candidates.")
            return len(results)
        finally:
            self._is_running = False

    async def run_ranking(self) -> int:
        """Trigger ranking. If not running, start it and await. (For simplicity in the API, we can just await it directly)."""
        if self._is_running:
            return -1 # indicates it is already running
        return await self.run_ranking_async()

    def get_rankings(self, page: int = 1, limit: int = 100) -> Dict[str, Any]:
        start = (page - 1) * limit
        end = start + limit
        paginated = self._cached_rankings[start:end]
        return {
            "total": len(self._cached_rankings),
            "page": page,
            "limit": limit,
            "data": paginated
        }
        
    def get_candidate_ranking(self, candidate_id: str) -> Optional[Dict[str, Any]]:
        return self._cached_rankings_dict.get(str(candidate_id))

ranking_service = HybridRankingService()
