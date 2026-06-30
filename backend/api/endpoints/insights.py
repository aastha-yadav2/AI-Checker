from fastapi import APIRouter, HTTPException, Query
from services.ranking_service import ranking_service
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

@router.get("/")
async def get_insights():
    """Get aggregated insights from the current ranking results."""
    rankings = ranking_service._cached_rankings
    if not rankings:
        return {
            "total_candidates": 0,
            "average_score": 0,
            "average_experience": 0,
            "top_skills": [],
            "missing_skills": [],
            "confidence_distribution": {"High": 0, "Medium": 0, "Low": 0},
            "top_candidates": []
        }
    
    total = len(rankings)
    total_score = sum(r["final_score"] for r in rankings)
    
    # Calculate average experience
    total_exp = 0
    skills_found = {}
    missing_skills = {}
    conf_dist = {"High": 0, "Medium": 0, "Low": 0}
    
    for r in rankings:
        # Experience
        exp = float(r.get("raw_profile", {}).get("profile", {}).get("years_of_experience", 0))
        total_exp += exp
        
        # Confidence
        conf = r.get("explainability", {}).get("confidence", "Low")
        conf_dist[conf] = conf_dist.get(conf, 0) + 1
        
        # Skills
        raw_skills = r.get("raw_profile", {}).get("skills", [])
        if isinstance(raw_skills, list):
            for s in raw_skills:
                if isinstance(s, dict):
                    name = str(s.get("name", "")).strip()
                    if name:
                        skills_found[name] = skills_found.get(name, 0) + 1
                elif isinstance(s, str):
                    name = s.strip()
                    if name:
                        skills_found[name] = skills_found.get(name, 0) + 1
                        
        # Missing
        missing = r.get("explainability", {}).get("missing_skills", [])
        for m in missing:
            missing_skills[m] = missing_skills.get(m, 0) + 1

    top_skills_sorted = sorted(skills_found.items(), key=lambda x: x[1], reverse=True)[:10]
    missing_skills_sorted = sorted(missing_skills.items(), key=lambda x: x[1], reverse=True)[:10]
    
    return {
        "total_candidates": total,
        "average_score": round(total_score / total, 1),
        "average_experience": round(total_exp / total, 1),
        "top_skills": [{"name": k, "count": v} for k, v in top_skills_sorted],
        "missing_skills": [{"name": k, "count": v} for k, v in missing_skills_sorted],
        "confidence_distribution": conf_dist,
        "top_candidates": rankings[:5]
    }

@router.get("/compare")
async def compare_candidates(id1: str = Query(...), id2: str = Query(...)):
    """Compare two candidates by ID."""
    cand1 = ranking_service.get_candidate_ranking(id1)
    cand2 = ranking_service.get_candidate_ranking(id2)
    
    if not cand1 or not cand2:
        raise HTTPException(status_code=404, detail="One or both candidate rankings not found.")
        
    return {
        "candidate1": cand1,
        "candidate2": cand2
    }
