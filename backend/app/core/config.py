from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    OPENAI_API_KEY: str | None = None
    ANTHROPIC_API_KEY: str | None = None
    GOOGLE_API_KEY: str | None = None
    PINECONE_API_KEY: str | None = None
    YOUTUBE_API_KEY: str | None = None
    COURSERA_RAPIDAPI_KEY: str | None = None
    TRANSLATE_API_KEY: str | None = None
    DATABASE_URL: str = "sqlite+aiosqlite:///./vidyamitra.db"
    USE_PINECONE: bool = False
    BACKEND_HOST: str = "127.0.0.1"
    BACKEND_PORT: int = 8000
    CORS_ORIGINS: List[str] = ["*"]

settings = Settings(_env_file=".env", _env_file_encoding="utf-8")
