import os
import csv
import subprocess
from pathlib import Path
from typing import Dict, Any, List
import logging
from services.ranking_service import ranking_service

logger = logging.getLogger(__name__)

SUBMISSION_DIR = Path("d:/AI Checker/TalentSense-AI/output")
VALIDATE_SCRIPT = Path("d:/AI Checker/TalentSense-AI/data/validate_submission.py")

class SubmissionService:
    def __init__(self):
        SUBMISSION_DIR.mkdir(parents=True, exist_ok=True)
        self.output_file = SUBMISSION_DIR / "team_ai.csv"

    def generate_submission(self) -> str:
        """Generate the CSV submission from the cached rankings."""
        rankings = ranking_service._cached_rankings
        if not rankings:
            raise ValueError("No rankings found. Please run the ranking engine first.")

        # Take top 100
        top_100 = rankings[:100]

        # Enforce exact format: candidate_id, rank, score, reasoning
        # Validation script rules:
        # - exactly 100 data rows
        # - rank 1-100 unique
        # - score non-increasing
        # - if tied score, candidate_id must be ascending

        # First, ensure unique candidate IDs and correctly formatted data
        formatted = []
        for cand in top_100:
            cid = cand.get("candidate_id")
            # Convert final score (0-100) to 0.0-1.0 to match sample (0.9920 etc)
            score = cand.get("final_score", 0.0) / 100.0
            
            # Construct reasoning string
            role = cand.get("raw_profile", {}).get("profile", {}).get("current_title", "Candidate")
            exp = cand.get("raw_profile", {}).get("profile", {}).get("years_of_experience", 0)
            
            # Simple skills count
            skills = cand.get("raw_profile", {}).get("skills", [])
            skills_count = len(skills) if isinstance(skills, list) else 0
            
            signals = cand.get("raw_profile", {}).get("redrob_signals", {})
            response_rate = signals.get("recruiter_response_rate", 0.0) if isinstance(signals, dict) else 0.0
            
            reasoning = f"{role} with {exp} yrs; {skills_count} skills; response rate {response_rate:.2f}."
            
            formatted.append({
                "cid": cid,
                "score": score,
                "reasoning": reasoning
            })

        # Sort by score descending, then cid ascending
        formatted.sort(key=lambda x: (-x["score"], x["cid"]))

        # Assign ranks
        for i, item in enumerate(formatted):
            item["rank"] = i + 1

        # Write CSV
        with open(self.output_file, "w", newline="", encoding="utf-8") as f:
            writer = csv.writer(f)
            writer.writerow(["candidate_id", "rank", "score", "reasoning"])
            for item in formatted:
                writer.writerow([
                    item["cid"],
                    item["rank"],
                    f"{item['score']:.4f}",
                    item["reasoning"]
                ])
                
        return str(self.output_file)

    def validate_submission(self) -> Dict[str, Any]:
        """Validate the generated submission using the official script."""
        if not self.output_file.exists():
            return {"valid": False, "errors": ["Submission file not found. Generate it first."]}
            
        try:
            result = subprocess.run(
                ["python", str(VALIDATE_SCRIPT), str(self.output_file)],
                capture_output=True,
                text=True,
                cwd="d:/AI Checker/TalentSense-AI"
            )
            
            # If exit code is 0, it's valid.
            if result.returncode == 0:
                return {"valid": True, "message": "Submission is valid.", "errors": []}
            else:
                # Parse stdout for errors
                output = result.stdout.strip()
                errors = []
                for line in output.split("\n"):
                    if line.startswith("- "):
                        errors.append(line[2:])
                if not errors:
                    errors = [output]
                return {"valid": False, "errors": errors}
                
        except Exception as e:
            logger.exception("Failed to run validation script.")
            return {"valid": False, "errors": [str(e)]}

submission_service = SubmissionService()
