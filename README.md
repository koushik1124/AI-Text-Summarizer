🧠 AI Text Summarizer API – FastAPI + LLM (OpenRouter)

This is a lightweight **AI-powered text summarization API** built using **FastAPI** and **OpenRouter LLMs**.  
It takes raw text input and returns concise summaries powered by a GPT-based model.  
Ideal for learning, portfolio showcase, or integration into content and analytics applications.

---

## 🚀 Tech Stack

| Layer | Technologies |
|-------|---------------|
| **Backend** | FastAPI, Python, Requests |
| **Frontend** | HTML + React (Minimal UI for testing) |
| **LLM Integration** | OpenRouter API (GPT-based models) |
| **Deployment** | Render Cloud |
| **Environment** | Python 3.9+ |

---

## ⚙️ Features

- 🧩 Summarizes long paragraphs into concise key points  
- 🔐 Securely integrates with **OpenRouter API** via `.env`  
- ⚡ Built with **FastAPI** for speed and async handling  
- 🌍 CORS-enabled – ready for frontend or external integration  
- 🧠 Simple UI built with React for quick testing  

---

## 🧰 Setup Instructions (Local)

### 1️⃣ Clone the repo
```bash
git clone https://github.com/<your-username>/fastapi-llm-summarizer.git
cd fastapi-llm-summarizer
2️⃣ Create a virtual environment
bash
Copy code
python -m venv venv
venv\Scripts\activate   # for Windows
# OR
source venv/bin/activate  # for macOS/Linux
3️⃣ Install dependencies
bash
Copy code
pip install -r requirements.txt
4️⃣ Add your environment variables
Create a .env file in the root folder:

env
Copy code
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxxxxxx
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
5️⃣ Run the FastAPI server
bash
Copy code
uvicorn main:app --reload
Visit the API docs at:
👉 http://127.0.0.1:8000/docs

🌐 Deployment on Render
Push your code to GitHub

Create a new Render Web Service

Set:

Build Command: pip install -r requirements.txt

Start Command: uvicorn main:app --host 0.0.0.0 --port 10000

Add environment variables in Render dashboard:

OPENROUTER_API_KEY

OPENROUTER_BASE_URL

Deploy 🚀
Your API will be live at:

arduino
Copy code
https://fastapi-llm-summarizer.onrender.com/docs
🧪 API Usage
Endpoint:
bash
Copy code
POST /summarize
Example Request:
json
Copy code
{
  "text": "Artificial Intelligence is transforming industries by automating processes and improving decision-making..."
}
Example Response:
json
Copy code
{
  "summary": "• AI automates processes across industries.\n• It improves decision-making and efficiency.\n• Raises ethical and privacy concerns."
}