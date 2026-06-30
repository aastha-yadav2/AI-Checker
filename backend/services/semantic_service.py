"""
TalentSense AI - Semantic Service.
"""
import asyncio
import json
import logging
import datetime
from pathlib import Path
from typing import Dict, Any, List

from config import get_settings
from embeddings.encoder import SemanticEncoder
from embeddings.vector_store import FAISSStore
from services.candidate_intelligence import candidate_service

logger = logging.getLogger(__name__)
settings = get_settings()

class SemanticService:
    def __init__(self):
        self._encoder = None
        self.store = FAISSStore()
        
        self.data_dir = Path("data")
        self.data_dir.mkdir(exist_ok=True)
        self.index_path = self.data_dir / "faiss_index.bin"
        self.cache_path = self.data_dir / "embedding_cache.json"
        
        self.status = "idle"
        self.last_built = None
        
        # Load existing index if it exists
        if self.index_path.exists():
            self.store.load(str(self.index_path))

    @property
    def encoder(self):
        if self._encoder is None:
            self._encoder = SemanticEncoder()
        return self._encoder

            
    def _get_cache(self) -> Dict[str, bool]:
        if self.cache_path.exists():
            with open(self.cache_path, "r", encoding="utf-8") as f:
                return json.load(f)
        return {}

    def _save_cache(self, cache: Dict[str, bool]):
        with open(self.cache_path, "w", encoding="utf-8") as f:
            json.dump(cache, f)

    def _prepare_candidate_text(self, profile: Dict[str, Any]) -> str:
        parts = []
        if profile.get('summary'):
            parts.append(f"Summary: {profile['summary']}")
            
        skills = profile.get('technical_skills', []) + profile.get('soft_skills', [])
        if skills:
            parts.append(f"Skills: {', '.join(skills)}")
            
        if profile.get('total_experience_years'):
            parts.append(f"Experience: {profile['total_experience_years']} years")
            
        if profile.get('career_timeline'):
            exp_text = []
            for role in profile['career_timeline']:
                title = role.get('title', '')
                company = role.get('company', '')
                desc = role.get('description', '')
                exp_text.append(f"{title} at {company}. {desc}")
            if exp_text:
                parts.append("Work History: " + " ".join(exp_text))
                
        return " | ".join(parts)

    def get_status(self) -> dict:
        count = self.store.index.ntotal if self.store.index else 0
        return {
            "status": self.status,
            "indexed_count": count,
            "model_name": settings.EMBEDDING_MODEL_NAME,
            "last_built": self.last_built
        }

    async def build_index_task(self):
        if self.status == "building":
            logger.warning("Index building is already in progress.")
            return
            
        self.status = "building"
        try:
            logger.info("Starting background index build.")
            cache = self._get_cache()
            
            page = 1
            limit = 50
            total_processed = 0
            
            while True:
                profiles, total = candidate_service.get_candidates(page=page, limit=limit)
                
                if not profiles:
                    break
                    
                texts_to_encode = []
                ids_to_add = []
                
                for profile in profiles:
                    cid = profile.get('candidate_id')
                    if cid and not cache.get(cid):
                        text = self._prepare_candidate_text(profile)
                        texts_to_encode.append(text)
                        ids_to_add.append(cid)
                        
                if texts_to_encode:
                    loop = asyncio.get_event_loop()
                    embeddings = await loop.run_in_executor(
                        None, 
                        self.encoder.encode, 
                        texts_to_encode
                    )
                    
                    self.store.add_vectors(embeddings, ids_to_add)
                    
                    for cid in ids_to_add:
                        cache[cid] = True
                        
                page += 1
                total_processed += len(profiles)
                logger.info(f"Processed {total_processed} / {total} candidates for embeddings.")
                
            self.store.save(str(self.index_path))
            self._save_cache(cache)
            
            self.last_built = datetime.datetime.now().isoformat()
            
        except Exception as e:
            logger.error(f"Error during index build: {e}")
        finally:
            self.status = "idle"
            logger.info("Index build completed.")

    def search_candidates(self, job_description_dict: Dict[str, Any], limit: int = 100) -> List[Dict[str, Any]]:
        parts = []
        if job_description_dict.get("title"):
            parts.append(f"Title: {job_description_dict['title']}")
        if job_description_dict.get("summary"):
            parts.append(f"Summary: {job_description_dict['summary']}")
        if job_description_dict.get("required_skills"):
            skills = job_description_dict["required_skills"]
            if isinstance(skills, list):
                parts.append(f"Required Skills: {', '.join(skills)}")
            else:
                parts.append(f"Required Skills: {skills}")
                
        jd_text = " | ".join(parts)
        
        query_vector = self.encoder.encode([jd_text])[0]
        results = self.store.search(query_vector, top_k=limit)
        
        hydrated = []
        for res in results:
            cid = res["candidate_id"]
            profile = candidate_service.get_candidate_profile(cid)
            if profile:
                profile_copy = dict(profile)
                profile_copy["match_score"] = res["score"]
                hydrated.append(profile_copy)
                
        return hydrated

semantic_service = SemanticService()
