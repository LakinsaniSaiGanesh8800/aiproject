# app/routes/documents.py
from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.document import Document
from app.schemas.document import DocumentOut # pyright: ignore[reportMissingImports]
from app.utils.parsers import parse_pdf_text  # assume implemented

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/upload", response_model=DocumentOut)
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)):
    content = await file.read()
    text = parse_pdf_text(content)  # OR .docx, .txt etc.

    doc = Document(filename=file.filename, content=text)
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc
