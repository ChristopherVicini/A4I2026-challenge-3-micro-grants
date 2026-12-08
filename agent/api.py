"""
FastAPI service exposing the CivicGraph Advisor Agent for the Front-End UI.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import Optional, List
import os
from agent.agent import CivicGraphAdvisorAgent
from agent.tools.graph_tools import trace_downstream_cascade, check_upstream_vendors, list_businesses

app = FastAPI(title="CivicGrant Advisor API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")

agent = CivicGraphAdvisorAgent()

class EvaluationRequest(BaseModel):
    budget: float = 50000.0
    candidate_ids: Optional[List[str]] = None

@app.get("/")
def serve_index():
    index_file = os.path.join(static_dir, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return {"status": "online", "system": "CivicGrant Advisor", "version": "1.0.0"}

@app.get("/api/health")
def health_check():
    return {"status": "online", "system": "CivicGrant Advisor", "version": "1.0.0"}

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
def get_corridor_graph_overview(limit: int = 20):
    """
    Returns an overview of key corridor businesses and their network connections.
    """
    biz_list = list_businesses(limit=limit).get("businesses", [])
    nodes = []
    edges = []
    for b in biz_list[:10]:
        nodes.append({
            "id": b["business_id"],
            "label": b["name"],
            "group": b.get("naics4", "biz")
        })
    return {
        "status": "success",
        "corridor": "Central Market",
        "sample_size": len(nodes),
        "nodes": nodes,
        "edges": edges,
        "message": "Specify /api/graph/{business_id} to trace detailed upstream/downstream cascades."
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

