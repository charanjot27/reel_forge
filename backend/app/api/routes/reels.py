"""Reel search, discovery, and semantic matching routes."""

import json
from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.reel import Reel, ReelEmbedding
from app.ml.embedding_engine import EmbeddingEngine
from app.services.personalization import PersonalizationService

router = APIRouter(prefix="/reels", tags=["Reels"])

embedding_engine = EmbeddingEngine()
personalization = PersonalizationService()


class ReelResponse(BaseModel):
    id: str
    platform: str
    url: str | None
    thumbnail_url: str | None
    caption: str | None
    hashtags: str | None
    audio_name: str | None
    audio_artist: str | None
    likes: int
    comments: int
    shares: int
    views: int
    engagement_score: float
    format_type: str | None
    tone: str | None
    creator_handle: str | None
    similarity_score: float | None = None


class SearchRequest(BaseModel):
    intent: str
    category_id: str | None = None
    subcategory_id: str | None = None
    top_k: int = 20
    min_score: float = 0.3


class SearchResponse(BaseModel):
    query: str
    total_candidates: int
    results: list[ReelResponse]


@router.post("/search", response_model=SearchResponse)
async def semantic_search(
    req: SearchRequest,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    """
    Step 4 of HookLab flow: Vector semantic matching.

    Takes user intent + category filters, encodes the intent to embeddings,
    and finds the top matching reels via cosine similarity.
    """
    # Build query filters
    filters = []
    if req.category_id:
        filters.append(Reel.category_id == req.category_id)
    if req.subcategory_id:
        filters.append(Reel.subcategory_id == req.subcategory_id)

    # Fetch candidate reels with embeddings
    query = select(Reel, ReelEmbedding).outerjoin(
        ReelEmbedding, Reel.id == ReelEmbedding.reel_id
    )
    if filters:
        query = query.where(and_(*filters))

    result = await db.execute(query)
    rows = result.all()

    # Encode user intent
    query_embedding = embedding_engine.encode_text(req.intent)

    # Build candidate list
    candidates = []
    for reel, embedding in rows:
        candidate = {
            "id": reel.id,
            "platform": reel.platform,
            "url": reel.url,
            "thumbnail_url": reel.thumbnail_url,
            "caption": reel.caption,
            "hashtags": reel.hashtags,
            "audio_name": reel.audio_name,
            "audio_artist": reel.audio_artist,
            "likes": reel.likes,
            "comments": reel.comments,
            "shares": reel.shares,
            "views": reel.views,
            "engagement_score": reel.engagement_score,
            "format_type": reel.format_type,
            "tone": reel.tone,
            "creator_handle": reel.creator_handle,
            "category_id": reel.category_id,
        }
        if embedding:
            candidate["embedding"] = embedding.embedding_vector
        candidates.append(candidate)

    # Filter candidates that have embeddings and find matches
    candidates_with_embeddings = [c for c in candidates if c.get("embedding")]

    if candidates_with_embeddings:
        matches = embedding_engine.find_top_matches(
            query_embedding,
            candidates_with_embeddings,
            top_k=req.top_k,
            min_score=req.min_score,
        )
    else:
        # Fallback: return by engagement score if no embeddings yet
        candidates.sort(key=lambda x: x.get("engagement_score", 0), reverse=True)
        matches = candidates[: req.top_k]
        for m in matches:
            m["similarity_score"] = None

    results = [
        ReelResponse(
            id=m["id"],
            platform=m["platform"],
            url=m.get("url"),
            thumbnail_url=m.get("thumbnail_url"),
            caption=m.get("caption"),
            hashtags=m.get("hashtags"),
            audio_name=m.get("audio_name"),
            audio_artist=m.get("audio_artist"),
            likes=m.get("likes", 0),
            comments=m.get("comments", 0),
            shares=m.get("shares", 0),
            views=m.get("views", 0),
            engagement_score=m.get("engagement_score", 0),
            format_type=m.get("format_type"),
            tone=m.get("tone"),
            creator_handle=m.get("creator_handle"),
            similarity_score=m.get("similarity_score"),
        )
        for m in matches
    ]

    return SearchResponse(
        query=req.intent,
        total_candidates=len(candidates),
        results=results,
    )


@router.get("/", response_model=list[ReelResponse])
async def list_reels(
    category_id: str | None = Query(None),
    subcategory_id: str | None = Query(None),
    platform: str | None = Query(None),
    limit: int = Query(50, le=200),
    offset: int = Query(0),
    db: AsyncSession = Depends(get_db),
):
    """Browse reels with optional filters."""
    query = select(Reel)

    if category_id:
        query = query.where(Reel.category_id == category_id)
    if subcategory_id:
        query = query.where(Reel.subcategory_id == subcategory_id)
    if platform:
        query = query.where(Reel.platform == platform)

    query = query.order_by(Reel.engagement_score.desc()).offset(offset).limit(limit)

    result = await db.execute(query)
    reels = result.scalars().all()

    return [
        ReelResponse(
            id=r.id,
            platform=r.platform,
            url=r.url,
            thumbnail_url=r.thumbnail_url,
            caption=r.caption,
            hashtags=r.hashtags,
            audio_name=r.audio_name,
            audio_artist=r.audio_artist,
            likes=r.likes,
            comments=r.comments,
            shares=r.shares,
            views=r.views,
            engagement_score=r.engagement_score,
            format_type=r.format_type,
            tone=r.tone,
            creator_handle=r.creator_handle,
        )
        for r in reels
    ]


@router.get("/{reel_id}", response_model=ReelResponse)
async def get_reel(reel_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Reel).where(Reel.id == reel_id))
    reel = result.scalar_one_or_none()

    if not reel:
        raise HTTPException(status_code=404, detail="Reel not found")

    return ReelResponse(
        id=reel.id,
        platform=reel.platform,
        url=reel.url,
        thumbnail_url=reel.thumbnail_url,
        caption=reel.caption,
        hashtags=reel.hashtags,
        audio_name=reel.audio_name,
        audio_artist=reel.audio_artist,
        likes=reel.likes,
        comments=reel.comments,
        shares=reel.shares,
        views=reel.views,
        engagement_score=reel.engagement_score,
        format_type=reel.format_type,
        tone=reel.tone,
        creator_handle=reel.creator_handle,
    )
