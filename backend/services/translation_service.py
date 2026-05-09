import httpx
from config.settings import settings


SUPPORTED_LANGUAGES = {
    "en": "English",
    "es": "Spanish",
    "zh": "Chinese (Simplified)",
    "fr": "French",
    "de": "German",
    "pt": "Portuguese",
    "tl": "Tagalog",
    "vi": "Vietnamese",
    "ko": "Korean",
    "ar": "Arabic",
    "hi": "Hindi",
    "ru": "Russian",
}


async def translate_google(text: str, target_lang: str, source_lang: str = "en") -> str:
    """Translate text using Google Translate REST API."""
    url = "https://translation.googleapis.com/language/translate/v2"
    params = {
        "q": text,
        "source": source_lang,
        "target": target_lang,
        "key": settings.google_translate_api_key,
        "format": "text",
    }
    async with httpx.AsyncClient() as client:
        resp = await client.post(url, params=params)
        resp.raise_for_status()
        data = resp.json()
        return data["data"]["translations"][0]["translatedText"]


async def translate_microsoft(text: str, target_lang: str, source_lang: str = "en") -> str:
    """Translate text using Microsoft Translator API."""
    url = "https://api.cognitive.microsofttranslator.com/translate"
    headers = {
        "Ocp-Apim-Subscription-Key": settings.microsoft_translator_key,
        "Ocp-Apim-Subscription-Region": settings.microsoft_translator_region,
        "Content-Type": "application/json",
    }
    params = {"api-version": "3.0", "from": source_lang, "to": target_lang}
    body = [{"text": text}]

    async with httpx.AsyncClient() as client:
        resp = await client.post(url, headers=headers, params=params, json=body)
        resp.raise_for_status()
        data = resp.json()
        return data[0]["translations"][0]["text"]


async def translate_text(text: str, target_lang: str, source_lang: str = "en", engine: str = "google") -> str:
    """Translate with fallback: try primary engine, fall back to secondary."""
    if target_lang == source_lang:
        return text
    try:
        if engine == "google":
            return await translate_google(text, target_lang, source_lang)
        else:
            return await translate_microsoft(text, target_lang, source_lang)
    except Exception:
        # Fallback to the other engine
        try:
            if engine == "google":
                return await translate_microsoft(text, target_lang, source_lang)
            else:
                return await translate_google(text, target_lang, source_lang)
        except Exception as e:
            raise RuntimeError(f"Both translation engines failed: {e}")


async def translate_campaign_message(message: str, languages: list[str]) -> dict[str, str]:
    """Translate a message to multiple languages. Returns {lang_code: translated_text}."""
    results = {"en": message}
    for lang in languages:
        if lang == "en":
            continue
        translated = await translate_text(message, lang)
        results[lang] = translated
    return results
