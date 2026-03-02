"""Script generation, hooks, hashtags, and thumbnail routes."""

import json
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.script import GeneratedScript
from app.services.script_generator import ScriptGenerator

router = APIRouter(prefix="/scripts", tags=["Script Generation"])

generator = ScriptGenerator()


class GenerateScriptRequest(BaseModel):
    intent: str
    style: str = "pov"  # pov, dialogue, storytelling, meme, cinematic, listicle, tutorial
    tone: str = "engaging"
    category_id: str | None = None
    subcategory_id: str | None = None
    reference_reel_ids: list[str] | None = None
    reference_reels: list[dict] | None = None  # Pre-fetched reel data


class ScriptResponse(BaseModel):
    id: str | None = None
    script: str
    hook_line: str
    hashtags: list[str]
    audio_suggestion: dict
    thumbnail_idea: str
    meme_clips: list[str]
    style: str
    generation_time_ms: float


class HookVariationsRequest(BaseModel):
    intent: str
    count: int = 5


class HashtagRequest(BaseModel):
    intent: str
    category: str = ""


class ThumbnailRequest(BaseModel):
    intent: str
    style: str = "mrbeast"


@router.post("/generate", response_model=ScriptResponse)
async def generate_script(
    req: GenerateScriptRequest,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    """Generate a reel script based on intent and reference reels."""
    result = await generator.generate_script(
        intent=req.intent,
        style=req.style,
        reference_reels=req.reference_reels,
        tone=req.tone,
    )

    # Save to database
    script_record = GeneratedScript(
        user_id=current_user["sub"],
        intent=req.intent,
        category_id=req.category_id,
        subcategory_id=req.subcategory_id,
        reference_reel_ids=json.dumps(req.reference_reel_ids or []),
        script_text=result.get("script", ""),
        script_style=req.style,
        hook_line=result.get("hook_line", ""),
        suggested_hashtags=json.dumps(result.get("hashtags", [])),
        suggested_audio=json.dumps(result.get("audio_suggestion", {})),
        thumbnail_idea=result.get("thumbnail_idea", ""),
        meme_clip_suggestions=json.dumps(result.get("meme_clips", [])),
        llm_model="llama-3.1-70b-versatile",
        generation_time_ms=result.get("generation_time_ms", 0),
    )
    db.add(script_record)
    await db.flush()

    return ScriptResponse(
        id=script_record.id,
        script=result.get("script", ""),
        hook_line=result.get("hook_line", ""),
        hashtags=result.get("hashtags", []),
        audio_suggestion=result.get("audio_suggestion", {}),
        thumbnail_idea=result.get("thumbnail_idea", ""),
        meme_clips=result.get("meme_clips", []),
        style=req.style,
        generation_time_ms=result.get("generation_time_ms", 0),
    )


@router.post("/hooks")
async def generate_hooks(
    req: HookVariationsRequest,
    current_user: dict = Depends(get_current_user),
):
    """Generate multiple hook variations for A/B testing."""
    hooks = await generator.generate_hook_variations(req.intent, req.count)
    return {"intent": req.intent, "hooks": hooks}


@router.post("/hashtags")
async def generate_hashtags(
    req: HashtagRequest,
    current_user: dict = Depends(get_current_user),
):
    """Generate optimized hashtag set."""
    hashtags = await generator.suggest_hashtags(req.intent, req.category)
    return {"intent": req.intent, "hashtags": hashtags}


@router.post("/thumbnails")
async def generate_thumbnails(
    req: ThumbnailRequest,
    current_user: dict = Depends(get_current_user),
):
    """Generate thumbnail concepts."""
    thumbnails = await generator.generate_thumbnail_ideas(req.intent, req.style)
    return {"intent": req.intent, "thumbnails": thumbnails}


@router.get("/history")
async def script_history(
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    """Get user's script generation history."""
    from sqlalchemy import select

    result = await db.execute(
        select(GeneratedScript)
        .where(GeneratedScript.user_id == current_user["sub"])
        .order_by(GeneratedScript.created_at.desc())
        .limit(50)
    )
    scripts = result.scalars().all()

    return [
        {
            "id": s.id,
            "intent": s.intent,
            "script_style": s.script_style,
            "hook_line": s.hook_line,
            "created_at": s.created_at.isoformat(),
        }
        for s in scripts
    ]
