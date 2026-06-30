from fastapi import APIRouter, BackgroundTasks, HTTPException
from typing import Dict, Any, List
from services.semantic_service import semantic_service

router = APIRouter()

@router.post("/index")
async def start_indexing(background_tasks: BackgroundTasks):
    """Starts the background task to build the FAISS index."""
    background_tasks.add_task(semantic_service.build_index_task)
    return {"status": "started"}

@router.get("/status")
async def get_status():
    """Returns the status of the FAISS index."""
    return semantic_service.get_status()

@router.post("/search")
async def search_candidates(job_description_dict: Dict[str, Any]):
    """Searches candidates using semantic embedding."""
    try:
        results = semantic_service.search_candidates(job_description_dict)
        return {"results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
