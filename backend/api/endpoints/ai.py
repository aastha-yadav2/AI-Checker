"""
TalentSense AI - AI Analysis Endpoints.

Exposes routes for reading and analysing the stored job description
via Google Gemini.
"""

import logging
import time
from datetime import datetime, timezone
from typing import Any

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from services.jd_loader import get_job_description
from services.ai_service import get_gemini_service

logger = logging.getLogger(__name__)

router = APIRouter()


# ---------------------------------------------------------------------------
# Response models
# ---------------------------------------------------------------------------
class JobDescriptionResponse(BaseModel):
    """Response model for the raw job description text."""

    job_description: str = Field(..., description="Raw text of the job description.")


class JDAnalysisResponse(BaseModel):
    """Response model for the AI-analysed job description."""

    analysis: dict[str, Any] = Field(
        ..., description="Structured data extracted by Gemini."
    )
    original_jd: str = Field(
        ..., description="The raw job description text that was analysed."
    )
    processing_time: float = Field(
        ..., description="Time taken to process in seconds."
    )
    status: str = Field(
        default="success", description="Status of the analysis."
    )
    timestamp: str = Field(
        ..., description="ISO-8601 timestamp of when the analysis was performed."
    )


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------
@router.get(
    "/job-description",
    response_model=JobDescriptionResponse,
    summary="Get raw job description",
)
async def get_raw_job_description() -> JobDescriptionResponse:
    """Return the raw text extracted from the stored job description file.

    Raises:
        HTTPException 404: If the job description file is missing or empty.
    """
    jd_text: str = get_job_description()

    if not jd_text:
        raise HTTPException(
            status_code=404,
            detail="Job description file not found or is empty.",
        )

    return JobDescriptionResponse(job_description=jd_text)


@router.post(
    "/analyze-job",
    response_model=JDAnalysisResponse,
    summary="Analyse the job description with Gemini AI",
)
async def analyze_job_description() -> JDAnalysisResponse:
    """Read the stored job description, send it to Gemini for analysis,
    and return the structured result.

    Raises:
        HTTPException 404: If the job description file is missing or empty.
        HTTPException 503: If the AI service encounters an error.
    """
    # 1. Load JD text
    jd_text: str = get_job_description()
    if not jd_text:
        raise HTTPException(
            status_code=404,
            detail="Job description file not found or is empty.",
        )

    # 2. Analyse via Gemini
    start_time = time.time()
    try:
        service = get_gemini_service()
        analysis: dict[str, Any] = await service.analyze_job_description(jd_text)
    except ValueError as exc:
        # API key not configured
        logger.error("AI service configuration error: %s", exc)
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except RuntimeError as exc:
        # Gemini API or JSON parsing failure
        logger.error("AI service runtime error: %s", exc)
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    processing_time = round(time.time() - start_time, 2)

    return JDAnalysisResponse(
        analysis=analysis,
        original_jd=jd_text,
        processing_time=processing_time,
        status="success",
        timestamp=datetime.now(timezone.utc).isoformat(),
    )
