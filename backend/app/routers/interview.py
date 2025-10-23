from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any
import json
from ..services import llm

router = APIRouter()

class InterviewTurn(BaseModel):
    role: str
    message: str

@router.post("/chat")
async def interview_chat(turn: InterviewTurn) -> Dict[str, Any]:
    # LLM path first
    if llm.is_llm_available():
        system = (
            "You are a concise technical interviewer. Return JSON only with keys: reply (string), score_hint (0-1), tip (short string)."
        )
        user = (
            f"Role: {turn.role}. Candidate said: {turn.message}. Provide one probing follow-up."
        )
        out = llm.generate_text(system, user, temperature=0.3, max_tokens=250)
        if out:
            try:
                data = json.loads(out)
                return {
                    "role": turn.role,
                    "reply": data.get("reply", "Can you elaborate with an example?"),
                    "score_hint": float(data.get("score_hint", 0.7)),
                    "tip": data.get("tip", "Be specific and quantify outcomes."),
                }
            except Exception:
                pass
    # Fallback heuristic
    prompt = turn.message.lower()
    followup = "Can you elaborate with an example from your experience?"
    if "strength" in prompt:
        followup = "What is your greatest strength and how did it help a project?"
    if "weakness" in prompt:
        followup = "Describe a weakness and how you mitigate it."
    return {"role": turn.role, "reply": followup, "score_hint": 0.7, "tip": "Structure answers using STAR."}
