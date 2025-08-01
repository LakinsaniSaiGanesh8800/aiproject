import fitz  # PyMuPDF

def parse_pdf_text(file_path: str) -> str:
    import fitz  # PyMuPDF
    doc = fitz.open(file_path)
    text = ""
    for page in doc:
        text += page.get_text()
    return text

def parse_text_file(content: bytes) -> str:
    return content.decode("utf-8")



def extract_text_from_pdf(file_bytes: bytes) -> str:
    with fitz.open(stream=file_bytes, filetype="pdf") as doc:
        return "\n".join([page.get_text() for page in doc])

def extract_text_from_txt(text: str) -> str:
    return text
