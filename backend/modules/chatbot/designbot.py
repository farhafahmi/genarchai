# designbot.py (update)
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional, Dict
import openai, os
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()
openai_api_key = os.getenv("OPENAI_API_KEY")
if not openai_api_key:
    raise ValueError("OPENAI_API_KEY not found in .env file!")
openai.api_key = openai_api_key

app = FastAPI(title="DesignBot – AI Architectural Assistant")

# CORS - allow your local frontend (adjust origin as needed)
origins = [
    "http://127.0.0.1:5500",   # Live Server / static file usage
    "http://localhost:3000",   # React dev server
    "http://127.0.0.1:3000"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MessageItem(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[MessageItem]] = None   # optional conversation history

SYSTEM_PROMPT = """
You are DesignBot, an expert architectural design assistant...
"""

@app.post("/chat/")
async def chat(req: ChatRequest):
    try:
        # Build messages: system + (history if any) + user
        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        if req.history:
            # ensure history entries are role/content dicts
            for m in req.history:
                messages.append({"role": m.role, "content": m.content})
        messages.append({"role": "user", "content": req.message})

        resp = openai.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages
        )
        # new SDK object access
        reply = resp.choices[0].message.content
        return {"reply": reply}
    except openai.error.RateLimitError:
        return {"error": "Quota exceeded or too many requests. Please check billing."}
    except Exception as e:
        print("OpenAI API Error:", str(e))
        return {"error": str(e)}
