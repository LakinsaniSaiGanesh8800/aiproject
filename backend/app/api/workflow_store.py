# app/api/workflow_store.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.workflow import WorkflowSaveRequest, WorkflowMetadata
from app.services.workflow_store import save_workflow, list_workflows

router = APIRouter()

@router.post("/workflows/save")
def save_workflow_endpoint(payload: WorkflowSaveRequest, db: Session = Depends(get_db)):
    wf_id = save_workflow(db, payload)
    return {"message": "Workflow saved", "workflow_id": wf_id}

@router.get("/workflows/list", response_model=list[WorkflowMetadata])
def list_workflows_endpoint(db: Session = Depends(get_db)):
    return list_workflows(db)
