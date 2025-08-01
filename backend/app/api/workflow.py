# app/api/workflow.py

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.workflow_engine import run_workflow_logic  # make sure this exists!

router = APIRouter(prefix="/workflow", tags=["Workflow"])

class WorkflowRequest(BaseModel):
    components: list
    edges: list

@router.post("/run")
async def run_workflow(request: WorkflowRequest):
    try:
        return await run_workflow_logic(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Workflow error: {str(e)}")
