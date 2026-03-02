import uuid
from datetime import datetime, timezone
from sqlalchemy import String, DateTime, Integer, Float, Text
from sqlalchemy.orm import Mapped, mapped_column
from app.core.database import Base


class TrendingTopic(Base):
    __tablename__ = "trending_topics"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    title: Mapped[str] = mapped_column(String(300), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=True)
    category: Mapped[str] = mapped_column(
        String(50), nullable=False, index=True
    )  # entertainment, geopolitics, pop_culture, sports, tech
    source: Mapped[str] = mapped_column(String(100), nullable=True)  # google_trends, twitter, reddit
    trend_score: Mapped[float] = mapped_column(Float, default=0.0)
    region: Mapped[str] = mapped_column(String(10), default="IN")
    related_keywords: Mapped[str] = mapped_column(Text, nullable=True)  # JSON array

    fetched_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)


class TrendingAudio(Base):
    __tablename__ = "trending_audios"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    name: Mapped[str] = mapped_column(String(300), nullable=False)
    artist: Mapped[str] = mapped_column(String(200), nullable=True)
    platform: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    audio_url: Mapped[str] = mapped_column(String(500), nullable=True)
    preview_url: Mapped[str] = mapped_column(String(500), nullable=True)

    # Categorization
    mood: Mapped[str] = mapped_column(
        String(50), nullable=True
    )  # energetic, chill, emotional, funny, dramatic
    genre: Mapped[str] = mapped_column(String(50), nullable=True)
    best_for: Mapped[str] = mapped_column(Text, nullable=True)  # JSON array of use cases

    # Popularity
    usage_count: Mapped[int] = mapped_column(Integer, default=0)
    trend_score: Mapped[float] = mapped_column(Float, default=0.0)

    fetched_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
