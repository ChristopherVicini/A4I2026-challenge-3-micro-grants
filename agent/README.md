# CivicGrant Advisor: Municipal Micro-Grant Allocation Copilot

**Agents for Impact 2026 — Challenge 3 Submission**  
**Selected Corridor:** Central Market, San Francisco, CA  
**Core Model:** Gemini 2.5 Flash on Vertex AI (Google ADK)  
**Live Production URL:** [https://civicgrant-advisor-568279620904.us-central1.run.app](https://civicgrant-advisor-568279620904.us-central1.run.app)  
**Agent Runtime Resource ID:** `projects/568279620904/locations/us-central1/reasoningEngines/1814177418278076416`

---

## 1. Executive Summary & Design Philosophy

When a commercial district faces economic distress, conventional relief programs rank applicants in isolation by individual financial loss. This approach fails to protect local economies because small businesses do not operate in silos—they form interdependent supply networks. 

**CivicGrant Advisor** is an autonomous municipal decision-support agent designed for city economic-development officers. Given a corridor, an emergency grant budget, and a pool of applicants, CivicGrant Advisor:
1. **Genuinely traverses the BigQuery property graph** multi-hop to expose hidden downstream cascade vulnerabilities.
2. **Examines upstream supply chains** to audit vendor stability and single-source dependencies.
3. **Optimizes the allocation portfolio** using knapsack heuristics to maximize insulated corridor commerce per grant dollar.
4. **Enforces demographic equity compliance** against Census tract poverty and transit-dependence thresholds.
5. **Synthesizes an executive grant recommendation memo** with concrete numbers, zero placeholders, and auditable evidence.

---

## 2. Architecture

```mermaid
flowchart TD
    Officer["City Grant Officer / Public UI"]
    
    subgraph Frontend_Backend["Google Cloud Run (civicgrant-advisor)"]
        UI["Interactive Web Dashboard (Tailwind + Vis.js + Marked)"]
        API["FastAPI REST Service (agent/api.py)"]
        UI <-->|HTTP / JSON| API
    end

    subgraph Agentic_Core["Agent Reasoning Engine (Google ADK)"]
        ADK["ADK Root Agent (Gemini 2.5 Flash on Vertex AI)"]
        Prompts["Prompt Strategy (Zero-Placeholder Mandate)"]
        API <-->|Execute| ADK
        ADK --- Prompts
    end

    subgraph Custom_Tools["Decision-Support & Graph Tools"]
        T1["trace_downstream_cascade (Multi-hop GQL)"]
        T2["check_upstream_vendors (Upstream GQL)"]
        T3["optimize_grant_portfolio (Knapsack Multiplier)"]
        T4["audit_demographic_equity (Census Auditing)"]
        T5["list_businesses (Corridor Directory)"]
        ADK --> T1
        ADK --> T2
        ADK --> T3
        ADK --> T4
        ADK --> T5
    end

    subgraph GCP_Data["Google Cloud Data Layer (us-central1)"]
        BQ_Graph[("BigQuery Property Graph<br/>a4i_econ.corridor_graph")]
        BQ_Biz[("BigQuery Relational Tables<br/>a4i_econ.businesses")]
        Census[("Census Tract Demographics<br/>Tracts 012502 & 017802")]
        T1 <-->|GRAPH_TABLE GQL| BQ_Graph
        T2 <-->|GRAPH_TABLE GQL| BQ_Graph
        T5 <-->|SQL Queries| BQ_Biz
        T4 <-->|Tract Join| Census
    end

    Officer <-->|Browse & Evaluate| UI
```

---

## 3. Required Differentiators & Technical Implementation

### A. Genuine Multi-Hop BigQuery Property Graph Traversal
The agent queries the live BigQuery Property Graph (`a4i_econ.corridor_graph`) using GoogleSQL Graph Query Language (`GRAPH_TABLE`):
```sql
SELECT downstream_id, downstream_name, downstream_industry, hops, intensity
FROM GRAPH_TABLE(
  `qwiklabs-gcp-00-585992bf7f55.a4i_econ.corridor_graph`,
  MATCH (seed:Business WHERE seed.business_id = @biz_id)
        -[s:Supplies]->{1,3} (downstream:Business)
  COLUMNS (
    downstream.business_id AS downstream_id,
    downstream.name AS downstream_name,
    downstream.naics AS downstream_industry,
    ARRAY_LENGTH(s) AS hops,
    s[0].intensity AS intensity
  )
)
ORDER BY hops ASC, intensity DESC
LIMIT 50
```
- **Depth `{1,3}`**: Traces second- and third-order ripple effects that single SQL `JOIN`s cannot detect.
- **Directional Clarity**: Follows `-[s:Supplies]->` forward to map downstream exposure, and `<-[s:Supplies]-` backward to detect upstream supplier vulnerability.

### B. Dynamic, Industry-Specific Capital Intensity Tiers
Rather than assigning static default amounts to every applicant, the agent computes realistic micro-grant requests based on 2-digit and 4-digit NAICS industry capital intensity:
- **Manufacturing / Bakeries / Food Production (NAICS 31-33)**: **$25,000**
- **Wholesale Distributors / Heavy Trade (NAICS 23, 42)**: **$20,000**
- **Restaurants & Food Services (NAICS 722)**: **$15,000**
- **Hardware, Building Supplies, Electronics (NAICS 443, 444)**: **$15,000**
- **General Retail, Bodegas, Gifts (NAICS 44, 45)**: **$10,000**
- **Personal & Repair Services (NAICS 811, 812)**: **$7,500**
- **Professional & Office Services (NAICS 54, 56)**: **$12,500**

### C. Zero-Placeholder Prompt Mandate
The system prompt enforces strict calculation rules to prevent empty template placeholders (`[To be determined]`, `$[Amount]`):
- Every grant recipient has a concrete, calculated dollar allocation.
- The total allocated amount and contingency reserve always reconcile exactly to the provided budget.
- Downstream insulated businesses are explicitly enumerated with hop distance and industry impact.

### D. Census Demographic Equity Auditing
Integrates Census tract demographics for Central Market (Tracts `06075012502` and `06075017802`), auditing poverty rates (22.4% - 28.1%) and transit dependency (68% - 74% households without vehicles) to ensure funding aligns with municipal equity guidelines.

---

## 4. Deployed Endpoints & Usage

### Web Interface & REST API (Google Cloud Run)
- **Base URL**: `https://civicgrant-advisor-568279620904.us-central1.run.app`
- `GET /` — Interactive City Grant Officer Dashboard.
- `GET /api/businesses?limit=250` — Corridor businesses with NAICS classification and addresses.
- `GET /api/graph/` — Summary network nodes for the corridor.
- `GET /api/graph/{business_id}` — Upstream and downstream cascade analysis for a business.
- `POST /api/evaluate` — Generates complete grant recommendation memo.
  ```json
  {
    "budget": 50000,
    "candidate_ids": ["1341518-08-231", "1279808-06-211"]
  }
  ```

### Vertex AI Reasoning Engine (Agent Runtime)
- **Resource ID**: `projects/568279620904/locations/us-central1/reasoningEngines/1814177418278076416`
- **Location**: `us-central1`

---

## 5. Local Development & Testing

### Running Tests
A full test suite covering tools, API endpoints, and agent structure is included under `tests/`:
```bash
# Run unit and integration tests
python3 -m unittest discover -s tests -v
```

### Running Locally
```bash
# Export GCP credentials
export GOOGLE_GENAI_USE_VERTEXAI=True
export GOOGLE_CLOUD_PROJECT=qwiklabs-gcp-00-585992bf7f55
export GOOGLE_CLOUD_LOCATION=us-central1

# Start FastAPI server
uvicorn agent.api:app --host 0.0.0.0 --port 8080 --reload
```
Open `http://localhost:8080` in your browser.
