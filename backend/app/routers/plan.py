from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any
import json
from ..services import llm

router = APIRouter()

class PlanRequest(BaseModel):
    gaps: List[str]
    duration_weeks: int = 4

@router.post("")
async def generate_plan(req: PlanRequest) -> Dict[str, Any]:
    # LLM path
    if llm.is_llm_available():
        system = (
            "You are a planning assistant. Return concise JSON only with keys: weeks (int), "
            "schedule (list of {week, topic, resources[list]}), daily (list of {day, task})."
        )
        user = (
            f"Create a {req.duration_weeks}-week upskilling plan for gaps: {', '.join(req.gaps or [])}. "
            "Focus on practical tasks and curated resources."
        )
        out = llm.generate_text(system, user, temperature=0.2, max_tokens=600)
        if out:
            try:
                data = json.loads(out)
                return {
                    "weeks": int(data.get("weeks", req.duration_weeks)),
                    "schedule": data.get("schedule", []),
                    "daily": data.get("daily", []),
                }
            except Exception:
                pass
    # Fallback heuristic
    weeks = max(1, req.duration_weeks)
    items = []
    for i, gap in enumerate(req.gaps or ["portfolio", "communication", "problem solving"]):
        items.append({"week": (i % weeks) + 1, "topic": gap, "resources": [
            "YouTube search: " + gap,
            "Coursera browse: " + gap,
        ]})
    daily = [{"day": d+1, "task": "Study and practice"} for d in range(min(7, weeks*7))]
    return {"weeks": weeks, "schedule": items, "daily": daily}
