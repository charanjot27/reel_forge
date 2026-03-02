"""
HookLab API - Context-to-Inspiration Trend Engine

Main FastAPI application entry point.
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.database import init_db
from app.api.routes import auth, categories, reels, scripts, trends, teams

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: initialize database tables
    await init_db()
    yield
    # Shutdown: cleanup


app = FastAPI(
    title="HookLab API",
    description=(
        "HookLab is a context-to-inspiration trend engine for content creators. "
        "It combines trend discovery, niche filtering, semantic matching, "
        "AI script generation, audio suggestions, hashtag optimization, "
        "and team collaboration in one platform."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

# CORS
origins = [o.strip() for o in settings.cors_origins.split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(auth.router, prefix="/api/v1")
app.include_router(categories.router, prefix="/api/v1")
app.include_router(reels.router, prefix="/api/v1")
app.include_router(scripts.router, prefix="/api/v1")
app.include_router(trends.router, prefix="/api/v1")
app.include_router(teams.router, prefix="/api/v1")


@app.get("/")
async def root():
    return {
        "app": "HookLab",
        "tagline": "Context to Curated Viral References to Ready-to-shoot Content",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
