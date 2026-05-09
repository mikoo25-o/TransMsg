import httpx
from twilio.rest import Client as TwilioClient
from config.settings import settings
import asyncio
import logging

logger = logging.getLogger(__name__)


# ─── WhatsApp Business API ────────────────────────────────────────────────────

async def send_whatsapp_message(
    phone_number_id: str,
    access_token: str,
    to: str,
    message: str,
) -> dict:
    """Send a single WhatsApp message via Cloud API."""
    url = f"https://graph.facebook.com/v19.0/{phone_number_id}/messages"
    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }
    payload = {
        "messaging_product": "whatsapp",
        "recipient_type": "individual",
        "to": to,
        "type": "text",
        "text": {"preview_url": False, "body": message},
    }
    async with httpx.AsyncClient(timeout=10) as client:
        resp = await client.post(url, headers=headers, json=payload)
        resp.raise_for_status()
        return resp.json()


# ─── Telegram ─────────────────────────────────────────────────────────────────

async def send_telegram_message(bot_token: str, chat_id: str, message: str) -> dict:
    """Send a Telegram message via Bot API."""
    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    payload = {"chat_id": chat_id, "text": message, "parse_mode": "HTML"}
    async with httpx.AsyncClient(timeout=10) as client:
        resp = await client.post(url, json=payload)
        resp.raise_for_status()
        return resp.json()


# ─── SMS via Twilio ────────────────────────────────────────────────────────────

def send_sms_message(to: str, message: str, from_number: str = None) -> dict:
    """Send an SMS via Twilio."""
    client = TwilioClient(settings.twilio_account_sid, settings.twilio_auth_token)
    msg = client.messages.create(
        body=message,
        from_=from_number or settings.twilio_from_number,
        to=to,
    )
    return {"sid": msg.sid, "status": msg.status}


# ─── Batch sender with rate limiting ─────────────────────────────────────────

async def send_batch(
    recipients: list[dict],   # [{"to": "+1...", "message": "...", "platform": "whatsapp|telegram|sms"}]
    account: dict,            # account config
    rate_per_minute: int = 1000,
) -> dict:
    """
    Send a batch of messages with rate limiting.
    Returns summary: {delivered, failed, errors}
    """
    delivered = 0
    failed = 0
    errors = []

    delay = 60.0 / rate_per_minute  # seconds between messages

    for r in recipients:
        try:
            if r["platform"] == "whatsapp":
                await send_whatsapp_message(
                    phone_number_id=account["phone_number_id"],
                    access_token=account["access_token"],
                    to=r["to"],
                    message=r["message"],
                )
            elif r["platform"] == "telegram":
                await send_telegram_message(
                    bot_token=account["bot_token"],
                    chat_id=r["to"],
                    message=r["message"],
                )
            elif r["platform"] == "sms":
                send_sms_message(to=r["to"], message=r["message"])

            delivered += 1
        except Exception as e:
            failed += 1
            errors.append({"to": r["to"], "error": str(e)})
            logger.warning(f"Failed to send to {r['to']}: {e}")

        await asyncio.sleep(delay)

    return {"delivered": delivered, "failed": failed, "errors": errors}
