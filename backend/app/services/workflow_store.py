# app/services/workflow_store.py
import json
from sqlalchemy.orm import Session
from app.models.workflow import Workflow
from app.schemas.workflow import WorkflowSaveRequest

def save_workflow(db: Session, payload: WorkflowSaveRequest):
    wf = Workflow(
        name=payload.name,
        description=payload.description,
        components_json=json.dumps([c.dict() for c in payload.components]),
        edges_json=json.dumps([e.dict() for e in payload.edges])
    )
    db.add(wf)
    db.commit()
    db.refresh(wf)
    return wf.id

def list_workflows(db: Session):
    workflows = db.query(Workflow).all()
    return [{"id": w.id, "name": w.name, "description": w.description} for w in workflows]
