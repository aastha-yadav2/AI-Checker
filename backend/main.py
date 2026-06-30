"""
TalentSense AI API - Main Application Entry Point.

This module initializes the FastAPI application, configures middleware,
registers routers, and defines application lifecycle events.
"""

import logging
from contextlib import asynccontextmanager

import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import get_settings
from api.router import api_router

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application startup and shutdown lifecycle events."""
    # Startup
    settings = get_settings()
    logger.info("Starting TalentSense AI API v%s", settings.VERSION)
    logger.info("Debug mode: %s", settings.DEBUG)
    logger.info("Frontend URL: %s", settings.FRONTEND_URL)
    yield
    # Shutdown
    logger.info("Shutting down TalentSense AI API...")
    logger.info("Cleanup complete. Goodbye!")


app = FastAPI(
    title="TalentSense AI API",
    description=(
        "AI-powered recruitment platform API for intelligent candidate screening, "
        "resume parsing, and automated ranking using Google Gemini and FAISS."
    ),
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# ---------------------------------------------------------------------------
# CORS Middleware
# ---------------------------------------------------------------------------
settings = get_settings()

_origins: list[str] = list(
    dict.fromkeys([settings.FRONTEND_URL, "http://localhost:5173"])
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Routers
# ---------------------------------------------------------------------------
app.include_router(api_router, prefix="/api/v1")


# ---------------------------------------------------------------------------
# Health Check
# ---------------------------------------------------------------------------
@app.get("/health", tags=["Health"])
async def health_check() -> dict:
    """Return the current health status of the API."""
    return {
        "status": "healthy",
        "version": "1.0.0",
        "service": "TalentSense AI API",
    }


# ---------------------------------------------------------------------------
# Entry Point
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG,
    )
