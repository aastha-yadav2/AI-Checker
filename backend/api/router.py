"""
TalentSense AI - Aggregated API Router.

Combines all endpoint sub-routers into a single api_router that is
mounted by the main application.
"""

from fastapi import APIRouter

from api.endpoints.jobs import router as jobs_router
from api.endpoints.candidates import router as candidates_router
from api.endpoints.rankings import router as rankings_router
from api.endpoints.analytics import router as analytics_router
from api.endpoints.ai import router as ai_router
from api.endpoints.semantic import router as semantic_router
from api.endpoints.submission import router as submission_router
from api.endpoints.insights import router as insights_router
from api.endpoints.demo import router as demo_router

api_router = APIRouter()

api_router.include_router(jobs_router, prefix="/jobs", tags=["Jobs"])
api_router.include_router(candidates_router, prefix="/candidates", tags=["Candidates"])
api_router.include_router(rankings_router, prefix="/rankings", tags=["Rankings"])
api_router.include_router(analytics_router, prefix="/analytics", tags=["Analytics"])
api_router.include_router(ai_router, prefix="/ai", tags=["AI"])
api_router.include_router(semantic_router, prefix="/semantic", tags=["Semantic"])
api_router.include_router(submission_router, prefix="/submission", tags=["Submission"])
api_router.include_router(insights_router, prefix="/insights", tags=["Insights"])
api_router.include_router(demo_router, prefix="/demo", tags=["Demo"])
