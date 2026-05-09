from celery import Celery
from config.settings import settings
import asyncio

celery_app = Celery(
    "transmsg",
    broker=settings.redis_url,
    backend=settings.redis_url,
)

celery_app.conf.update(
    task_serializer="json",
    result_serializer="json",
    accept_content=["json"],
    timezone="America/New_York",
    enable_utc=True,
)


@celery_app.task(bind=True, max_retries=3)
def dispatch_campaign(self, campaign_id: int):
    """Background task: translate and send campaign messages."""
    from config.database import SessionLocal
    from models.models import Campaign, CampaignAccount, DeliveryLog
    from services.messaging_service import send_batch
    from services.translation_service import translate_campaign_message

    db = SessionLocal()
    try:
        campaign = db.query(Campaign).filter(Campaign.id == campaign_id).first()
        if not campaign:
            return {"error": "Campaign not found"}

        campaign.status = "active"
        db.commit()

        langs = [l.strip() for l in (campaign.languages or "en").split(",")]

        # Translate messages
        loop = asyncio.new_event_loop()
        translations = loop.run_until_complete(
            translate_campaign_message(campaign.message_body, langs)
        )

        # Save translations
        from models.models import Translation
        for lang, text in translations.items():
            t = Translation(campaign_id=campaign_id, language_code=lang, translated_text=text)
            db.add(t)
        db.commit()

        # TODO: Load real recipients from contacts table and dispatch
        # For now, log a placeholder batch
        log = DeliveryLog(
            campaign_id=campaign_id,
            batch_number=1,
            message_count=campaign.recipient_count,
            status="pending",
        )
        db.add(log)
        db.commit()

        return {"status": "dispatched", "campaign_id": campaign_id}

    except Exception as exc:
        db.rollback()
        raise self.retry(exc=exc, countdown=60)
    finally:
        db.close()
