from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import Dict, Any
import io
from pdfminer.high_level import extract_text
from docx import Document

router = APIRouter()

def _extract_text_from_file(upload: UploadFile) -> str:
    data = upload.file.read()
    name = upload.filename.lower()
    if name.endswith(".pdf"):
        return extract_text(io.BytesIO(data)) or ""
    if name.endswith(".docx"):
        doc = Document(io.BytesIO(data))
        return "\n".join([p.text for p in doc.paragraphs])
    if name.endswith(".txt"):
        return data.decode("utf-8", errors="ignore")
    raise HTTPException(status_code=400, detail="Unsupported file type. Use PDF, DOCX, or TXT")

@router.post("/parse")
async def parse_resume(file: UploadFile = File(...)) -> Dict[str, Any]:
    text = _extract_text_from_file(file)
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    skills = []
    edu = []
    exp = []
    for l in lines:
        low = l.lower()
        if any(k in low for k in ["b.tech", "btech", "b.e", "m.tech", "mtech", "degree", "university", "college"]):
            edu.append(l)
        if any(k in low for k in ["intern", "experience", "worked", "engineer", "developer", "analyst"]):
            exp.append(l)
        if any(k in low for k in ["python", "java", "c++", "sql", "javascript", "excel", "ml", "nlp", "react", "node"]):
            skills.extend([w.strip() for w in l.replace(","," ").split()])
    skills = sorted({s.lower() for s in skills if len(s) >= 2})
    return {"text": text[:5000], "education": edu[:10], "experience": exp[:10], "skills": skills[:50]}
