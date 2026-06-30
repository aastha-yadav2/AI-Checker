import sys
from pathlib import Path

# Add backend directory to path to ensure imports work regardless of execution context
backend_dir = Path(__file__).resolve().parent.parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from fastapi import APIRouter, Query, HTTPException
from schemas.candidate import CandidateListResponse, StatisticsResponse, CandidateProfile
from services.candidate_intelligence import candidate_service

router = APIRouter(prefix="/candidates", tags=["candidates"])

@router.get("/intelligence", response_model=CandidateListResponse)
async def get_intelligence(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    search: str = Query("", description="Search by name or role"),
    sort_by: str = Query("experience_desc", description="Sort criteria")
):
    """
    Get paginated, filtered, and sorted candidates.
    """
    try:
        profiles, total = candidate_service.get_candidates(
            page=page, limit=limit, search=search, sort_by=sort_by
        )
        return CandidateListResponse(
            data=profiles,
            total=total,
            page=page,
            limit=limit
        )
    except FileNotFoundError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/statistics", response_model=StatisticsResponse)
async def get_statistics():
    """
    Get aggregate statistics of all candidates.
    """
    try:
        stats = candidate_service.get_statistics()
        return StatisticsResponse(**stats)
    except FileNotFoundError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{candidate_id}/profile", response_model=CandidateProfile)
async def get_candidate_profile(candidate_id: str):
    """
    Get detailed processed profile for a specific candidate.
    """
    try:
        profile = candidate_service.get_candidate_profile(candidate_id)
        if not profile:
            raise HTTPException(status_code=404, detail="Candidate not found")
        return profile
    except FileNotFoundError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
