from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any

router = APIRouter()

class JobReq(BaseModel):
    skills: List[str]
    location: str | None = None

@router.post("")
async def match_jobs(req: JobReq) -> Dict[str, Any]:
    s = ", ".join(req.skills[:5])
    jobs = [
        {"title": "Junior Data Analyst", "company": "Acme", "location": req.location or "Remote", "match": 0.78},
        {"title": "Full Stack Intern", "company": "BetaTech", "location": req.location or "Remote", "match": 0.71},
    ]
    return {"query_skills": s, "results": jobs}
