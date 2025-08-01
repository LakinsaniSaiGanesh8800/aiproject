from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict
from app.services.workflow_engine import run_workflow_logic as run_workflow


router = APIRouter()

class ChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    vector_doc_id: Optional[str] = None

@router.post("/chat")
async def chat_with_stack(request: ChatRequest):
    try:
        # Extract last user message
        user_msg = next((m.content for m in reversed(request.messages) if m.role == "user"), None)
        if not user_msg:
            raise HTTPException(status_code=400, detail="No user message found.")

        # Build dynamic workflow
        components = [
            { "type": "UserQuery", "value": user_msg }
        ]

        if request.vector_doc_id:
            components.append({ "type": "KnowledgeBase", "doc_id": request.vector_doc_id })

        components += [
            { "type": "LLM", "prompt": "Answer the question based on the context and prior messages." },
            { "type": "Output" }
        ]

        result = await run_workflow(components)
        return { "reply": result.get("output", "No output") }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat failed: {e}")
