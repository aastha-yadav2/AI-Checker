"""
TalentSense AI - Candidate Service.

Business logic layer for candidate profile and resume operations.
"""

from typing import Any, Dict, List, Optional


class CandidateService:
    """Service class encapsulating candidate management business logic.

    All methods are placeholders and will be implemented once the
    database models, schemas, and resume parser are finalized.
    """

    async def list_candidates(
        self,
        *,
        page: int = 1,
        size: int = 20,
        search: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Return a paginated list of candidates.

        TODO: Query the candidates table with optional filtering.
        """
        raise NotImplementedError

    async def upload_resume(self, *, file_data: bytes, filename: str) -> Dict[str, Any]:
        """Parse and store an uploaded resume.

        TODO: Invoke ResumeParser, persist extracted data, and create
        a candidate profile.
        """
        raise NotImplementedError

    async def get_candidate(self, *, candidate_id: int) -> Dict[str, Any]:
        """Retrieve a single candidate profile by ID.

        TODO: Fetch from DB; raise 404 if not found.
        """
        raise NotImplementedError

    async def delete_candidate(self, *, candidate_id: int) -> None:
        """Delete a candidate profile.

        TODO: Remove candidate data and associated embeddings.
        """
        raise NotImplementedError
