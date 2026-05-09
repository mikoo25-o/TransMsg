from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from config.database import get_db
from models.models import DeliveryLog, Campaign, CampaignStatus

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/overview")
def overview(db: Session = Depends(get_db)):
    total_sent = db.query(func.sum(DeliveryLog.message_count)).scalar() or 0
    total_delivered = db.query(func.sum(DeliveryLog.delivered_count)).scalar() or 0
    total_failed = db.query(func.sum(DeliveryLog.failed_count)).scalar() or 0
    delivery_rate = round((total_delivered / total_sent * 100), 2) if total_sent else 0

    active_campaigns = db.query(Campaign).filter(Campaign.status == CampaignStatus.active).count()

    return {
        "total_sent": total_sent,
        "total_delivered": total_delivered,
        "total_failed": total_failed,
        "delivery_rate": delivery_rate,
        "active_campaigns": active_campaigns,
    }


@router.get("/delivery-logs")
def delivery_logs(limit: int = 20, db: Session = Depends(get_db)):
    logs = (
        db.query(DeliveryLog)
        .order_by(DeliveryLog.sent_at.desc())
        .limit(limit)
        .all()
    )
    return logs


@router.get("/campaigns-summary")
def campaigns_summary(db: Session = Depends(get_db)):
    campaigns = db.query(Campaign).order_by(Campaign.created_at.desc()).limit(10).all()
    result = []
    for c in campaigns:
        progress = round((c.sent_count / c.recipient_count * 100), 1) if c.recipient_count else 0
        result.append({
            "id": c.id,
            "name": c.name,
            "status": c.status,
            "sent": c.sent_count,
            "total": c.recipient_count,
            "progress": progress,
            "languages": c.languages,
        })
    return result
