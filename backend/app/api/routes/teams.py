"""Team collaboration routes."""

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.team import Team, TeamMember, SavedIdea, IdeaComment

router = APIRouter(prefix="/teams", tags=["Team Collaboration"])


class CreateTeamRequest(BaseModel):
    name: str
    description: str | None = None


class AddMemberRequest(BaseModel):
    user_id: str
    role: str = "member"


class SaveIdeaRequest(BaseModel):
    title: str
    description: str | None = None
    reel_id: str | None = None
    script_id: str | None = None


class AddCommentRequest(BaseModel):
    content: str


class TeamResponse(BaseModel):
    id: str
    name: str
    description: str | None
    owner_id: str
    members: list[dict]


class IdeaResponse(BaseModel):
    id: str
    title: str
    description: str | None
    status: str
    created_by: str
    comments: list[dict]


@router.post("/", response_model=TeamResponse, status_code=201)
async def create_team(
    req: CreateTeamRequest,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    team = Team(
        name=req.name,
        description=req.description,
        owner_id=current_user["sub"],
    )
    db.add(team)
    await db.flush()

    # Add owner as member
    member = TeamMember(
        team_id=team.id,
        user_id=current_user["sub"],
        role="owner",
    )
    db.add(member)
    await db.flush()

    return TeamResponse(
        id=team.id,
        name=team.name,
        description=team.description,
        owner_id=team.owner_id,
        members=[{"user_id": current_user["sub"], "role": "owner"}],
    )


@router.get("/", response_model=list[TeamResponse])
async def list_my_teams(
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    result = await db.execute(
        select(Team)
        .join(TeamMember, Team.id == TeamMember.team_id)
        .where(TeamMember.user_id == current_user["sub"])
    )
    teams = result.scalars().all()

    return [
        TeamResponse(
            id=t.id,
            name=t.name,
            description=t.description,
            owner_id=t.owner_id,
            members=[
                {"user_id": m.user_id, "role": m.role} for m in (t.members or [])
            ],
        )
        for t in teams
    ]


@router.post("/{team_id}/members")
async def add_member(
    team_id: str,
    req: AddMemberRequest,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    # Verify team ownership
    result = await db.execute(select(Team).where(Team.id == team_id))
    team = result.scalar_one_or_none()
    if not team or team.owner_id != current_user["sub"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    member = TeamMember(team_id=team_id, user_id=req.user_id, role=req.role)
    db.add(member)
    return {"message": "Member added"}


@router.post("/{team_id}/ideas", response_model=IdeaResponse, status_code=201)
async def save_idea(
    team_id: str,
    req: SaveIdeaRequest,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    idea = SavedIdea(
        team_id=team_id,
        created_by=current_user["sub"],
        title=req.title,
        description=req.description,
        reel_id=req.reel_id,
        script_id=req.script_id,
    )
    db.add(idea)
    await db.flush()

    return IdeaResponse(
        id=idea.id,
        title=idea.title,
        description=idea.description,
        status=idea.status,
        created_by=idea.created_by,
        comments=[],
    )


@router.get("/{team_id}/ideas", response_model=list[IdeaResponse])
async def list_ideas(
    team_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    result = await db.execute(
        select(SavedIdea)
        .where(SavedIdea.team_id == team_id)
        .order_by(SavedIdea.updated_at.desc())
    )
    ideas = result.scalars().all()

    return [
        IdeaResponse(
            id=idea.id,
            title=idea.title,
            description=idea.description,
            status=idea.status,
            created_by=idea.created_by,
            comments=[
                {"id": c.id, "user_id": c.user_id, "content": c.content}
                for c in (idea.comments or [])
            ],
        )
        for idea in ideas
    ]


@router.post("/{team_id}/ideas/{idea_id}/comments")
async def add_comment(
    team_id: str,
    idea_id: str,
    req: AddCommentRequest,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    comment = IdeaComment(
        idea_id=idea_id,
        user_id=current_user["sub"],
        content=req.content,
    )
    db.add(comment)
    return {"message": "Comment added"}


@router.patch("/{team_id}/ideas/{idea_id}/status")
async def update_idea_status(
    team_id: str,
    idea_id: str,
    status: str,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    result = await db.execute(select(SavedIdea).where(SavedIdea.id == idea_id))
    idea = result.scalar_one_or_none()
    if not idea:
        raise HTTPException(status_code=404, detail="Idea not found")

    idea.status = status
    return {"message": f"Status updated to {status}"}
