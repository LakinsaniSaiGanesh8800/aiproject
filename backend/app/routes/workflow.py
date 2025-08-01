# app/routes/workflow.py
from fastapi import APIRouter, Body, Depends
from sqlalchemy.orm import Session
from app.services.workflow_engine import run_workflow  # pyright: ignore[reportMissingImports] # assume implemented
from app.services.workflow_store import list_workflows
from app.database import get_db

router = APIRouter()

@router.get("/workflows/list")
async def get_workflows(db: Session = Depends(get_db)):
    workflows = list_workflows(db)
    return workflows

@router.post("/run")
async def execute_workflow(payload: dict = Body(...)):
    result = await run_workflow(payload)
    return {"status": "success", "result": result}
