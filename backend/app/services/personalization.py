"""
Personalization service using reinforcement-based learning.

Tracks user behavior and adjusts recommendations over time
based on what users view, save, and generate.
"""

import json
import logging
from collections import Counter
from typing import Optional

logger = logging.getLogger(__name__)


class PersonalizationService:
    """Learns user preferences from behavior signals."""

    # Weights for different actions
    ACTION_WEIGHTS = {
        "view_reel": 1.0,
        "save_reel": 3.0,
        "generate_script": 5.0,
        "select_audio": 2.0,
        "copy_hashtags": 1.5,
        "share_idea": 4.0,
    }

    def compute_preferences(self, activities: list[dict]) -> dict:
        """
        Compute user preferences from activity history.

        Returns a dict of preference keys with values and confidence scores.
        """
        if not activities:
            return {}

        # Track weighted counts for different dimensions
        format_counts = Counter()
        tone_counts = Counter()
        category_counts = Counter()
        audio_mood_counts = Counter()

        for activity in activities:
            weight = self.ACTION_WEIGHTS.get(activity.get("action", ""), 1.0)
            metadata = activity.get("metadata_json", "{}")
            if isinstance(metadata, str):
                try:
                    metadata = json.loads(metadata)
                except (json.JSONDecodeError, TypeError):
                    metadata = {}

            if metadata.get("format_type"):
                format_counts[metadata["format_type"]] += weight
            if metadata.get("tone"):
                tone_counts[metadata["tone"]] += weight
            if metadata.get("category"):
                category_counts[metadata["category"]] += weight
            if metadata.get("audio_mood"):
                audio_mood_counts[metadata["audio_mood"]] += weight

        preferences = {}

        if format_counts:
            top_format = format_counts.most_common(1)[0]
            total = sum(format_counts.values())
            preferences["preferred_format"] = {
                "value": top_format[0],
                "confidence": round(top_format[1] / total, 3),
            }

        if tone_counts:
            top_tone = tone_counts.most_common(1)[0]
            total = sum(tone_counts.values())
            preferences["preferred_tone"] = {
                "value": top_tone[0],
                "confidence": round(top_tone[1] / total, 3),
            }

        if category_counts:
            top_cat = category_counts.most_common(1)[0]
            total = sum(category_counts.values())
            preferences["preferred_category"] = {
                "value": top_cat[0],
                "confidence": round(top_cat[1] / total, 3),
            }

        if audio_mood_counts:
            top_mood = audio_mood_counts.most_common(1)[0]
            total = sum(audio_mood_counts.values())
            preferences["preferred_audio_mood"] = {
                "value": top_mood[0],
                "confidence": round(top_mood[1] / total, 3),
            }

        return preferences

    def adjust_search_weights(
        self, base_results: list[dict], preferences: dict
    ) -> list[dict]:
        """
        Re-rank search results based on user preferences.

        Applies a preference boost to results that match learned preferences.
        """
        if not preferences:
            return base_results

        boosted = []
        for result in base_results:
            boost = 0.0

            # Boost matching formats
            pref_format = preferences.get("preferred_format", {})
            if (
                pref_format
                and result.get("format_type") == pref_format.get("value")
            ):
                boost += 0.1 * pref_format.get("confidence", 0.5)

            # Boost matching tone
            pref_tone = preferences.get("preferred_tone", {})
            if pref_tone and result.get("tone") == pref_tone.get("value"):
                boost += 0.05 * pref_tone.get("confidence", 0.5)

            # Boost matching category
            pref_cat = preferences.get("preferred_category", {})
            if pref_cat and result.get("category_id") == pref_cat.get("value"):
                boost += 0.08 * pref_cat.get("confidence", 0.5)

            score = result.get("similarity_score", 0.0) + boost
            boosted.append({**result, "personalized_score": round(score, 4)})

        boosted.sort(key=lambda x: x["personalized_score"], reverse=True)
        return boosted
