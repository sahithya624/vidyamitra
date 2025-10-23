from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .routers import resume, evaluate, plan, quiz, interview, jobs, progress
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pathlib import Path

app = FastAPI(title="Vidyamitra API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume.router, prefix="/resume", tags=["resume"]) 
app.include_router(evaluate.router, prefix="/evaluate", tags=["evaluate"]) 
app.include_router(plan.router, prefix="/plan", tags=["plan"]) 
app.include_router(quiz.router, prefix="/quiz", tags=["quiz"]) 
app.include_router(interview.router, prefix="/interview", tags=["interview"]) 
app.include_router(jobs.router, prefix="/jobs", tags=["jobs"]) 
app.include_router(progress.router, prefix="/progress", tags=["progress"]) 

@app.get("/")
def root():
    return {"name": "Vidyamitra API", "status": "ok"}

# Serve built SPA (if available) under /app
_DIST_DIR = (Path(__file__).resolve().parents[2] / "web" / "dist")
if _DIST_DIR.exists():
    app.mount("/app", StaticFiles(directory=str(_DIST_DIR), html=True), name="spa")

    @app.get("/app/{full_path:path}")
    def spa_fallback(full_path: str):  # type: ignore[unused-argument]
        index_file = _DIST_DIR / "index.html"
        if index_file.exists():
            return FileResponse(index_file)
        return {"detail": "SPA not built"}
