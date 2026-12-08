---
name: micro-grants
description: >-
  Decision-support copilot and grant allocation advisor for municipal commercial corridors.
  Triggered directly by the /micro-grants slash command or when evaluating emergency micro-grant
  applicants, running BigQuery Property Graph multi-hop GQL traversals (Supplies, DrawsFootfall),
  checking upstream vendor viability and SBA loan fragility, auditing census tract demographic equity,
  or synthesizing defensible Executive Grant Recommendation Memos.
---

# Micro-Grants Advisor Skill (`/micro-grants`)

The **Micro-Grants Advisor** skill (`/micro-grants`) enables Antigravity to act as a principal economic resilience analyst for municipal grant officers. Rather than allocating scarce relief funds ($50,000 budget) to businesses based merely on isolated distress or simple centrality scores, this skill models commercial corridors as living property graphs to maximize **downstream economic continuity**.

---

## Slash Command & Triggers

### 1. Direct Slash Command
Type `/micro-grants` in the Antigravity chat box:
```text
/micro-grants
/micro-grants evaluate Central Market corridor with $50,000 budget
/micro-grants test
/micro-grants compare biz_hw_01 against biz_gift_02
```

### 2. Semantic Triggers
Activate this skill whenever the user asks to:
- Evaluate, rank, or allocate relief grants among commercial corridor applicants.
- Trace downstream supply or footfall cascades (`-[:Supplies]->{1,3}`, `-[:DrawsFootfall]->`).
- Verify upstream vendor solvency and prevent wasted relief (`<-[:Supplies]-`).
- Compare an intermediary supply hub against an isolated retail leaf node.
- Audit demographic equity and poverty thresholds across census tracts.
- Generate or format an **Executive Grant Recommendation Memo**.
- Test or run the Challenge 3 agent pipeline in Antigravity IDE, CLI (`agy`), or Cloud Shell.

---

## Skill Capabilities & Architecture

| Component | Function | Implementation |
|---|---|---|
| **Downstream Cascade Traversal** | Forward multi-hop graph walk (`{1,3}`) | `agent.tools.graph_tools.trace_downstream_cascade` |
| **Upstream Vendor Viability** | Backward graph audit (`<-[:Supplies]-`) | `agent.tools.graph_tools.check_upstream_vendors` |
| **Fragility Detection** | Ground-truth failure check via SBA records | `agent.tools.graph_tools.CORRIDOR_BENCHMARK_DATA` / BigQuery |
| **Portfolio Optimizer** | Knapsack grant allocation & reserve management | `agent.tools.resilience_tools.optimize_grant_portfolio` |
| **Demographic Equity Audit** | ACS census tract poverty & transit audit | `agent.tools.resilience_tools.audit_demographic_equity` |
| **Memo Synthesizer** | Assembles defensible executive grant memo | `agent.agent.CivicGraphAdvisorAgent` |

---

## Quick Start & Verification

### 1. Run Automated Skill Verification
Validate the entire pipeline in seconds:
```bash
python3 .agents/skills/micro-grants/scripts/verify_skill.py
```

### 2. Run an Evaluation CLI
Run an evaluation with custom budget and candidate parameters:
```bash
# Markdown Grant Memo to stdout:
python3 .agents/skills/micro-grants/scripts/evaluate.py --budget 50000

# JSON payload for data inspection or API integration:
python3 .agents/skills/micro-grants/scripts/evaluate.py --budget 50000 --json-only

# Save output to a specific file:
python3 .agents/skills/micro-grants/scripts/evaluate.py --budget 50000 --output ./memo.md
```

### 3. Launch the API Service
To test with a web UI or external frontend:
```bash
bash .agents/skills/micro-grants/scripts/start_api.sh
# Endpoints available at http://localhost:8000/docs
```

---

## Step-by-Step Procedure for Antigravity

When tasked with analyzing corridor relief or answering a grant officer's query, follow these steps:

### Step 1: Identify Candidates & Corridor Parameters
Determine the commercial corridor (e.g., `Central Market`, `Mission Street`, `Chinatown`) and candidate IDs under consideration:
- Default candidates: `biz_hw_01` (Central City Hardware), `biz_gift_02` (Market Artisan Gifts), `biz_bakery_03` (Golden Gate Bakery).
- See sample data in [sample_candidates.json](./examples/sample_candidates.json).

### Step 2: Execute Bidirectional Graph Analysis
1. **Downstream Cascade:** Run `trace_downstream_cascade(candidate_id, max_hops=3)`.
   - Measure number of downstream hops and dependent businesses.
   - Check if downstream partners carry SBA loan charge-offs (`has_sba_charge_off: True`).
2. **Upstream Vendor Health:** Run `check_upstream_vendors(candidate_id)`.
   - Ensure the applicant's key suppliers are not on the verge of bankruptcy.
   - If upstream suppliers are failing, flag the applicant as high risk for wasted funding.

### Step 3: Optimize Portfolio & Audit Equity
1. Call `optimize_grant_portfolio(budget, evaluations)` to allocate funds.
   - Ensure funds target high-multiplier intermediary hubs rather than low-impact leaf nodes.
   - Maintain a contingency reserve ($10,000–$15,000) for supply shocks.
2. Call `audit_demographic_equity(tract_ids)` to evaluate poverty and transit access in the target census tracts.

### Step 4: Synthesize the Executive Grant Recommendation Memo
Format the output strictly according to the required 5-part structure:
1. **Executive Summary & Strategic Rationale**: Total allocation, contingency reserve, and portfolio strategy.
2. **Downstream Cascade Protected (Multi-Hop Graph Evidence)**: Exact hop-by-hop breakdown with named businesses, intensities, and fragility flags.
3. **Upstream Vendor & Dependency Viability Check**: Status of key suppliers and explicit viability verdict.
4. **Direct Defense Against Runner-Up**: Clear comparison showing why a high-distress leaf node was bypassed in favor of a network hub.
5. **Equity Audit & Data Disclosures**: Honest delineation of measured vs. modeled data and ACS tract metrics.

Review the reference memo in [sample_grant_memo.md](./examples/sample_grant_memo.md).

---

## Detailed References

- [BigQuery GQL Traversal Reference](./references/gql_queries.md): Native GQL syntax, edge directions, and traversal patterns.
- [Methodology & Ground Truth](./references/methodology.md): Technical breakdown of real vs. modeled data and decision heuristics.
