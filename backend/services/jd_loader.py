"""
TalentSense AI - Job Description Loader Service.

Reads and caches the job description text from a DOCX file located
in the project's ``data/`` directory. The file is read once and the
extracted text is held in memory for subsequent requests.
"""

import logging
from pathlib import Path
from typing import Optional

from docx import Document

logger = logging.getLogger(__name__)

# Resolved path to the DOCX file
_JD_FILE_PATH: Path = (
    Path(__file__).resolve().parent.parent.parent / "data" / "job_description.docx"
)

# Module-level cache
_cached_jd_text: Optional[str] = None


def get_job_description() -> str:
    """Return the full text extracted from ``job_description.docx``.

    The file is read only on the first call; subsequent calls return the
    cached string.  If the file cannot be found or read, an empty string
    is returned and the error is logged.

    Returns:
        str: The concatenated paragraph text from the DOCX file, or an
        empty string if the file is unavailable.
    """
    global _cached_jd_text  # noqa: PLW0603

    if _cached_jd_text is not None:
        logger.debug("Returning cached job description text.")
        return _cached_jd_text

    if not _JD_FILE_PATH.exists():
        logger.error(
            "Job description file not found at: %s",
            _JD_FILE_PATH,
        )
        return ""

    try:
        doc = Document(str(_JD_FILE_PATH))
        paragraphs: list[str] = [p.text for p in doc.paragraphs if p.text.strip()]
        _cached_jd_text = "\n".join(paragraphs)
        logger.info(
            "Job description loaded successfully (%d characters).",
            len(_cached_jd_text),
        )
        return _cached_jd_text
    except Exception:
        logger.exception("Failed to read job description from %s", _JD_FILE_PATH)
        return ""
