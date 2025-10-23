from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any
import json
from ..services import llm

router = APIRouter()

class QuizRequest(BaseModel):
    domain: str
    difficulty: str = "easy"
    count: int = 5

@router.post("")
async def make_quiz(req: QuizRequest) -> Dict[str, Any]:
    # LLM path first
    if llm.is_llm_available():
        system = (
            "You are a quiz generator. Return JSON only with key 'questions' as a list of items: "
            "{q, options[list 4], answer (one of options), explanation}. Keep items concise."
        )
        user = (
            f"Generate {req.count} {req.difficulty} multiple-choice questions on {req.domain}."
        )
        out = llm.generate_text(system, user, temperature=0.3, max_tokens=800)
        if out:
            try:
                data = json.loads(out)
                if isinstance(data, dict) and "questions" in data:
                    return {"questions": data.get("questions", [])}
            except Exception:
                pass
    # Fallback
    qs = []
    for i in range(req.count):
        qs.append({
            "q": f"[{req.difficulty}] {req.domain} question {i+1}?",
            "options": ["A", "B", "C", "D"],
            "answer": "A",
            "explanation": "Sample explanation"
        })
    return {"questions": qs}
