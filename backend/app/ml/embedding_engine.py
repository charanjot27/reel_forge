"""
Semantic embedding and matching engine.

Converts text (user intent, reel captions/transcripts) into embedding vectors
and performs cosine similarity matching to find the most relevant reels.
"""

import json
import logging
from typing import Optional

import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

logger = logging.getLogger(__name__)

# Lazy-loaded model
_model = None


def _get_model():
    """Lazy-load the sentence transformer model."""
    global _model
    if _model is None:
        try:
            from sentence_transformers import SentenceTransformer

            _model = SentenceTransformer("all-MiniLM-L6-v2")
            logger.info("Loaded embedding model: all-MiniLM-L6-v2")
        except Exception as e:
            logger.error(f"Failed to load embedding model: {e}")
            raise
    return _model


class EmbeddingEngine:
    """Handles text embedding and semantic similarity search."""

    def __init__(self):
        self.model_name = "all-MiniLM-L6-v2"
        self.embedding_dim = 384

    def encode_text(self, text: str) -> list[float]:
        """Convert text to embedding vector."""
        model = _get_model()
        embedding = model.encode(text, normalize_embeddings=True)
        return embedding.tolist()

    def encode_batch(self, texts: list[str]) -> list[list[float]]:
        """Batch encode multiple texts."""
        model = _get_model()
        embeddings = model.encode(texts, normalize_embeddings=True, batch_size=64)
        return embeddings.tolist()

    def compute_similarity(
        self, query_embedding: list[float], candidate_embeddings: list[list[float]]
    ) -> list[float]:
        """Compute cosine similarity between query and candidates."""
        query_vec = np.array(query_embedding).reshape(1, -1)
        candidate_matrix = np.array(candidate_embeddings)
        similarities = cosine_similarity(query_vec, candidate_matrix)[0]
        return similarities.tolist()

    def find_top_matches(
        self,
        query_embedding: list[float],
        candidates: list[dict],
        top_k: int = 20,
        min_score: float = 0.3,
    ) -> list[dict]:
        """
        Find top-k most similar reels to the query.

        Args:
            query_embedding: The user's intent embedding
            candidates: List of dicts with 'id' and 'embedding' keys
            top_k: Number of top results to return
            min_score: Minimum similarity score threshold

        Returns:
            List of matched reels with similarity scores
        """
        if not candidates:
            return []

        embeddings = []
        valid_candidates = []

        for candidate in candidates:
            emb = candidate.get("embedding")
            if emb is not None:
                if isinstance(emb, str):
                    emb = json.loads(emb)
                embeddings.append(emb)
                valid_candidates.append(candidate)

        if not embeddings:
            return []

        scores = self.compute_similarity(query_embedding, embeddings)

        # Pair candidates with scores and sort
        scored = []
        for candidate, score in zip(valid_candidates, scores):
            if score >= min_score:
                scored.append({**candidate, "similarity_score": round(score, 4)})

        scored.sort(key=lambda x: x["similarity_score"], reverse=True)
        return scored[:top_k]

    def build_reel_text(self, reel: dict) -> str:
        """Build searchable text representation from reel metadata."""
        parts = []
        if reel.get("caption"):
            parts.append(reel["caption"])
        if reel.get("transcript"):
            parts.append(reel["transcript"])
        if reel.get("hashtags"):
            tags = reel["hashtags"]
            if isinstance(tags, str):
                try:
                    tags = json.loads(tags)
                except (json.JSONDecodeError, TypeError):
                    tags = [tags]
            if isinstance(tags, list):
                parts.append(" ".join(f"#{t}" for t in tags))
        if reel.get("tags"):
            t = reel["tags"]
            if isinstance(t, str):
                try:
                    t = json.loads(t)
                except (json.JSONDecodeError, TypeError):
                    t = [t]
            if isinstance(t, list):
                parts.append(" ".join(t))
        return " ".join(parts)
