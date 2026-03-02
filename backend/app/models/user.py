import uuid
from datetime import datetime, timezone
from sqlalchemy import String, Boolean, DateTime, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    username: Mapped[str] = mapped_column(String(100), unique=True, nullable=False, index=True)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(200), nullable=True)
    bio: Mapped[str] = mapped_column(Text, nullable=True)
    avatar_url: Mapped[str] = mapped_column(String(500), nullable=True)

    # Creator profile
    niche: Mapped[str] = mapped_column(String(100), nullable=True)
    platform_focus: Mapped[str] = mapped_column(String(200), nullable=True)  # comma-separated

    # Subscription
    plan: Mapped[str] = mapped_column(String(20), default="free")  # free, pro, business
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )

    # Relationships
    activities = relationship("UserActivity", back_populates="user", lazy="dynamic")
    preferences = relationship("UserPreference", back_populates="user", lazy="dynamic")
    scripts = relationship("GeneratedScript", back_populates="user", lazy="dynamic")
    team_memberships = relationship("TeamMember", back_populates="user", lazy="dynamic")
