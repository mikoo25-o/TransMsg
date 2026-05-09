from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
from services.translation_service import translate_text, translate_campaign_message, SUPPORTED_LANGUAGES

router = APIRouter(prefix="/translate", tags=["translate"])


class TranslateRequest(BaseModel):
    text: str
    target_language: str
    source_language: str = "en"
    engine: str = "google"


class BulkTranslateRequest(BaseModel):
    text: str
    languages: List[str]


@router.get("/languages")
def list_languages():
    return [{"code": k, "name": v} for k, v in SUPPORTED_LANGUAGES.items()]


@router.post("/")
async def translate_single(payload: TranslateRequest):
    if payload.target_language not in SUPPORTED_LANGUAGES:
        raise HTTPException(status_code=400, detail=f"Unsupported language: {payload.target_language}")
    try:
        result = await translate_text(
            payload.text,
            payload.target_language,
            payload.source_language,
            payload.engine,
        )
        return {"translated_text": result, "language": payload.target_language}
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.post("/bulk")
async def translate_bulk(payload: BulkTranslateRequest):
    unsupported = [l for l in payload.languages if l not in SUPPORTED_LANGUAGES]
    if unsupported:
        raise HTTPException(status_code=400, detail=f"Unsupported languages: {unsupported}")
    try:
        results = await translate_campaign_message(payload.text, payload.languages)
        return {"translations": results}
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))
