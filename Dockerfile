# Multi-stage build for VidyaMitra: FastAPI backend + React SPA

# 1) Frontend build (Vite)
FROM node:20-alpine AS web-build
WORKDIR /app
COPY web/package.json web/package-lock.json ./web/
RUN --mount=type=cache,target=/root/.npm cd web && npm ci
COPY web ./web
RUN cd web && npm run build

# 2) Backend runtime
FROM python:3.11-slim AS runtime
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1
WORKDIR /app

# System deps (optional: add build-essential for heavy wheels)
RUN apt-get update && apt-get install -y --no-install-recommends \
    libxml2 \
    libxslt1.1 \
    && rm -rf /var/lib/apt/lists/*

# Install backend deps first for better layer caching
COPY backend/requirements.txt ./backend/requirements.txt
RUN python -m pip install --upgrade pip && \
    pip install -r backend/requirements.txt

# Copy backend source
COPY backend ./backend

# Copy built SPA from stage 1
COPY --from=web-build /app/web/dist ./web/dist

# Expose API port
EXPOSE 8000

# Default envs (can override)
ENV BACKEND_HOST=0.0.0.0 \
    BACKEND_PORT=8000

# Start uvicorn serving FastAPI; SPA is served by app.main at /app
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--app-dir", "backend"]
