import json
import logging
from pathlib import Path
from typing import Dict, List, Optional, Any, Tuple
import asyncio

logger = logging.getLogger(__name__)

class CandidateIntelligenceService:
    def __init__(self):
        self.data_path = Path(__file__).resolve().parent.parent.parent / 'data' / 'candidates.jsonl'
        self._profile_cache: Dict[str, Dict[str, Any]] = {}
        self._index: List[Dict[str, Any]] = []
        self._stats_cache: Optional[Dict[str, Any]] = None
        self._index_initialized = False

    def _init_index(self):
        """Initialize the in-memory index for pagination and sorting."""
        if self._index_initialized:
            return
        
        if not self.data_path.exists():
            logger.warning(f"Data file not found at {self.data_path}")
            self._index_initialized = True
            return

        idx = []
        with open(self.data_path, 'r', encoding='utf-8') as f:
            for line in f:
                if not line.strip():
                    continue
                try:
                    raw_profile = json.loads(line)
                    exp_val = raw_profile.get('years_of_experience', 0.0)
                    exp = float(exp_val) if exp_val is not None else 0.0
                    
                    idx.append({
                        'id': str(raw_profile.get('candidate_id', raw_profile.get('id', ''))),
                        'name': raw_profile.get('anonymized_name', ''),
                        'title': raw_profile.get('current_title', ''),
                        'experience': exp
                    })
                except (json.JSONDecodeError, ValueError, TypeError):
                    continue
                    
        self._index = idx
        self._index_initialized = True

    def normalize_skills(self, skills_list: List[str]) -> Dict[str, List[str]]:
        """Normalize common technology names and remove duplicates."""
        mapping = {
            'js': 'JavaScript',
            'javascript': 'JavaScript',
            'node': 'Node.js',
            'node.js': 'Node.js',
            'nodejs': 'Node.js',
            'py': 'Python',
            'python': 'Python',
            'react.js': 'React',
            'reactjs': 'React',
            'react': 'React',
            'vue.js': 'Vue',
            'vuejs': 'Vue',
            'vue': 'Vue',
        }
        
        normalized = []
        for skill in skills_list:
            clean = skill.strip().lower()
            if clean in mapping:
                normalized.append(mapping[clean])
            else:
                normalized.append(skill.strip())
                
        unique_normalized = list(dict.fromkeys(normalized))
            
        return {
            'original': skills_list,
            'normalized': unique_normalized
        }

    def process_candidate(self, raw: Dict[str, Any]) -> Dict[str, Any]:
        """Convert a raw candidate dictionary to a structured profile."""
        raw_skills = raw.get('skills', [])
        if isinstance(raw_skills, str):
            raw_skills = [s.strip() for s in raw_skills.split(',')]
            
        skills_info = self.normalize_skills(raw_skills)
        
        try:
            exp_val = raw.get('years_of_experience', 0.0)
            exp = float(exp_val) if exp_val is not None else 0.0
        except (ValueError, TypeError):
            exp = 0.0
            
        return {
            'candidate_id': str(raw.get('candidate_id', raw.get('id', ''))),
            'full_name': raw.get('anonymized_name', ''),
            'current_role': raw.get('current_title'),
            'current_company': raw.get('current_company'),
            'total_experience_years': exp,
            'education': raw.get('education', []),
            'skills': skills_info,
            'technical_skills': skills_info['normalized'],
            'soft_skills': [],
            'certifications': raw.get('certifications', []),
            'projects': [],
            'career_timeline': raw.get('career_history', []),
            'languages': raw.get('languages', []),
            'location': raw.get('location'),
            'summary': raw.get('summary'),
            'original_raw_profile': raw
        }

    def get_candidate_profile(self, candidate_id: str) -> Optional[Dict[str, Any]]:
        """Fetch a single candidate profile, utilizing the cache."""
        candidate_id = str(candidate_id)
        if candidate_id in self._profile_cache:
            return self._profile_cache[candidate_id]
            
        if not self.data_path.exists():
            return None
            
        with open(self.data_path, 'r', encoding='utf-8') as f:
            for line in f:
                if not line.strip():
                    continue
                try:
                    raw = json.loads(line)
                    current_id = str(raw.get('candidate_id', raw.get('id', '')))
                    if current_id == candidate_id:
                        processed = self.process_candidate(raw)
                        self._profile_cache[candidate_id] = processed
                        return processed
                except json.JSONDecodeError:
                    continue
                    
        return None

    def get_candidates(self, page: int = 1, limit: int = 20, search: str = "", sort_by: str = "experience_desc") -> Tuple[List[Dict[str, Any]], int]:
        self._init_index()
        
        filtered = self._index
        if search:
            search_lower = search.lower()
            filtered = [
                item for item in self._index 
                if search_lower in item['name'].lower() or search_lower in (item['title'] or '').lower()
            ]
            
        if sort_by == 'experience_desc':
            filtered.sort(key=lambda x: x['experience'], reverse=True)
        elif sort_by == 'experience_asc':
            filtered.sort(key=lambda x: x['experience'])
        elif sort_by == 'name_asc':
            filtered.sort(key=lambda x: x['name'])
        elif sort_by == 'name_desc':
            filtered.sort(key=lambda x: x['name'], reverse=True)
            
        start_idx = (page - 1) * limit
        end_idx = start_idx + limit
        page_items = filtered[start_idx:end_idx]
        
        profiles = []
        for item in page_items:
            profile = self.get_candidate_profile(item['id'])
            if profile:
                profiles.append(profile)
                
        return profiles, len(filtered)

    def _compute_statistics_sync(self):
        self._init_index()
        
        total_exp = 0.0
        skills_count = {}
        
        if self.data_path.exists():
            with open(self.data_path, 'r', encoding='utf-8') as f:
                for line in f:
                    if not line.strip():
                        continue
                    try:
                        raw = json.loads(line)
                        skills = raw.get('skills', [])
                        if isinstance(skills, str):
                            skills = [s.strip() for s in skills.split(',')]
                        
                        normalized = self.normalize_skills(skills)['normalized']
                        for s in normalized:
                            skills_count[s] = skills_count.get(s, 0) + 1
                    except (json.JSONDecodeError, ValueError):
                        continue
                        
        sorted_skills = dict(sorted(skills_count.items(), key=lambda x: x[1], reverse=True)[:10])
        
        for item in self._index:
            total_exp += item['experience']
            
        self._stats_cache = {
            "total_candidates": len(self._index),
            "avg_experience": round(total_exp / len(self._index), 1) if self._index else 0,
            "top_skills": sorted_skills
        }
        self._is_computing_stats = False

    def get_statistics(self) -> Dict[str, Any]:
        if self._stats_cache:
            return self._stats_cache
            
        if not getattr(self, '_is_computing_stats', False):
            self._is_computing_stats = True
            loop = asyncio.get_event_loop()
            loop.run_in_executor(None, self._compute_statistics_sync)
            
        return {
            "total_candidates": 0,
            "avg_experience": 0.0,
            "top_skills": {}
        }

# Singleton instance
candidate_service = CandidateIntelligenceService()
