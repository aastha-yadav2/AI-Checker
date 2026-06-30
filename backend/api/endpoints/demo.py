import logging
import time
from fastapi import APIRouter, HTTPException
from services.jd_loader import get_job_description
from services.ai_service import get_gemini_service
from services.semantic_service import semantic_service
from services.ranking_service import ranking_service
from services.submission_service import submission_service

logger = logging.getLogger(__name__)
router = APIRouter()

@router.post("/run")
async def run_demo():
    """Run the complete TalentSense AI pipeline end-to-end."""
    steps = []
    overall_start = time.time()
    
    try:
        # Step 1: Load Job Description
        t = time.time()
        jd_text = get_job_description()
        if not jd_text:
            steps.append({"step": "Load Job Description", "status": "failed", "error": "No job description found. Please upload one first."})
            return {"success": False, "steps": steps, "total_time": round(time.time() - overall_start, 2)}
        steps.append({"step": "Load Job Description", "status": "completed", "time": round(time.time() - t, 2)})
        
        # Step 2: Gemini Analysis
        t = time.time()
        try:
            ai_service = get_gemini_service()
            jd_analysis = await ai_service.analyze_job_description(jd_text)
            steps.append({"step": "Gemini Job Analysis", "status": "completed", "time": round(time.time() - t, 2)})
        except Exception as e:
            steps.append({"step": "Gemini Job Analysis", "status": "warning", "error": str(e), "time": round(time.time() - t, 2)})
            jd_analysis = {}

        # Step 3: Semantic Embeddings + FAISS Index
        t = time.time()
        try:
            if not semantic_service._index:
                semantic_service.build_index()
            steps.append({"step": "Semantic Embeddings & FAISS Index", "status": "completed", "time": round(time.time() - t, 2)})
        except Exception as e:
            steps.append({"step": "Semantic Embeddings & FAISS Index", "status": "failed", "error": str(e), "time": round(time.time() - t, 2)})
            return {"success": False, "steps": steps, "total_time": round(time.time() - overall_start, 2)}

        # Step 4: Hybrid AI Ranking
        t = time.time()
        try:
            ranking_service._last_jd_hash = None  # Force re-rank for demo
            count = await ranking_service.run_ranking()
            if count <= 0:
                steps.append({"step": "Hybrid AI Ranking", "status": "failed", "error": "No candidates ranked.", "time": round(time.time() - t, 2)})
                return {"success": False, "steps": steps, "total_time": round(time.time() - overall_start, 2)}
            steps.append({"step": "Hybrid AI Ranking", "status": "completed", "count": count, "time": round(time.time() - t, 2)})
        except Exception as e:
            steps.append({"step": "Hybrid AI Ranking", "status": "failed", "error": str(e), "time": round(time.time() - t, 2)})
            return {"success": False, "steps": steps, "total_time": round(time.time() - overall_start, 2)}

        # Step 5: Submission Generation
        t = time.time()
        try:
            file_path = submission_service.generate_submission()
            steps.append({"step": "Submission Generation", "status": "completed", "file": file_path, "time": round(time.time() - t, 2)})
        except Exception as e:
            steps.append({"step": "Submission Generation", "status": "failed", "error": str(e), "time": round(time.time() - t, 2)})
            return {"success": False, "steps": steps, "total_time": round(time.time() - overall_start, 2)}

        # Step 6: Validation
        t = time.time()
        try:
            validation = submission_service.validate_submission()
            steps.append({"step": "Submission Validation", "status": "completed" if validation.get("valid") else "warning", "result": validation, "time": round(time.time() - t, 2)})
        except Exception as e:
            steps.append({"step": "Submission Validation", "status": "warning", "error": str(e), "time": round(time.time() - t, 2)})

        total_time = round(time.time() - overall_start, 2)
        return {"success": True, "steps": steps, "total_time": total_time}

    except Exception as e:
        logger.exception("Demo pipeline failed")
        steps.append({"step": "Pipeline", "status": "failed", "error": str(e)})
        return {"success": False, "steps": steps, "total_time": round(time.time() - overall_start, 2)}
