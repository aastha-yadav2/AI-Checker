"""
TalentSense AI - Job Service.

Business logic layer for job posting operations.
"""

from typing import Any, Dict, List, Optional


class JobService:
    """Service class encapsulating job-posting business logic.

    All methods are placeholders and will be implemented once the
    database models and schemas are finalized.
    """

    async def list_jobs(
        self,
        *,
        page: int = 1,
        size: int = 20,
        search: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Return a paginated list of job postings.

        TODO: Query the jobs table with optional full-text search.
        """
        raise NotImplementedError

    async def create_job(self, *, data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new job posting.

        TODO: Validate input, persist to DB, and return the created entity.
        """
        raise NotImplementedError

    async def get_job(self, *, job_id: int) -> Dict[str, Any]:
        """Retrieve a single job by ID.

        TODO: Fetch from DB; raise 404 if not found.
        """
        raise NotImplementedError

    async def update_job(self, *, job_id: int, data: Dict[str, Any]) -> Dict[str, Any]:
        """Update an existing job posting.

        TODO: Merge changes and persist.
        """
        raise NotImplementedError

    async def delete_job(self, *, job_id: int) -> None:
        """Delete a job posting.

        TODO: Soft-delete or hard-delete from DB.
        """
        raise NotImplementedError
