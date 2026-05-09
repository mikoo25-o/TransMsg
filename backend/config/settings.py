from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # App
    app_name: str = "TransMsg API"
    secret_key: str = "change-me-in-production"
    allowed_origins: List[str] = ["http://localhost:5173"]

    # Database
    database_url: str = "postgresql://user:password@localhost:5432/transmsg"

    # Redis / Celery
    redis_url: str = "redis://localhost:6379"

    # Translation
    google_translate_api_key: str = ""
    microsoft_translator_key: str = ""
    microsoft_translator_region: str = "eastus"

    # WhatsApp Business API
    whatsapp_phone_number_id: str = ""
    whatsapp_access_token: str = ""
    whatsapp_webhook_verify_token: str = ""

    # Telegram
    telegram_bot_token: str = ""

    # Twilio SMS
    twilio_account_sid: str = ""
    twilio_auth_token: str = ""
    twilio_from_number: str = ""

    class Config:
        env_file = "../.env"


settings = Settings()
