from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, Float, ForeignKey, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from config.database import Base
import enum


class CampaignStatus(str, enum.Enum):
    draft = "draft"
    scheduled = "scheduled"
    active = "active"
    paused = "paused"
    completed = "completed"


class Platform(str, enum.Enum):
    whatsapp = "whatsapp"
    telegram = "telegram"
    sms = "sms"


class Account(Base):
    __tablename__ = "accounts"

    id = Column(Integer, primary_key=True, index=True)
    identifier = Column(String, unique=True, nullable=False)  # phone or username
    platform = Column(Enum(Platform), nullable=False)
    display_name = Column(String)
    access_token = Column(Text)
    phone_number_id = Column(String)           # WhatsApp only
    bot_token = Column(String)                 # Telegram only
    is_active = Column(Boolean, default=True)
    daily_limit = Column(Integer, default=1000)
    sent_today = Column(Integer, default=0)
    quality_score = Column(String, default="High")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    campaigns = relationship("CampaignAccount", back_populates="account")
    delivery_logs = relationship("DeliveryLog", back_populates="account")


class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    status = Column(Enum(CampaignStatus), default=CampaignStatus.draft)
    message_body = Column(Text, nullable=False)
    template_id = Column(String)
    languages = Column(String)   # comma-separated e.g. "en,es,zh"
    recipient_count = Column(Integer, default=0)
    sent_count = Column(Integer, default=0)
    rate_per_minute = Column(Integer, default=1000)
    scheduled_at = Column(DateTime(timezone=True))
    completed_at = Column(DateTime(timezone=True))
    optin_only = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    accounts = relationship("CampaignAccount", back_populates="campaign")
    delivery_logs = relationship("DeliveryLog", back_populates="campaign")
    translations = relationship("Translation", back_populates="campaign")


class CampaignAccount(Base):
    __tablename__ = "campaign_accounts"

    id = Column(Integer, primary_key=True)
    campaign_id = Column(Integer, ForeignKey("campaigns.id"))
    account_id = Column(Integer, ForeignKey("accounts.id"))

    campaign = relationship("Campaign", back_populates="accounts")
    account = relationship("Account", back_populates="campaigns")


class Translation(Base):
    __tablename__ = "translations"

    id = Column(Integer, primary_key=True, index=True)
    campaign_id = Column(Integer, ForeignKey("campaigns.id"))
    language_code = Column(String, nullable=False)
    translated_text = Column(Text, nullable=False)
    engine = Column(String, default="google")   # "google" | "microsoft"
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    campaign = relationship("Campaign", back_populates="translations")


class DeliveryLog(Base):
    __tablename__ = "delivery_logs"

    id = Column(Integer, primary_key=True, index=True)
    campaign_id = Column(Integer, ForeignKey("campaigns.id"))
    account_id = Column(Integer, ForeignKey("accounts.id"))
    batch_number = Column(Integer)
    message_count = Column(Integer, default=0)
    delivered_count = Column(Integer, default=0)
    failed_count = Column(Integer, default=0)
    delivery_rate = Column(Float)
    status = Column(String, default="pending")  # pending | success | partial | failed
    error_message = Column(Text)
    sent_at = Column(DateTime(timezone=True), server_default=func.now())

    campaign = relationship("Campaign", back_populates="delivery_logs")
    account = relationship("Account", back_populates="delivery_logs")


class Contact(Base):
    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True)
    phone_number = Column(String, unique=True)
    name = Column(String)
    language_preference = Column(String, default="en")
    opted_in = Column(Boolean, default=False)
    opted_out = Column(Boolean, default=False)
    opted_out_at = Column(DateTime(timezone=True))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
