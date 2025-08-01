# app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .api import upload, workflow, chat, workflow_store



app = FastAPI()

# ✅ Add this CORS setup
origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # or ["*"] for all
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(upload.router, prefix="/upload")
app.include_router(workflow.router, prefix="/workflows")
app.include_router(chat.router, prefix="/chat")
app.include_router(workflow_store.router, prefix="/workflows")
