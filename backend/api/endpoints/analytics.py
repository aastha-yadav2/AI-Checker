"""
TalentSense AI - Analytics Endpoints.

Endpoints for retrieving dashboard statistics and recruitment reports.
"""

from fastapi import APIRouter

router = APIRouter()


@router.get("/dashboard")
async def get_dashboard_stats() -> dict:
    """Return aggregated dashboard statistics for the recruitment pipeline."""
    return {"message": "Dashboard stats - endpoint coming soon"}


@router.get("/reports")
async def get_reports() -> dict:
    """Return generated recruitment analytics reports."""
    return {"message": "Reports - endpoint coming soon"}
