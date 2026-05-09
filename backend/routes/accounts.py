from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from config.database import get_db
from models.models import Account, Platform

router = APIRouter(prefix="/accounts", tags=["accounts"])


class AccountCreate(BaseModel):
    identifier: str
    platform: str
    display_name: Optional[str] = None
    access_token: Optional[str] = None
    phone_number_id: Optional[str] = None
    bot_token: Optional[str] = None
    daily_limit: int = 1000


class AccountOut(BaseModel):
    id: int
    identifier: str
    platform: str
    display_name: Optional[str]
    is_active: bool
    daily_limit: int
    sent_today: int
    quality_score: str

    class Config:
        from_attributes = True


@router.get("/")
def list_accounts(db: Session = Depends(get_db)):
    return db.query(Account).all()


@router.post("/", status_code=201)
def create_account(payload: AccountCreate, db: Session = Depends(get_db)):
    try:
        platform = Platform(payload.platform)
    except ValueError:
        raise HTTPException(status_code=400, detail=f"Invalid platform: {payload.platform}")

    existing = db.query(Account).filter(Account.identifier == payload.identifier).first()
    if existing:
        raise HTTPException(status_code=409, detail="Account already exists")

    acct = Account(**payload.dict())
    acct.platform = platform
    db.add(acct)
    db.commit()
    db.refresh(acct)
    return acct


@router.patch("/{account_id}/toggle")
def toggle_account(account_id: int, db: Session = Depends(get_db)):
    a = db.query(Account).filter(Account.id == account_id).first()
    if not a:
        raise HTTPException(status_code=404, detail="Account not found")
    a.is_active = not a.is_active
    db.commit()
    return {"id": account_id, "is_active": a.is_active}


@router.delete("/{account_id}", status_code=204)
def delete_account(account_id: int, db: Session = Depends(get_db)):
    a = db.query(Account).filter(Account.id == account_id).first()
    if not a:
        raise HTTPException(status_code=404, detail="Account not found")
    db.delete(a)
    db.commit()
