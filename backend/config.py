# app/config.py

import os
from dotenv import load_dotenv
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    OPENAI_API_KEY: str
    DATABASE_URL: str
    FRONTEND_ORIGIN: str
    SERPAPI_KEY:str

    class Config:
        env_file = ".env"

settings = Settings()



# Load environment variables from .env
load_dotenv()

class Settings(BaseSettings):
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://postgres:8800@localhost:5432/db")

settings = Settings()
