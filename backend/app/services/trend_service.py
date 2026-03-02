"""
Trend Radar service.

Fetches and aggregates trending topics from multiple sources
(Google Trends, platform signals) for the daily trend feed.
"""

import json
import logging
from datetime import datetime, timezone
from typing import Optional

from app.core.config import get_settings

logger = logging.getLogger(__name__)
settings = get_settings()


# Default trend categories with seed data
DEFAULT_TREND_CATEGORIES = [
    "entertainment",
    "geopolitics",
    "pop_culture",
    "sports",
    "tech",
    "finance",
    "education",
    "lifestyle",
]


class TrendService:
    """Fetches and manages trending topics and audios."""

    async def fetch_google_trends(
        self, region: str = "india", category: str = ""
    ) -> list[dict]:
        """Fetch trending topics from Google Trends using pytrends."""
        try:
            from pytrends.request import TrendReq

            pytrends = TrendReq(hl="en-US", tz=330)

            # Get real-time trending searches
            trending = pytrends.trending_searches(pn=region)

            topics = []
            for _, row in trending.head(20).iterrows():
                topic = row[0]
                topics.append(
                    {
                        "title": topic,
                        "category": category or "general",
                        "source": "google_trends",
                        "region": region.upper()[:2],
                        "trend_score": 1.0,
                        "fetched_at": datetime.now(timezone.utc).isoformat(),
                    }
                )

            return topics
        except Exception as e:
            logger.error(f"Google Trends fetch failed: {e}")
            return []

    async def fetch_trending_audios(self, platform: str = "instagram") -> list[dict]:
        """Fetch trending audios from platform data."""
        # This would typically use platform APIs or Apify
        # Returning structured format for when API is connected
        return []

    def get_seed_trends(self) -> list[dict]:
        """Return seed trending data for development/demo."""
        return [
            {
                "title": "AI-Generated Content Debate",
                "description": "Creators discussing authenticity vs AI tools",
                "category": "tech",
                "trend_score": 95.0,
                "related_keywords": json.dumps(
                    ["AI content", "authenticity", "creator economy"]
                ),
            },
            {
                "title": "Quick Finance Tips Format",
                "description": "30-second personal finance breakdowns going viral",
                "category": "finance",
                "trend_score": 88.0,
                "related_keywords": json.dumps(
                    ["money tips", "investing", "budget hacks"]
                ),
            },
            {
                "title": "Campus Life POVs",
                "description": "College POV reels with relatable scenarios",
                "category": "education",
                "trend_score": 82.0,
                "related_keywords": json.dumps(
                    ["college life", "student POV", "campus"]
                ),
            },
            {
                "title": "Startup Launch Announcements",
                "description": "Founders using cinematic reels for product launches",
                "category": "tech",
                "trend_score": 78.0,
                "related_keywords": json.dumps(
                    ["startup", "product launch", "entrepreneur"]
                ),
            },
            {
                "title": "Dance Challenge Remixes",
                "description": "Classic dance challenges with creative twists",
                "category": "entertainment",
                "trend_score": 92.0,
                "related_keywords": json.dumps(
                    ["dance challenge", "remix", "trending dance"]
                ),
            },
            {
                "title": "IPL Season Content",
                "description": "Cricket-themed content surging with IPL season",
                "category": "sports",
                "trend_score": 96.0,
                "related_keywords": json.dumps(
                    ["IPL", "cricket", "match day"]
                ),
            },
            {
                "title": "Street Food Reviews",
                "description": "Quick street food review reels with dramatic reactions",
                "category": "lifestyle",
                "trend_score": 85.0,
                "related_keywords": json.dumps(
                    ["street food", "food review", "taste test"]
                ),
            },
            {
                "title": "Election Meme Formats",
                "description": "Political meme templates being adapted across niches",
                "category": "geopolitics",
                "trend_score": 74.0,
                "related_keywords": json.dumps(
                    ["election", "political memes", "satire"]
                ),
            },
        ]

    def get_seed_audios(self) -> list[dict]:
        """Return seed trending audio data."""
        return [
            {
                "name": "Aesthetic Chill Beat",
                "artist": "Lo-Fi Producer",
                "platform": "instagram",
                "mood": "chill",
                "genre": "lo-fi",
                "best_for": json.dumps(["aesthetic", "study", "lifestyle"]),
                "usage_count": 150000,
                "trend_score": 88.0,
            },
            {
                "name": "Hype Transition Audio",
                "artist": "Various",
                "platform": "instagram",
                "mood": "energetic",
                "genre": "electronic",
                "best_for": json.dumps(["transformation", "reveal", "before-after"]),
                "usage_count": 300000,
                "trend_score": 95.0,
            },
            {
                "name": "Emotional Piano Narration",
                "artist": "Cinematic Sounds",
                "platform": "youtube",
                "mood": "emotional",
                "genre": "cinematic",
                "best_for": json.dumps(["storytelling", "motivation", "journey"]),
                "usage_count": 90000,
                "trend_score": 76.0,
            },
            {
                "name": "Comedy Timing Effect",
                "artist": "Meme Audio",
                "platform": "instagram",
                "mood": "funny",
                "genre": "sound_effect",
                "best_for": json.dumps(["meme", "reaction", "comedy"]),
                "usage_count": 500000,
                "trend_score": 97.0,
            },
            {
                "name": "Dramatic Reveal",
                "artist": "Epic Sounds",
                "platform": "youtube",
                "mood": "dramatic",
                "genre": "cinematic",
                "best_for": json.dumps(["unboxing", "announcement", "launch"]),
                "usage_count": 200000,
                "trend_score": 82.0,
            },
        ]
