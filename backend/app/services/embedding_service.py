from openai import OpenAI, OpenAIError, RateLimitError, AuthenticationError
from fastapi import HTTPException
from backend.config import OPENAI_API_KEY

client = OpenAI(api_key=OPENAI_API_KEY)

def get_embedding(text: str):
    try:
        response = client.embeddings.create(
            model="text-embedding-ada-002",
            input=text
        )
        return response.data[0].embedding

    except RateLimitError:
        raise HTTPException(status_code=429, detail="OpenAI API quota exceeded. Please check your billing.")
    except AuthenticationError:
        raise HTTPException(status_code=401, detail="Invalid or missing OpenAI API key.")
    except OpenAIError as e:
        raise HTTPException(status_code=500, detail=f"OpenAI API error: {e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Unexpected error: {str(e)}")

def get_relevant_chunks(query: str, chunks: list[str], top_k: int = 3) -> list[str]:
    try:
        query_embedding = get_embedding(query)
        # Dummy logic: you can replace this with cosine similarity
        scored_chunks = [(chunk, 1.0) for chunk in chunks]
        scored_chunks.sort(key=lambda x: x[1], reverse=True)
        return [chunk for chunk, _ in scored_chunks[:top_k]]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate embeddings: {str(e)}")
