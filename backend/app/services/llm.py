import os
import requests
from typing import Optional

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")


def is_llm_available() -> bool:
    return bool(OPENAI_API_KEY)


def generate_text(system_prompt: str, user_prompt: str, temperature: float = 0.2, max_tokens: int = 500) -> Optional[str]:
    if not OPENAI_API_KEY:
        return None
    try:
        url = "https://api.openai.com/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {OPENAI_API_KEY}",
            "Content-Type": "application/json",
        }
        payload = {
            "model": OPENAI_MODEL,
            "temperature": temperature,
            "max_tokens": max_tokens,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
        }
        resp = requests.post(url, headers=headers, json=payload, timeout=60)
        if not resp.ok:
            return None
        data = resp.json()
        content = data.get("choices", [{}])[0].get("message", {}).get("content")
        return content
    except Exception:
        return None
