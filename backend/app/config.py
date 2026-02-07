"""Application configuration"""

import os
from functools import lru_cache

from dotenv import load_dotenv
from pydantic_settings import BaseSettings

load_dotenv()


class Settings(BaseSettings):
    """Application settings loaded from environment variables"""

    # API Keys
    nvidia_api_key: str = os.getenv("NVIDIA_API_KEY")

    # Model configuration
    model_id: str = os.getenv("MODEL_ID", "nvidia/llama-3.1-nemotron-70b-instruct")

    # App settings
    app_name: str = "CodeShift AI"
    app_version: str = "1.0.0"
    debug: bool = os.getenv("DEBUG", "false").lower() == "true"

    # CORS
    cors_origins: list[str] = ["http://localhost:5173", "http://localhost:3000"]

    class Config:
        env_file = ".env"


@lru_cache
def get_settings() -> Settings:
    return Settings()
