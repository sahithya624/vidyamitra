from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any
import json
from ..services import llm

router = APIRouter()

class EvalRequest(BaseModel):
    skills: List[str]
    target_role: str

@router.post("")
async def evaluate_profile(req: EvalRequest) -> Dict[str, Any]:
    # Try LLM evaluation first if available
    if llm.is_llm_available():
        system = "You are a strict but helpful career evaluator. Return compact JSON only. Keys: eligibility_score (0-100), matched (list), gaps (list), feedback (list of short tips)."
        user = (
            "Evaluate this profile for the role '" + req.target_role + "'\n"
            "Skills: " + ", ".join(req.skills) + "\n"
            "Respond as JSON."
        )
        out = llm.generate_text(system, user, temperature=0.1, max_tokens=300)
        if out:
            try:
                data = json.loads(out)
                return {
                    "role": req.target_role,
                    "eligibility_score": int(data.get("eligibility_score", 60)),
                    "matched": data.get("matched", []),
                    "gaps": data.get("gaps", []),
                    "feedback": data.get("feedback", []),
                }
            except Exception:
                pass
    # Fallback heuristic
    role = req.target_role.lower()
    benchmarks = {
        "data analyst": {"python", "sql", "excel", "statistics", "viz"},
        "full stack developer": {"javascript", "react", "node", "sql", "git"},
        "ml engineer": {"python", "ml", "numpy", "pandas", "sklearn"},
    }
    expected = benchmarks.get(role, set())
    user = {s.lower() for s in req.skills}
    matched = sorted(user & expected)
    missing = sorted(expected - user)
    score = int(100 * (len(matched) / max(1, len(expected)))) if expected else 60
    tips = [f"Add projects covering: {', '.join(missing)}"] if missing else ["Strengthen portfolio with real-world cases"]
    return {"role": req.target_role, "eligibility_score": score, "matched": matched, "gaps": missing, "feedback": tips}
