"""
TalentSense AI - Application Configuration.

Provides a Pydantic BaseSettings class that loads configuration from
environment variables and an optional `.env` file.
"""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables / .env file."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
    )

    # --- Core ---
    APP_NAME: str = "TalentSense AI"
    VERSION: str = "1.0.0"
    DEBUG: bool = False

    # --- Database ---
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/talentsense"

    # --- AI / Embeddings ---
    GEMINI_API_KEY: str = ""
    EMBEDDING_MODEL_NAME: str = "BAAI/bge-large-en-v1.5"

    # --- Frontend ---
    FRONTEND_URL: str = "http://localhost:5173"


@lru_cache()
def get_settings() -> Settings:
    """Return a cached Settings instance (dependency-injectable)."""
    return Settings()
