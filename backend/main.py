from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="AI Text Summarizer API", version="1.0.0")

# Allow all origins for local frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Environment variables
API_KEY = os.getenv("OPENROUTER_API_KEY")
BASE_URL = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1")

# ✅ Input model for /summarize
class TextInput(BaseModel):
    text: str

@app.post("/summarize")
async def summarize(data: TextInput):
    """Summarize a given text using OpenRouter API"""
    text = data.text.strip()

    if not text:
        return {"error": "Please provide some text to summarize."}

    if not API_KEY:
        return {"error": "Missing OPENROUTER_API_KEY in environment."}

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {API_KEY}",
    }

    payload = {
        "model": "gpt-3.5-turbo",
        "messages": [
            {"role": "system", "content": "You are an expert summarizer."},
            {"role": "user", "content": f"Summarize this text in 3 concise bullet points:\n\n{text}"}
        ]
    }

    try:
        response = requests.post(f"{BASE_URL}/chat/completions", headers=headers, json=payload)
        response.raise_for_status()
    except requests.exceptions.RequestException as e:
        return {"error": f"Failed to connect to OpenRouter: {e}"}

    result = response.json()

    if "choices" not in result or not result["choices"]:
        return {"error": "Invalid response from OpenRouter."}

    summary = result["choices"][0]["message"]["content"].strip()
    return {"summary": summary}

# ✅ Health check route
@app.get("/")
def root():
    return {"message": "AI Text Summarizer API is running 🚀"}
