from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.doc_processor import process_document


router = APIRouter()

@router.post("/")
async def upload_document(file: UploadFile = File(...)):
    try:
        return await process_document(file)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
