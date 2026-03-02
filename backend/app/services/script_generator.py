"""
AI-powered script generation service.

Uses LLaMA (via Groq) for fast script generation and OpenAI for
thumbnail ideas and supplementary content.
"""

import json
import logging
import time
from typing import Optional

import httpx

from app.core.config import get_settings

logger = logging.getLogger(__name__)
settings = get_settings()


SCRIPT_STYLES = {
    "pov": "First-person POV style. Start with 'POV:' and create an immersive scenario.",
    "dialogue": "Two-person dialogue/conversation format. Use natural, punchy exchanges.",
    "storytelling": "Narrative storytelling with a clear beginning, middle, and twist/end.",
    "meme": "Meme reaction style. Reference a popular format and adapt it to the topic.",
    "cinematic": "Cinematic voiceover style. Dramatic, visual, and emotionally compelling.",
    "listicle": "Quick list/tips format. '3 things you didn't know about...' style.",
    "tutorial": "Step-by-step tutorial. Clear, concise instructions with a strong hook.",
}


class ScriptGenerator:
    """Generates scripts, hooks, and content using LLMs."""

    def __init__(self):
        self.http_client = httpx.AsyncClient(timeout=60.0)

    async def generate_script(
        self,
        intent: str,
        style: str = "pov",
        reference_reels: Optional[list[dict]] = None,
        tone: str = "engaging",
    ) -> dict:
        """
        Generate a reel script based on intent and reference reels.

        Returns dict with: script, hook, hashtags, audio_suggestion, thumbnail_idea
        """
        start_time = time.time()

        style_instruction = SCRIPT_STYLES.get(style, SCRIPT_STYLES["pov"])

        # Build reference context from matched reels
        reference_context = ""
        if reference_reels:
            ref_parts = []
            for i, reel in enumerate(reference_reels[:5], 1):
                ref_parts.append(
                    f"Reference {i}: {reel.get('caption', 'N/A')} "
                    f"(Format: {reel.get('format_type', 'unknown')}, "
                    f"Engagement: {reel.get('engagement_score', 0)})"
                )
            reference_context = "\n".join(ref_parts)

        prompt = f"""You are HookLab's AI script writer for short-form video content (Instagram Reels, YouTube Shorts, etc.).

CREATOR'S INTENT: {intent}

STYLE: {style_instruction}
TONE: {tone}

{"REFERENCE VIRAL REELS (adapt their structure):" + chr(10) + reference_context if reference_context else ""}

Generate the following in JSON format:
{{
    "script": "The full script (15-60 seconds of content). Include visual cues in [brackets].",
    "hook_line": "The first 3-second hook that stops the scroll. Must be attention-grabbing.",
    "hashtags": ["list", "of", "10-15", "relevant", "hashtags"],
    "audio_suggestion": {{
        "mood": "energetic/chill/emotional/funny/dramatic",
        "description": "Description of ideal audio type",
        "search_terms": ["terms", "to", "search"]
    }},
    "thumbnail_idea": "Description of an eye-catching thumbnail (high contrast, clear story, emotional hook)",
    "meme_clips": ["Suggested meme clip or format that could enhance this reel"]
}}

IMPORTANT:
- The hook must work in the first 3 seconds
- Script should be conversational, not robotic
- Hashtags should mix trending + niche-specific
- Keep the script under 60 seconds when spoken
"""

        result = await self._call_groq(prompt)

        generation_time = round((time.time() - start_time) * 1000, 2)

        try:
            parsed = json.loads(result)
            parsed["generation_time_ms"] = generation_time
            parsed["style"] = style
            return parsed
        except json.JSONDecodeError:
            # If LLM didn't return valid JSON, wrap it
            return {
                "script": result,
                "hook_line": "",
                "hashtags": [],
                "audio_suggestion": {},
                "thumbnail_idea": "",
                "meme_clips": [],
                "generation_time_ms": generation_time,
                "style": style,
            }

    async def generate_hook_variations(self, intent: str, count: int = 5) -> list[str]:
        """Generate multiple hook variations for A/B testing."""
        prompt = f"""Generate {count} different scroll-stopping hook lines for a short-form video about:
"{intent}"

Each hook should:
- Work in the first 3 seconds
- Create curiosity or shock
- Be under 15 words

Return as a JSON array of strings."""

        result = await self._call_groq(prompt)
        try:
            return json.loads(result)
        except json.JSONDecodeError:
            return [line.strip("- ") for line in result.strip().split("\n") if line.strip()]

    async def generate_thumbnail_ideas(self, intent: str, style: str = "mrbeast") -> list[dict]:
        """Generate thumbnail concepts inspired by top creators."""
        prompt = f"""Generate 3 thumbnail concepts for a short-form video about:
"{intent}"

Style inspiration: {style} (high contrast, clear story, emotional hook)

Return as JSON array:
[{{
    "description": "Visual description of the thumbnail",
    "text_overlay": "Bold text to put on the thumbnail",
    "emotion": "The facial expression or emotional cue",
    "color_scheme": "Dominant colors to use"
}}]"""

        result = await self._call_groq(prompt)
        try:
            return json.loads(result)
        except json.JSONDecodeError:
            return [{"description": result, "text_overlay": "", "emotion": "", "color_scheme": ""}]

    async def suggest_hashtags(self, intent: str, category: str = "") -> list[str]:
        """Generate optimized hashtag set."""
        prompt = f"""Generate 20 Instagram/YouTube hashtags for this content:
Intent: "{intent}"
{"Category: " + category if category else ""}

Mix of:
- 5 high-volume trending hashtags
- 10 niche-specific hashtags
- 5 long-tail discovery hashtags

Return as JSON array of strings (without # symbol)."""

        result = await self._call_groq(prompt)
        try:
            return json.loads(result)
        except json.JSONDecodeError:
            return [tag.strip("#").strip() for tag in result.split() if tag.strip()]

    async def _call_groq(self, prompt: str) -> str:
        """Call Groq API with LLaMA model."""
        if not settings.groq_api_key:
            return self._fallback_response(prompt)

        url = "https://api.groq.com/openai/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {settings.groq_api_key}",
            "Content-Type": "application/json",
        }
        payload = {
            "model": "llama-3.1-70b-versatile",
            "messages": [
                {
                    "role": "system",
                    "content": "You are HookLab AI, an expert at creating viral short-form video content. Always respond with valid JSON when asked.",
                },
                {"role": "user", "content": prompt},
            ],
            "temperature": 0.8,
            "max_tokens": 2000,
        }

        try:
            response = await self.http_client.post(url, headers=headers, json=payload)
            response.raise_for_status()
            data = response.json()
            return data["choices"][0]["message"]["content"]
        except Exception as e:
            logger.error(f"Groq API call failed: {e}")
            return self._fallback_response(prompt)

    def _fallback_response(self, prompt: str) -> str:
        """Provide a structured fallback when API is unavailable."""
        return json.dumps({
            "script": "[API key required] Configure GROQ_API_KEY to generate scripts. Your intent has been saved.",
            "hook_line": "Configure LLM API for hook generation",
            "hashtags": ["hooklab", "reels", "content", "viral", "trending"],
            "audio_suggestion": {
                "mood": "energetic",
                "description": "Upbeat trending audio",
                "search_terms": ["trending", "viral", "2024"],
            },
            "thumbnail_idea": "High-contrast image with bold text overlay",
            "meme_clips": [],
        })

    async def close(self):
        await self.http_client.aclose()
