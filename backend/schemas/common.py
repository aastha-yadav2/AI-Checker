"""
TalentSense AI - Common Pydantic Schemas.

Shared response models used across multiple endpoints.
"""

from typing import Generic, List, TypeVar

from pydantic import BaseModel, Field

T = TypeVar("T")


class HealthResponse(BaseModel):
    """Schema for the /health endpoint response."""

    status: str = Field(..., examples=["healthy"])
    version: str = Field(..., examples=["1.0.0"])
    service: str = Field(..., examples=["TalentSense AI API"])


class MessageResponse(BaseModel):
    """Generic single-message response."""

    message: str = Field(..., examples=["Operation completed successfully"])


class PaginatedResponse(BaseModel, Generic[T]):
    """Generic paginated response wrapper.

    Attributes:
        items: List of result items for the current page.
        total: Total number of items across all pages.
        page: Current page number (1-indexed).
        size: Number of items per page.
        pages: Total number of pages.
    """

    items: List[T] = Field(default_factory=list)
    total: int = Field(..., ge=0, examples=[100])
    page: int = Field(..., ge=1, examples=[1])
    size: int = Field(..., ge=1, examples=[20])
    pages: int = Field(..., ge=0, examples=[5])
