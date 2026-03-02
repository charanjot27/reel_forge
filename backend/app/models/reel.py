import uuid
from datetime import datetime, timezone
from sqlalchemy import (
    String, DateTime, Integer, Float, Text, ForeignKey, JSON,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base


class Reel(Base):
    __tablename__ = "reels"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )

    # Source info
    platform: Mapped[str] = mapped_column(String(50), nullable=False, index=True)
    platform_id: Mapped[str] = mapped_column(String(200), nullable=True, unique=True)
    url: Mapped[str] = mapped_column(String(500), nullable=True)
    thumbnail_url: Mapped[str] = mapped_column(String(500), nullable=True)

    # Content
    caption: Mapped[str] = mapped_column(Text, nullable=True)
    transcript: Mapped[str] = mapped_column(Text, nullable=True)
    hashtags: Mapped[str] = mapped_column(Text, nullable=True)  # JSON array as string
    audio_name: Mapped[str] = mapped_column(String(300), nullable=True)
    audio_artist: Mapped[str] = mapped_column(String(200), nullable=True)

    # Categorization
    category_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("categories.id"), nullable=True, index=True
    )
    subcategory_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("subcategories.id"), nullable=True, index=True
    )
    tags: Mapped[str] = mapped_column(Text, nullable=True)  # JSON array as string

    # Engagement metrics
    likes: Mapped[int] = mapped_column(Integer, default=0)
    comments: Mapped[int] = mapped_column(Integer, default=0)
    shares: Mapped[int] = mapped_column(Integer, default=0)
    views: Mapped[int] = mapped_column(Integer, default=0)
    engagement_score: Mapped[float] = mapped_column(Float, default=0.0)

    # Reel attributes
    duration_seconds: Mapped[int] = mapped_column(Integer, nullable=True)
    format_type: Mapped[str] = mapped_column(
        String(50), nullable=True
    )  # pov, dialogue, meme, cinematic, storytelling
    tone: Mapped[str] = mapped_column(String(50), nullable=True)  # funny, serious, hype, emotional

    # Metadata
    creator_handle: Mapped[str] = mapped_column(String(200), nullable=True)
    creator_followers: Mapped[int] = mapped_column(Integer, nullable=True)
    posted_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=True)

    # ML
    embedding_id: Mapped[str] = mapped_column(String(36), nullable=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )

    # Relationships
    category = relationship("Category", lazy="selectin")
    subcategory = relationship("Subcategory", lazy="selectin")
    embedding = relationship("ReelEmbedding", back_populates="reel", uselist=False, lazy="selectin")


class ReelEmbedding(Base):
    __tablename__ = "reel_embeddings"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    reel_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("reels.id"), unique=True, nullable=False, index=True
    )
    # Store embedding as JSON array of floats
    embedding_vector: Mapped[str] = mapped_column(Text, nullable=False)
    model_name: Mapped[str] = mapped_column(String(100), default="all-MiniLM-L6-v2")

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    reel = relationship("Reel", back_populates="embedding")
