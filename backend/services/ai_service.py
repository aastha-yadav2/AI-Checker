"""
TalentSense AI - Gemini AI Service.

Provides a reusable wrapper around the Google Generative AI (Gemini) SDK
for analysing job descriptions and returning structured JSON data.
"""

import json
import logging
from typing import Any, Optional

import google.generativeai as genai

from config import get_settings

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Prompt template
# ---------------------------------------------------------------------------
_JD_ANALYSIS_PROMPT = """\
You are an expert HR analyst and recruiter. Analyse the following job \
description and extract structured information.

Return ONLY valid JSON with exactly these keys (no markdown fences, no \
extra commentary):

{{
  "job_title": "<string>",
  "department": "<string>",
  "employment_type": "<string>",
  "seniority_level": "<string>",
  "industry": "<string>",
  "summary": "<string - a concise 2-3 sentence summary of the role>",
  "required_skills": ["<string>", ...],
  "preferred_skills": ["<string>", ...],
  "soft_skills": ["<string>", ...],
  "responsibilities": ["<string>", ...],
  "education": ["<string>", ...],
  "certifications": ["<string>", ...],
  "minimum_experience": "<string>",
  "preferred_experience": "<string>",
  "important_keywords": ["<string>", ...],
  "technical_domains": ["<string>", ...]
}}

If a field cannot be determined from the text, use an empty string for \
string fields or an empty list for list fields.

--- JOB DESCRIPTION START ---
{jd_text}
--- JOB DESCRIPTION END ---
"""


class GeminiService:
    """Wrapper around the Google Generative AI SDK for JD analysis.

    Attributes:
        model: The configured ``GenerativeModel`` instance.
    """

    def __init__(self) -> None:
        """Initialise the Gemini service.

        Reads ``GEMINI_API_KEY`` from application settings, configures the
        SDK, and instantiates the generative model.

        Raises:
            ValueError: If the API key is empty or not set.
        """
        settings = get_settings()
        api_key: str = settings.GEMINI_API_KEY

        if not api_key:
            raise ValueError(
                "GEMINI_API_KEY is not configured. "
                "Set it in your .env file or environment variables."
            )

        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel(
            model_name="gemini-2.0-flash",
            generation_config=genai.types.GenerationConfig(
                response_mime_type="application/json",
            ),
        )
        self._cached_jd_text: Optional[str] = None
        self._cached_analysis: Optional[dict[str, Any]] = None
        logger.info("GeminiService initialised with model 'gemini-2.0-flash'.")

    async def analyze_job_description(self, jd_text: str) -> dict[str, Any]:
        """Analyse a job description and return structured data.

        Args:
            jd_text: The raw text of the job description.

        Returns:
            A dictionary containing the extracted fields (see prompt for
            the full schema).

        Raises:
            RuntimeError: If the Gemini API call fails or the response
                cannot be parsed as valid JSON.
        """
        if self._cached_jd_text == jd_text and self._cached_analysis is not None:
            logger.info("Returning cached AI analysis for unchanged JD.")
            return self._cached_analysis

        prompt = _JD_ANALYSIS_PROMPT.format(jd_text=jd_text)

        try:
            response = self.model.generate_content(prompt)
        except Exception as exc:
            logger.exception("Gemini API call failed.")
            raise RuntimeError(f"Gemini API error: {exc}") from exc

        raw_text: str = response.text.strip()
        logger.debug("Raw Gemini response (first 500 chars): %s", raw_text[:500])

        try:
            parsed: dict[str, Any] = json.loads(raw_text)
        except json.JSONDecodeError as exc:
            logger.error(
                "Failed to parse Gemini response as JSON: %s",
                raw_text[:300],
            )
            raise RuntimeError(
                "Gemini returned invalid JSON. Please try again."
            ) from exc

        self._cached_jd_text = jd_text
        self._cached_analysis = parsed
        
        logger.info("Job description analysed successfully.")
        return parsed


# ---------------------------------------------------------------------------
# Cached singleton accessor
# ---------------------------------------------------------------------------
_gemini_service_instance: Optional[GeminiService] = None


def get_gemini_service() -> GeminiService:
    """Return a module-level cached :class:`GeminiService` instance.

    The instance is created on the first call and reused thereafter.

    Returns:
        GeminiService: The shared service instance.
    """
    global _gemini_service_instance  # noqa: PLW0603

    if _gemini_service_instance is None:
        _gemini_service_instance = GeminiService()

    return _gemini_service_instance
