"""
FastAPI service exposing the CivicGraph Advisor Agent and Web Chat UI.
"""
from pathlib import Path
from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from agent.agent import CivicGraphAdvisorAgent
from agent.tools.graph_tools import trace_downstream_cascade, check_upstream_vendors

app = FastAPI(title="CivicGraph Advisor API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent = CivicGraphAdvisorAgent()

TEMPLATE_DIR = Path(__file__).resolve().parent / "templates"
INDEX_HTML_PATH = TEMPLATE_DIR / "index.html"

class EvaluationRequest(BaseModel):
    budget: float = 50000.0
    candidate_ids: Optional[List[str]] = None

class ChatRequest(BaseModel):
    message: str
    budget: float = 50000.0
    candidate_ids: Optional[List[str]] = None

@app.get("/", response_class=HTMLResponse)
def index_ui():
    """Serves the interactive web chat UI."""
    if INDEX_HTML_PATH.exists():
        with open(INDEX_HTML_PATH, "r", encoding="utf-8") as f:
            return f.read()
    return "<h1>CivicGraph Advisor API is running.</h1><p>Visit <a href='/docs'>/docs</a></p>"

@app.get("/api/health")
def health_check():
    return {"status": "online", "system": "CivicGraph Advisor", "version": "1.0.0"}

@app.post("/api/chat")
def chat_endpoint(req: ChatRequest):
    """Processes natural language questions or commands from the chat interface."""
    reply = agent.chat(message=req.message, budget=req.budget, candidate_ids=req.candidate_ids)
    return {
        "status": "success",
        "reply": reply,
        "budget": req.budget
    }

@app.post("/api/evaluate")
def evaluate(req: EvaluationRequest):
    memo = agent.evaluate_corridor_applicants(budget=req.budget, candidate_ids=req.candidate_ids)
    return {
        "status": "success",
        "budget": req.budget,
        "grant_memo": memo
    }

@app.get("/api/graph/{business_id}")
def get_business_graph(business_id: str):
    downstream = trace_downstream_cascade(business_id)
    upstream = check_upstream_vendors(business_id)
    return {
        "business_id": business_id,
        "downstream": downstream,
        "upstream": upstream
    }
