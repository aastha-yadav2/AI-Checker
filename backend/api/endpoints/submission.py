import os
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from services.submission_service import submission_service
from services.ranking_service import ranking_service
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

@router.post("/generate", status_code=200)
async def generate_submission():
    """Generate the final submission CSV based on ranking results."""
    try:
        if not ranking_service._cached_rankings:
            raise HTTPException(status_code=400, detail="Rankings not available. Please run the AI Ranking Engine first.")
        
        file_path = submission_service.generate_submission()
        return {"status": "success", "message": "Submission generated successfully", "file_path": file_path}
    except Exception as e:
        logger.exception("Failed to generate submission")
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/validate", status_code=200)
async def validate_submission():
    """Validate the generated submission CSV using the official script."""
    try:
        result = submission_service.validate_submission()
        return result
    except Exception as e:
        logger.exception("Failed to validate submission")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/download")
async def download_submission():
    """Download the generated submission CSV."""
    if not submission_service.output_file.exists():
        raise HTTPException(status_code=404, detail="Submission file not found. Generate it first.")
    
    return FileResponse(
        path=submission_service.output_file,
        filename="team_ai.csv",
        media_type="text/csv"
    )

@router.get("/status")
async def get_status():
    """Check if submission file exists and its status."""
    exists = submission_service.output_file.exists()
    return {
        "exists": exists,
        "last_modified": os.path.getmtime(submission_service.output_file) if exists else None
    }
