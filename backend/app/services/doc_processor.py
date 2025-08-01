from fastapi import UploadFile
from app.utils.parsers import parse_text_file

# In app/services/doc_processor.py
from app.services.vector_store import store_embeddings


async def process_document(file: UploadFile):
    content = await file.read()
    text = parse_text_file(content)
    result = store_embeddings(text)
    return {"message": "File processed and embedded", "result": result}
