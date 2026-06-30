"""
TalentSense AI - Dependency Injection.

Reusable FastAPI dependencies for database sessions, authentication,
and other cross-cutting concerns.
"""

from typing import AsyncGenerator, Any


async def get_db() -> AsyncGenerator[Any, None]:
    """Yield an async database session.

    TODO: Replace with a real AsyncSession from database.session once
    the database layer is fully wired up.

    Yields:
        An async database session instance.
    """
    # Placeholder – will be replaced with:
    # async with get_async_session() as session:
    #     yield session
    yield None


async def get_current_user() -> dict:
    """Return the currently authenticated user.

    TODO: Implement JWT token validation and user lookup.

    Returns:
        A dict representing the authenticated user.
    """
    # Placeholder – will decode JWT and query user from DB
    return {"id": 0, "email": "placeholder@example.com", "role": "admin"}
