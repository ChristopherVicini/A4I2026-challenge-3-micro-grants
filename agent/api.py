"""
FastAPI service exposing the CivicGraph Advisor Agent for the Front-End UI.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from agent.agent import CivicGraphAdvisorAgent
from agent.tools.graph_tools import trace_downstream_cascade, check_upstream_vendors, list_businesses

app = FastAPI(title="CivicGraph Advisor API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent = CivicGraphAdvisorAgent()

class EvaluationRequest(BaseModel):
    budget: float = 50000.0
    candidate_ids: Optional[List[str]] = None

@app.get("/")
def health_check():
    return {"status": "online", "system": "CivicGraph Advisor", "version": "1.0.0"}

@app.post("/api/evaluate")
def evaluate(req: EvaluationRequest):
    memo = agent.evaluate_corridor_applicants(budget=req.budget, candidate_ids=req.candidate_ids)
    return {
        "status": "success",
        "budget": req.budget,
        "grant_memo": memo
    }

@app.get("/api/graph")
@app.get("/api/graph/")
def get_graph_default(business_id: Optional[str] = "biz_hw_01"):
    """
    Returns graph cascade and upstream vendors.
    If no business_id is specified in path, defaults to 'biz_hw_01' (or query param ?business_id=...).
    """
    return get_business_graph(business_id=business_id)

@app.get("/api/graph/{business_id}")
def get_business_graph(business_id: str):
    downstream = trace_downstream_cascade(business_id)
    upstream = check_upstream_vendors(business_id)
    return {
        "business_id": business_id,
        "downstream": downstream,
        "upstream": upstream
    }

@app.get("/api/businesses")
def get_businesses(
    corridor: Optional[str] = None,
    limit: int = 1000,
    search: Optional[str] = None,
):
    """
    Returns a list of businesses in the corridor.
    Supports optional query filters:
      - corridor: filter by corridor name (e.g. 'Central Market')
      - search: text search by business name or address
      - limit: max number of businesses to return (default 50)
    """
    return list_businesses(corridor=corridor, limit=limit, search=search)

@app.get("/api/businesses/{business_id}")
def get_business(business_id: str):
    """
    Returns details for a single business by business_id.
    """
    res = list_businesses(search=business_id, limit=1)
    matching = res.get("businesses", [])
    if matching:
        return {"status": "success", "business": matching[0]}
    return {"status": "error", "message": f"Business '{business_id}' not found"}

