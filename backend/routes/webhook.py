from fastapi import APIRouter, Request, HTTPException, Query
from config.settings import settings

router = APIRouter(prefix="/webhook", tags=["webhook"])


@router.get("/whatsapp")
def verify_webhook(
    hub_mode: str = Query(None, alias="hub.mode"),
    hub_verify_token: str = Query(None, alias="hub.verify_token"),
    hub_challenge: str = Query(None, alias="hub.challenge"),
):
    """WhatsApp webhook verification handshake."""
    if hub_mode == "subscribe" and hub_verify_token == settings.whatsapp_webhook_verify_token:
        return int(hub_challenge)
    raise HTTPException(status_code=403, detail="Verification failed")


@router.post("/whatsapp")
async def receive_whatsapp(request: Request):
    """Handle incoming WhatsApp messages and status updates."""
    body = await request.json()

    for entry in body.get("entry", []):
        for change in entry.get("changes", []):
            value = change.get("value", {})

            # Status updates (delivered, read, failed)
            for status in value.get("statuses", []):
                msg_id = status.get("id")
                status_val = status.get("status")
                # TODO: update DeliveryLog in database
                print(f"[WhatsApp] Status update: {msg_id} → {status_val}")

            # Incoming messages
            for message in value.get("messages", []):
                from_number = message.get("from")
                msg_type = message.get("type")
                if msg_type == "text":
                    text = message["text"]["body"].strip().upper()
                    if text == "STOP":
                        # TODO: mark contact as opted out in database
                        print(f"[WhatsApp] Opt-out from {from_number}")

    return {"status": "ok"}
