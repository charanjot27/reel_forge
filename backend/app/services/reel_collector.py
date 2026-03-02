"""
Reel data collection service.

Collects reels from multiple platforms using APIs and scraping services,
normalizes the data, and stores it in the database.
"""

import json
import logging
from datetime import datetime, timezone
from typing import Optional

import httpx

from app.core.config import get_settings

logger = logging.getLogger(__name__)
settings = get_settings()


class ReelCollector:
    """Collects reel data from various platforms."""

    def __init__(self):
        self.http_client = httpx.AsyncClient(timeout=30.0)

    async def collect_youtube_shorts(
        self, query: str, max_results: int = 50
    ) -> list[dict]:
        """Collect YouTube Shorts using YouTube Data API v3."""
        if not settings.youtube_api_key:
            logger.warning("YouTube API key not configured")
            return []

        url = "https://www.googleapis.com/youtube/v3/search"
        params = {
            "part": "snippet",
            "q": query,
            "type": "video",
            "videoDuration": "short",
            "maxResults": min(max_results, 50),
            "key": settings.youtube_api_key,
            "order": "viewCount",
        }

        try:
            response = await self.http_client.get(url, params=params)
            response.raise_for_status()
            data = response.json()

            reels = []
            for item in data.get("items", []):
                snippet = item["snippet"]
                reel = {
                    "platform": "youtube",
                    "platform_id": item["id"]["videoId"],
                    "url": f"https://youtube.com/shorts/{item['id']['videoId']}",
                    "thumbnail_url": snippet["thumbnails"].get("high", {}).get("url"),
                    "caption": snippet.get("title", ""),
                    "creator_handle": snippet.get("channelTitle", ""),
                    "posted_at": snippet.get("publishedAt"),
                    "tags": json.dumps(snippet.get("tags", [])),
                }
                reels.append(reel)

            return reels
        except Exception as e:
            logger.error(f"YouTube collection failed: {e}")
            return []

    async def collect_via_apify(
        self, platform: str, query: str, max_results: int = 50
    ) -> list[dict]:
        """Collect reels using Apify actors for Instagram/TikTok."""
        if not settings.apify_api_token:
            logger.warning("Apify API token not configured")
            return []

        actor_map = {
            "instagram": "apify/instagram-reel-scraper",
            "tiktok": "clockworks/tiktok-scraper",
        }

        actor_id = actor_map.get(platform)
        if not actor_id:
            logger.error(f"No Apify actor for platform: {platform}")
            return []

        url = f"https://api.apify.com/v2/acts/{actor_id}/runs"
        headers = {"Authorization": f"Bearer {settings.apify_api_token}"}

        input_config = {
            "instagram": {"search": query, "resultsLimit": max_results},
            "tiktok": {"searchQueries": [query], "resultsPerPage": max_results},
        }

        try:
            response = await self.http_client.post(
                url,
                headers=headers,
                json={"input": input_config[platform]},
            )
            response.raise_for_status()
            run_data = response.json()
            dataset_id = run_data["data"]["defaultDatasetId"]

            # Fetch results
            dataset_url = (
                f"https://api.apify.com/v2/datasets/{dataset_id}/items"
            )
            results = await self.http_client.get(
                dataset_url, headers=headers
            )
            results.raise_for_status()

            return self._normalize_apify_results(platform, results.json())
        except Exception as e:
            logger.error(f"Apify collection failed for {platform}: {e}")
            return []

    def _normalize_apify_results(
        self, platform: str, raw_items: list[dict]
    ) -> list[dict]:
        """Normalize Apify scraper results into our reel format."""
        reels = []
        for item in raw_items:
            if platform == "instagram":
                reel = {
                    "platform": "instagram",
                    "platform_id": item.get("id"),
                    "url": item.get("url"),
                    "thumbnail_url": item.get("displayUrl"),
                    "caption": item.get("caption", ""),
                    "hashtags": json.dumps(item.get("hashtags", [])),
                    "likes": item.get("likesCount", 0),
                    "comments": item.get("commentsCount", 0),
                    "views": item.get("videoViewCount", 0),
                    "creator_handle": item.get("ownerUsername", ""),
                    "audio_name": item.get("musicInfo", {}).get("title"),
                    "posted_at": item.get("timestamp"),
                }
            elif platform == "tiktok":
                reel = {
                    "platform": "tiktok",
                    "platform_id": item.get("id"),
                    "url": item.get("webVideoUrl"),
                    "thumbnail_url": item.get("covers", [None])[0],
                    "caption": item.get("text", ""),
                    "hashtags": json.dumps(
                        [h.get("name") for h in item.get("hashtags", [])]
                    ),
                    "likes": item.get("diggCount", 0),
                    "comments": item.get("commentCount", 0),
                    "shares": item.get("shareCount", 0),
                    "views": item.get("playCount", 0),
                    "creator_handle": item.get("authorMeta", {}).get(
                        "name", ""
                    ),
                    "audio_name": item.get("musicMeta", {}).get("musicName"),
                    "audio_artist": item.get("musicMeta", {}).get(
                        "musicAuthor"
                    ),
                    "duration_seconds": item.get("videoMeta", {}).get(
                        "duration"
                    ),
                }
            else:
                continue
            reels.append(reel)
        return reels

    def compute_engagement_score(self, reel: dict) -> float:
        """Compute a normalized engagement score for ranking."""
        likes = reel.get("likes", 0) or 0
        comments = reel.get("comments", 0) or 0
        shares = reel.get("shares", 0) or 0
        views = reel.get("views", 0) or 0

        if views == 0:
            return 0.0

        engagement_rate = (likes + comments * 2 + shares * 3) / views
        return round(min(engagement_rate * 100, 100.0), 4)

    async def close(self):
        await self.http_client.aclose()
