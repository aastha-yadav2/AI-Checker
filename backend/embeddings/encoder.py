"""
TalentSense AI - Semantic Encoder.
"""

import numpy as np
from sentence_transformers import SentenceTransformer
import logging

logger = logging.getLogger(__name__)

from config import get_settings
settings = get_settings()

class SemanticEncoder:
    """Encodes text into semantic embeddings using Sentence Transformers."""

    def __init__(self):
        try:
            model_name = settings.EMBEDDING_MODEL_NAME
            logger.info(f"Loading embedding model: {model_name}")
            self.model = SentenceTransformer(model_name)
        except Exception as e:
            logger.error(f"Failed to load {settings.EMBEDDING_MODEL_NAME}: {e}. Falling back to all-mpnet-base-v2")
            self.model = SentenceTransformer("all-mpnet-base-v2")

    def encode(self, texts: list[str]) -> np.ndarray:
        """
        Encode a list of texts into a numpy array of embeddings.
        Returns normalized embeddings suitable for inner product similarity.
        """
        if not texts:
            return np.array([])
        
        # sentence-transformers normalize_embeddings parameter ensures vectors are normalized
        embeddings = self.model.encode(texts, normalize_embeddings=True)
        return embeddings
