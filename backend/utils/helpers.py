"""
TalentSense AI - Common Utility Functions.

A collection of small, reusable helpers used throughout the application.
"""

import uuid
from datetime import datetime, timezone
from typing import Optional


def generate_uuid() -> str:
    """Generate a new UUID4 string.

    Returns:
        A lowercase hex UUID string (e.g. ``'550e8400-e29b-...'``).
    """
    return str(uuid.uuid4())


def format_date(
    dt: datetime,
    fmt: str = "%Y-%m-%d %H:%M:%S",
) -> str:
    """Format a datetime object into a human-readable string.

    Args:
        dt: The datetime to format.
        fmt: strftime format string (default ISO-ish).

    Returns:
        The formatted date string.
    """
    return dt.strftime(fmt)


def utc_now() -> datetime:
    """Return the current UTC time as a timezone-aware datetime.

    Returns:
        A ``datetime`` with ``tzinfo=timezone.utc``.
    """
    return datetime.now(timezone.utc)


def truncate(text: str, max_length: int = 100, suffix: str = "...") -> str:
    """Truncate a string to a maximum length, appending a suffix if cut.

    Args:
        text: The input string.
        max_length: Maximum allowed length (including suffix).
        suffix: String appended when truncation occurs.

    Returns:
        The (possibly truncated) string.
    """
    if len(text) <= max_length:
        return text
    return text[: max_length - len(suffix)] + suffix


def safe_int(value: Optional[str], default: int = 0) -> int:
    """Safely convert a string to an integer, returning a default on failure.

    Args:
        value: The string to convert.
        default: Value returned if conversion fails.

    Returns:
        The converted integer or the default.
    """
    if value is None:
        return default
    try:
        return int(value)
    except (ValueError, TypeError):
        return default
