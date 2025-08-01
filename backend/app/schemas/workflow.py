# app/schemas/workflow.py
from pydantic import BaseModel
from typing import List, Optional, Dict

class Component(BaseModel):
    id: str
    type: str
    data: Dict

class Edge(BaseModel):
    source: str
    target: str

class WorkflowSaveRequest(BaseModel):
    name: str
    description: Optional[str]
    components: List[Component]
    edges: List[Edge]

class WorkflowMetadata(BaseModel):
    id: int
    name: str
    description: Optional[str]
