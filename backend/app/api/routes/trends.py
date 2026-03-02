"""Trend Radar routes: trending topics, audios, and daily feed."""

import json
from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.models.trend import TrendingTopic, TrendingAudio
from app.services.trend_service import TrendService

router = APIRouter(prefix="/trends", tags=["Trend Radar"])

trend_service = TrendService()


class TrendResponse(BaseModel):
    id: str
    title: str
    description: str | None
    category: str
    trend_score: float
    related_keywords: list[str]


class AudioResponse(BaseModel):
    id: str
    name: str
    artist: str | None
    platform: str
    mood: str | None
    genre: str | None
    best_for: list[str]
    usage_count: int
    trend_score: float


@router.get("/topics", response_model=list[TrendResponse])
async def get_trending_topics(
    category: str | None = Query(None),
    limit: int = Query(20, le=50),
    db: AsyncSession = Depends(get_db),
):
    """Get current trending topics for the Trend Radar."""
    query = select(TrendingTopic).order_by(TrendingTopic.trend_score.desc())

    if category:
        query = query.where(TrendingTopic.category == category)

    query = query.limit(limit)
    result = await db.execute(query)
    topics = result.scalars().all()

    if not topics:
        # Seed with default trends
        topics = await _seed_trends(db)

    return [
        TrendResponse(
            id=t.id,
            title=t.title,
            description=t.description,
            category=t.category,
            trend_score=t.trend_score,
            related_keywords=json.loads(t.related_keywords) if t.related_keywords else [],
        )
        for t in topics
    ]


@router.get("/audios", response_model=list[AudioResponse])
async def get_trending_audios(
    mood: str | None = Query(None),
    platform: str | None = Query(None),
    limit: int = Query(20, le=50),
    db: AsyncSession = Depends(get_db),
):
    """Get trending audios with mood/platform filters."""
    query = select(TrendingAudio).order_by(TrendingAudio.trend_score.desc())

    if mood:
        query = query.where(TrendingAudio.mood == mood)
    if platform:
        query = query.where(TrendingAudio.platform == platform)

    query = query.limit(limit)
    result = await db.execute(query)
    audios = result.scalars().all()

    if not audios:
        audios = await _seed_audios(db)

    return [
        AudioResponse(
            id=a.id,
            name=a.name,
            artist=a.artist,
            platform=a.platform,
            mood=a.mood,
            genre=a.genre,
            best_for=json.loads(a.best_for) if a.best_for else [],
            usage_count=a.usage_count,
            trend_score=a.trend_score,
        )
        for a in audios
    ]


@router.get("/categories")
async def get_trend_categories():
    """Get available trend categories."""
    return {
        "categories": [
            {"key": "entertainment", "label": "Entertainment", "icon": "Film"},
            {"key": "geopolitics", "label": "Geopolitics", "icon": "Globe"},
            {"key": "pop_culture", "label": "Pop Culture", "icon": "Star"},
            {"key": "sports", "label": "Sports", "icon": "Trophy"},
            {"key": "tech", "label": "Tech", "icon": "Cpu"},
            {"key": "finance", "label": "Finance", "icon": "DollarSign"},
            {"key": "education", "label": "Education", "icon": "BookOpen"},
            {"key": "lifestyle", "label": "Lifestyle", "icon": "Heart"},
        ]
    }


@router.post("/refresh")
async def refresh_trends(db: AsyncSession = Depends(get_db)):
    """Trigger a refresh of trending data from external sources."""
    topics = await trend_service.fetch_google_trends()
    return {"message": "Trend refresh initiated", "fetched_count": len(topics)}


async def _seed_trends(db: AsyncSession) -> list[TrendingTopic]:
    """Seed trending topics for development."""
    seed_data = trend_service.get_seed_trends()
    topics = []
    for data in seed_data:
        topic = TrendingTopic(**data)
        db.add(topic)
        topics.append(topic)
    await db.flush()
    return topics


async def _seed_audios(db: AsyncSession) -> list[TrendingAudio]:
    """Seed trending audios for development."""
    seed_data = trend_service.get_seed_audios()
    audios = []
    for data in seed_data:
        audio = TrendingAudio(**data)
        db.add(audio)
        audios.append(audio)
    await db.flush()
    return audios
