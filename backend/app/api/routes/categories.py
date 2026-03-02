"""Category and subcategory management routes."""

import json
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.models.category import Category, Subcategory

router = APIRouter(prefix="/categories", tags=["Categories"])


class CategoryResponse(BaseModel):
    id: str
    name: str
    slug: str
    description: str | None
    icon: str | None
    color: str | None
    reel_count: int
    subcategories: list[dict]


class SubcategoryResponse(BaseModel):
    id: str
    name: str
    slug: str
    description: str | None
    reel_count: int


# Seed data for categories
SEED_CATEGORIES = [
    {
        "name": "Photography",
        "slug": "photography",
        "icon": "Camera",
        "color": "#8B5CF6",
        "description": "Photography clubs, portfolios, and visual content",
        "subcategories": [
            {"name": "Induction", "slug": "photography-induction"},
            {"name": "Portfolio Showcase", "slug": "photography-portfolio"},
            {"name": "Behind the Lens", "slug": "photography-bts"},
            {"name": "Editing Tutorials", "slug": "photography-tutorials"},
        ],
    },
    {
        "name": "Finance",
        "slug": "finance",
        "icon": "TrendingUp",
        "color": "#10B981",
        "description": "Finance, investing, and money management content",
        "subcategories": [
            {"name": "Orientation", "slug": "finance-orientation"},
            {"name": "Market Updates", "slug": "finance-market"},
            {"name": "Tips & Hacks", "slug": "finance-tips"},
            {"name": "Myths Busted", "slug": "finance-myths"},
        ],
    },
    {
        "name": "Business & Startup",
        "slug": "business",
        "icon": "Briefcase",
        "color": "#F59E0B",
        "description": "Entrepreneurship, startup launches, and business content",
        "subcategories": [
            {"name": "Launch Announcement", "slug": "business-launch"},
            {"name": "Product Demo", "slug": "business-demo"},
            {"name": "Founder Story", "slug": "business-founder"},
            {"name": "Hiring / CTA", "slug": "business-hiring"},
        ],
    },
    {
        "name": "Dance & Performance",
        "slug": "dance",
        "icon": "Music",
        "color": "#EC4899",
        "description": "Dance crews, performances, and choreography",
        "subcategories": [
            {"name": "Choreography", "slug": "dance-choreography"},
            {"name": "Challenge", "slug": "dance-challenge"},
            {"name": "Performance Reel", "slug": "dance-performance"},
            {"name": "Tutorial", "slug": "dance-tutorial"},
        ],
    },
    {
        "name": "Tech & Coding",
        "slug": "tech",
        "icon": "Code",
        "color": "#3B82F6",
        "description": "Tech content, coding tutorials, and dev culture",
        "subcategories": [
            {"name": "Workshop Promo", "slug": "tech-workshop"},
            {"name": "Project Showcase", "slug": "tech-project"},
            {"name": "Tips & Tricks", "slug": "tech-tips"},
            {"name": "Day in Life", "slug": "tech-dayinlife"},
        ],
    },
    {
        "name": "Food & Lifestyle",
        "slug": "food",
        "icon": "UtensilsCrossed",
        "color": "#EF4444",
        "description": "Food reviews, recipes, and lifestyle content",
        "subcategories": [
            {"name": "Recipe", "slug": "food-recipe"},
            {"name": "Review", "slug": "food-review"},
            {"name": "Street Food", "slug": "food-street"},
            {"name": "Cafe Vlog", "slug": "food-cafe"},
        ],
    },
    {
        "name": "Fitness & Sports",
        "slug": "fitness",
        "icon": "Dumbbell",
        "color": "#06B6D4",
        "description": "Fitness journeys, sports highlights, and workout content",
        "subcategories": [
            {"name": "Workout Routine", "slug": "fitness-workout"},
            {"name": "Transformation", "slug": "fitness-transformation"},
            {"name": "Sports Highlight", "slug": "fitness-sports"},
            {"name": "Motivation", "slug": "fitness-motivation"},
        ],
    },
    {
        "name": "Education",
        "slug": "education",
        "icon": "GraduationCap",
        "color": "#8B5CF6",
        "description": "Educational content, study tips, and academic clubs",
        "subcategories": [
            {"name": "Study Tips", "slug": "education-study"},
            {"name": "Explainer", "slug": "education-explainer"},
            {"name": "College Life", "slug": "education-college"},
            {"name": "Event Promo", "slug": "education-event"},
        ],
    },
    {
        "name": "Comedy & Entertainment",
        "slug": "comedy",
        "icon": "Laugh",
        "color": "#F97316",
        "description": "Comedy skits, memes, and entertainment content",
        "subcategories": [
            {"name": "Skit", "slug": "comedy-skit"},
            {"name": "Meme Adaptation", "slug": "comedy-meme"},
            {"name": "Reaction", "slug": "comedy-reaction"},
            {"name": "Roast / Satire", "slug": "comedy-satire"},
        ],
    },
    {
        "name": "Fashion & Beauty",
        "slug": "fashion",
        "icon": "Shirt",
        "color": "#D946EF",
        "description": "Fashion, styling, and beauty content",
        "subcategories": [
            {"name": "GRWM", "slug": "fashion-grwm"},
            {"name": "Outfit of the Day", "slug": "fashion-ootd"},
            {"name": "Haul", "slug": "fashion-haul"},
            {"name": "Transformation", "slug": "fashion-transformation"},
        ],
    },
]


@router.get("/", response_model=list[CategoryResponse])
async def list_categories(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Category).order_by(Category.sort_order, Category.name)
    )
    categories = result.scalars().all()

    if not categories:
        # Auto-seed on first request
        categories = await _seed_categories(db)

    response = []
    for cat in categories:
        subcats = [
            {
                "id": sc.id,
                "name": sc.name,
                "slug": sc.slug,
                "description": sc.description,
                "reel_count": sc.reel_count,
            }
            for sc in (cat.subcategories or [])
        ]
        response.append(
            CategoryResponse(
                id=cat.id,
                name=cat.name,
                slug=cat.slug,
                description=cat.description,
                icon=cat.icon,
                color=cat.color,
                reel_count=cat.reel_count,
                subcategories=subcats,
            )
        )

    return response


@router.get("/{slug}", response_model=CategoryResponse)
async def get_category(slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Category).where(Category.slug == slug))
    cat = result.scalar_one_or_none()

    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")

    subcats = [
        {
            "id": sc.id,
            "name": sc.name,
            "slug": sc.slug,
            "description": sc.description,
            "reel_count": sc.reel_count,
        }
        for sc in (cat.subcategories or [])
    ]

    return CategoryResponse(
        id=cat.id,
        name=cat.name,
        slug=cat.slug,
        description=cat.description,
        icon=cat.icon,
        color=cat.color,
        reel_count=cat.reel_count,
        subcategories=subcats,
    )


async def _seed_categories(db: AsyncSession) -> list[Category]:
    """Seed the database with default categories."""
    categories = []
    for i, seed in enumerate(SEED_CATEGORIES):
        cat = Category(
            name=seed["name"],
            slug=seed["slug"],
            icon=seed.get("icon"),
            color=seed.get("color"),
            description=seed.get("description"),
            sort_order=i,
        )
        db.add(cat)
        await db.flush()

        for j, sub_seed in enumerate(seed.get("subcategories", [])):
            sub = Subcategory(
                category_id=cat.id,
                name=sub_seed["name"],
                slug=sub_seed["slug"],
                description=sub_seed.get("description"),
                sort_order=j,
            )
            db.add(sub)

        categories.append(cat)

    await db.flush()
    # Re-query to get subcategories loaded
    result = await db.execute(
        select(Category).order_by(Category.sort_order, Category.name)
    )
    return list(result.scalars().all())
