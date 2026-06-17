from io import BytesIO

from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NotesInput(BaseModel):
    text: str

def build_response_from_text(text: str):
    text = text.strip()

    if not text:
        return {
            "summary": "No text could be extracted.",
            "quiz": [],
            "source_text_preview": ""
        }

    cleaned = text.replace("\n", " ")
    sentences = [s.strip() for s in cleaned.split(".") if s.strip()]

    summary = ". ".join(sentences[:3])
    if summary:
        summary += "."

    quiz = []
    for sentence in sentences[:3]:
        quiz.append(f"What is the meaning of: {sentence}?")

    while len(quiz) < 3:
        quiz.append("What is the main idea of these notes?")

    return {
        "summary": summary or "Could not generate summary.",
        "quiz": quiz[:3],
        "source_text_preview": cleaned[:500]
    }

@app.get("/")
def read_root():
    return {"message": "StudyPilot backend is running"}

@app.post("/analyze")
def analyze_notes(data: NotesInput):
    return build_response_from_text(data.text)

@app.post("/analyze-pdf")
async def analyze_pdf(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        return {
            "summary": "Only PDF files are supported.",
            "quiz": [],
            "source_text_preview": ""
        }

    pdf_bytes = await file.read()
    pdf_stream = BytesIO(pdf_bytes)

    reader = PdfReader(pdf_stream)

    extracted_text = []
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            extracted_text.append(page_text)

    combined_text = "\n".join(extracted_text)

    if not combined_text.strip():
        return {
            "summary": "No readable text found in this PDF. It may be scanned or image-based.",
            "quiz": [],
            "source_text_preview": ""
        }

    return build_response_from_text(combined_text)