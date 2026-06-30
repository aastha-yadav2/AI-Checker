"""
TalentSense AI - Vector Store.
"""

import faiss
import numpy as np
import logging
import os

logger = logging.getLogger(__name__)

class FAISSStore:
    """FAISS-backed vector store for semantic search using inner product."""

    def __init__(self):
        self.index = None
        self.dimension = None
        self.id_map = {}  # Map faiss internal id to string ids (e.g. candidate_id)
        self.reverse_id_map = {} # string id to faiss internal id
        self.next_id = 0

    def build_index(self, dimension: int):
        """Initializes a new FAISS IndexFlatIP index."""
        self.dimension = dimension
        self.index = faiss.IndexFlatIP(dimension)
        # Using IndexIDMap to store custom IDs, but wait, IndexFlatIP doesn't support add_with_ids out of the box unless wrapped in IndexIDMap.
        self.index = faiss.IndexIDMap(self.index)
        self.id_map = {}
        self.next_id = 0
        logger.info(f"Built FAISS index with dimension {dimension}")

    def add_vectors(self, embeddings: np.ndarray, ids: list[str]):
        """
        Add vectors to the FAISS index with string IDs.
        """
        if self.index is None:
            if len(embeddings) > 0:
                self.build_index(embeddings.shape[1])
            else:
                return

        if len(embeddings) != len(ids):
            raise ValueError("Number of embeddings must match number of ids")

        if len(embeddings) == 0:
            return

        faiss_ids = []
        for str_id in ids:
            faiss_ids.append(self.next_id)
            self.id_map[self.next_id] = str_id
            self.reverse_id_map[str_id] = self.next_id
            self.next_id += 1

        faiss_ids_array = np.array(faiss_ids, dtype=np.int64)
        
        # Ensure embeddings are float32
        embeddings = embeddings.astype(np.float32)
        
        self.index.add_with_ids(embeddings, faiss_ids_array)
        logger.info(f"Added {len(embeddings)} vectors to FAISS index.")

    def search(self, query_vector: np.ndarray, top_k: int = 10) -> list[dict]:
        """
        Search the index for the nearest neighbors.
        """
        if self.index is None or self.index.ntotal == 0:
            return []

        query_vector = query_vector.astype(np.float32)
        if len(query_vector.shape) == 1:
            query_vector = np.expand_dims(query_vector, axis=0)

        distances, faiss_ids = self.index.search(query_vector, top_k)
        
        results = []
        for i in range(len(faiss_ids[0])):
            f_id = faiss_ids[0][i]
            if f_id != -1: # -1 means no result found
                str_id = self.id_map.get(f_id)
                score = float(distances[0][i])
                if str_id:
                    results.append({"candidate_id": str_id, "score": score})
                    
        return results

    def save(self, path: str = "data/faiss_index.bin"):
        """Persist the FAISS index to disk."""
        if self.index is None:
            logger.warning("No index to save.")
            return

        os.makedirs(os.path.dirname(path), exist_ok=True)
        faiss.write_index(self.index, path)
        
        # Also need to save the id mapping, otherwise we lose the string IDs.
        import json
        mapping_path = path + ".json"
        with open(mapping_path, "w") as f:
            json.dump({
                "id_map": self.id_map,
                "next_id": self.next_id
            }, f)
            
        logger.info(f"Saved FAISS index to {path}")

    def load(self, path: str = "data/faiss_index.bin"):
        """Load a FAISS index from disk."""
        if not os.path.exists(path):
            logger.warning(f"Index file {path} not found.")
            return

        self.index = faiss.read_index(path)
        self.dimension = self.index.d
        
        mapping_path = path + ".json"
        if os.path.exists(mapping_path):
            import json
            with open(mapping_path, "r") as f:
                data = json.load(f)
                # Convert string keys back to int for id_map
                self.id_map = {int(k): v for k, v in data.get("id_map", {}).items()}
                self.next_id = data.get("next_id", 0)
                self.reverse_id_map = {v: k for k, v in self.id_map.items()}
                
        logger.info(f"Loaded FAISS index from {path} with {self.index.ntotal} vectors.")
