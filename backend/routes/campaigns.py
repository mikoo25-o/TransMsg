from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

from config.database import get_db
from models.models import Campaign, CampaignStatus

router = APIRouter(prefix="/campaigns", tags=["campaigns"])


class CampaignCreate(BaseModel):
    name: str
    message_body: str
    template_id: Optional[str] = None
    languages: str = "en"
    recipient_count: int = 0
    rate_per_minute: int = 1000
    scheduled_at: Optional[datetime] = None
    optin_only: bool = True
    account_ids: List[int] = []


class CampaignOut(BaseModel):
    id: int
    name: str
    status: str
    languages: str
    recipient_count: int
    sent_count: int
    scheduled_at: Optional[datetime]
    created_at: datetime

    class Config:
        from_attributes = True


@router.get("/", response_model=List[CampaignOut])
def list_campaigns(db: Session = Depends(get_db)):
    return db.query(Campaign).order_by(Campaign.created_at.desc()).all()


@router.get("/{campaign_id}", response_model=CampaignOut)
def get_campaign(campaign_id: int, db: Session = Depends(get_db)):
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return c


@router.post("/", response_model=CampaignOut, status_code=201)
def create_campaign(payload: CampaignCreate, db: Session = Depends(get_db)):
    campaign = Campaign(
        name=payload.name,
        message_body=payload.message_body,
        template_id=payload.template_id,
        languages=payload.languages,
        recipient_count=payload.recipient_count,
        rate_per_minute=payload.rate_per_minute,
        scheduled_at=payload.scheduled_at,
        optin_only=payload.optin_only,
        status=CampaignStatus.draft,
    )
    db.add(campaign)
    db.commit()
    db.refresh(campaign)
    return campaign


@router.patch("/{campaign_id}/status")
def update_status(campaign_id: int, status: str, db: Session = Depends(get_db)):
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")
    try:
        c.status = CampaignStatus(status)
    except ValueError:
        raise HTTPException(status_code=400, detail=f"Invalid status: {status}")
    db.commit()
    return {"id": campaign_id, "status": status}


@router.post("/{campaign_id}/schedule")
def schedule_campaign(campaign_id: int, db: Session = Depends(get_db)):
    """Enqueue campaign for sending via Celery."""
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")

    from services.tasks import dispatch_campaign
    task = dispatch_campaign.delay(campaign_id)
    c.status = CampaignStatus.scheduled
    db.commit()
    return {"task_id": task.id, "campaign_id": campaign_id, "status": "scheduled"}


@router.delete("/{campaign_id}", status_code=204)
def delete_campaign(campaign_id: int, db: Session = Depends(get_db)):
    c = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Campaign not found")
    db.delete(c)
    db.commit()
