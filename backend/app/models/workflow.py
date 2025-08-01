from sqlalchemy import Column, Integer, String, Text, Table
from app.database import Base

class Workflow(Base):
    __tablename__ = "workflows"
    __table_args__ = {"extend_existing": True}  # <-- Add this line

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    description = Column(Text, nullable=True)
    components_json = Column(Text)
    edges_json = Column(Text)
