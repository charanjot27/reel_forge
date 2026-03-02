import uuid
from datetime import datetime, timezone
from sqlalchemy import String, DateTime, Text, ForeignKey, Float, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base


class GeneratedScript(Base):
    __tablename__ = "generated_scripts"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    user_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("users.id"), nullable=False, index=True
    )

    # Input context
    intent: Mapped[str] = mapped_column(Text, nullable=False)
    category_id: Mapped[str] = mapped_column(String(36), nullable=True)
    subcategory_id: Mapped[str] = mapped_column(String(36), nullable=True)
    reference_reel_ids: Mapped[str] = mapped_column(Text, nullable=True)  # JSON array

    # Generated content
    script_text: Mapped[str] = mapped_column(Text, nullable=False)
    script_style: Mapped[str] = mapped_column(
        String(50), nullable=True
    )  # pov, dialogue, storytelling, meme, cinematic
    hook_line: Mapped[str] = mapped_column(Text, nullable=True)
    suggested_hashtags: Mapped[str] = mapped_column(Text, nullable=True)  # JSON array
    suggested_audio: Mapped[str] = mapped_column(Text, nullable=True)  # JSON object
    thumbnail_idea: Mapped[str] = mapped_column(Text, nullable=True)
    meme_clip_suggestions: Mapped[str] = mapped_column(Text, nullable=True)  # JSON array

    # Metadata
    llm_model: Mapped[str] = mapped_column(String(100), nullable=True)
    generation_time_ms: Mapped[float] = mapped_column(Float, nullable=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    user = relationship("User", back_populates="scripts")
