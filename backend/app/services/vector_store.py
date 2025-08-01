import os
import openai
from app.services.openai_client import get_embedding # pyright: ignore[reportMissingImports]

openai.api_key = os.getenv("OPENAI_API_KEY")

def store_embeddings(text: str):
    embedding = get_embedding(text)
    # For now, simulate storing
    return {"embedding_preview": embedding[:5], "length": len(embedding)}
