from fastapi import APIRouter
from typing import Dict, Any

router = APIRouter()

_db = {
    "eligibility": [],
    "quizzes": [],
    "interviews": [],
}

@router.get("")
async def get_progress() -> Dict[str, Any]:
    return {"summary": {
        "evaluations": len(_db["eligibility"]),
        "quizzes": len(_db["quizzes"]),
        "interviews": len(_db["interviews"]),
    }, "raw": _db}
