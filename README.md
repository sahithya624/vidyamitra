# VidyāMitra – The Intelligent Career Agent 🎓

AI-Powered Resume Evaluator, Trainer & Career Planner. This MVP uses hosted AI APIs (no local model downloads) and runs comfortably on Windows with 12GB RAM.

## Architecture
- **Backend**: `backend/` – FastAPI, REST endpoints for agents (`resume`, `evaluate`, `plan`, `quiz`, `interview`, `jobs`, `progress`).
- **Frontend**: `web/` – React SPA (Vite, TypeScript) that calls the backend APIs. Built SPA is served by FastAPI at `/app`.
- **APIs**: Use environment variables for keys (OpenAI/Anthropic/Gemini, YouTube, Coursera via RapidAPI, Pinecone etc.).

## Prerequisites
- Python 3.11+
- Node.js 18+ (Node 20+ recommended)
- Windows PowerShell

## Setup (Windows)
1. Clone or open the project directory:
   - `C:\Users\nagas\CascadeProjects\vidyamitra`
2. Backend virtual env (recommended):
   ```powershell
   python -m venv .venv-backend
   .\.venv-backend\Scripts\Activate.ps1
   pip install -r backend\requirements.txt
   ```
3. Frontend env (Vite React):
   - Create `.env` for the SPA API base (optional, default shown):
     ```powershell
     if (!(Test-Path web\.env)) { Set-Content -Path web\.env -Value "VITE_API_BASE=http://127.0.0.1:8000" }
     ```
   - Install Node deps and build (optional for dev):
     ```powershell
     npm install --prefix web
     npm run build --prefix web
     ```
4. Configure environment variables:
   - Copy `backend\.env.example` to `backend\.env` and fill keys you have:
     - `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY` (choose any one provider)
     - `YOUTUBE_API_KEY`, `COURSERA_RAPIDAPI_KEY`, `TRANSLATE_API_KEY` (optional for later features)
     - `USE_PINECONE=false` (set `true` only if you have Pinecone)

## Run
- Start backend (terminal):
  ```powershell
  .\.venv-backend\Scripts\Activate.ps1
  uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload --app-dir backend
  ```
  - Health: http://127.0.0.1:8000/
  - SPA (served by FastAPI): http://127.0.0.1:8000/app

- Optional: front-end dev server with hot reload (separate terminal):
  ```powershell
  npm run dev --prefix web
  ```
  Open http://localhost:5173 (uses `VITE_API_BASE` to call the backend).

## Current Features (MVP)
- **ResumeAgent**: Upload PDF/DOCX/TXT → simple text/keywords extraction.
- **EvaluatorAgent**: Compare skills vs basic benchmarks; return eligibility score and gaps.
- **PlannerAgent**: Generate a weekly/daily learning schedule from gaps.
- **QuizAgent**: Dummy quiz generator for UI flow.
- **MockInterviewAI**: Simple follow-up prompts.
- **JobMatcherAgent**: Static mock matches.
- **ProgressAgent**: Basic in-memory summary.

## Roadmap to Full Agentic System
- **Hosted LLMs**: Replace heuristics with calls to OpenAI/Anthropic/Gemini via the backend.
- **Vector DB**: Add FAISS local store with optional Pinecone toggle for embeddings.
- **Resources**: Integrate YouTube and Coursera APIs to fetch real resources.
- **Jobs**: Connect to Google Jobs API or LinkedIn scraping (respect ToS) via backend.
- **Scheduling**: Add APScheduler to backend for reminders/quizzes.
- **Auth/storage**: Add SQLite/Firebase; persist user progress.
- **Multi-language**: Add translation endpoints and UI toggle.

## Notes
- No local model downloads. All AI calls go to cloud APIs you configure in `backend/.env`.
- This codebase is a clean scaffold; extend endpoints with real integrations incrementally.

## Project Structure
```
vidyamitra/
  backend/
    app/
      core/config.py
      main.py
      routers/
        resume.py, evaluate.py, plan.py, quiz.py, interview.py, jobs.py, progress.py
    .env.example
    requirements.txt
  web/
    src/
      api/client.ts
      pages/
        Home.tsx, Resume.tsx, Evaluate.tsx, Plan.tsx, Quiz.tsx, Interview.tsx, Jobs.tsx, Progress.tsx
      App.tsx, main.tsx
    .env
    package.json
    vite.config.ts
    dist/ (build output)
  README.md
```
