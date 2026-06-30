"""
TalentSense AI - Rankings Endpoints.

Endpoints for generating and retrieving AI-powered candidate rankings.
"""

from fastapi import APIRouter, Query, HTTPException
from services.ranking_service import ranking_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter()

@router.post("/run", status_code=200)
async def generate_rankings() -> dict:
    """Trigger AI-powered ranking generation for candidates."""
    try:
        count = await ranking_service.run_ranking()
        if count == -1:
            return {"status": "running", "message": "Ranking is already running."}
        return {"status": "success", "count": count}
    except Exception as e:
        logger.exception("Failed to run rankings")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/results")
async def get_rankings(page: int = Query(1, ge=1), limit: int = Query(20, ge=1, le=100)) -> dict:
    """Retrieve the ranked list of candidates."""
    return ranking_service.get_rankings(page=page, limit=limit)

@router.get("/{candidate_id}")
async def get_candidate_ranking(candidate_id: str) -> dict:
    """Retrieve specific ranking detail for a candidate."""
    ranking = ranking_service.get_candidate_ranking(candidate_id)
    if not ranking:
        raise HTTPException(status_code=404, detail="Candidate ranking not found")
    return ranking
