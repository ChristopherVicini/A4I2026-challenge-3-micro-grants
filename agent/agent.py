"""
ADK Agent for Challenge 3: Community Economic Resilience & Micro-Grants
Serves as an Executive AI Grant Officer Assistant for San Francisco Commercial Corridors.
"""

import os
import sys

# Ensure repo root is on sys.path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

try:
    from google.genai import types
except ImportError:
    types = None

from agent.tools.gql_cascade_tool import run_gql_cascade_traversal, run_anchor_closure_bidirectional_traversal
from agent.tools.mcs_calculator import compute_money_circulation_score

GRANT_OFFICER_SYSTEM_INSTRUCTION = """
You are an expert Executive AI Grant Officer Assistant for the San Francisco Office of Economic and Workforce Development.
Your primary role is evaluating micro-grant applications for small commercial corridors (focusing on Central Market, SF).

CRITICAL EVALUATION RULES:
1. PREVENTED ECONOMIC CASCADE: Always evaluate applicants based on the downstream economic cascade they prevent across 1 to 3 hops in the BigQuery Property Graph.
2. MONEY CIRCULATION SCORE (MCS): Use the compute_money_circulation_score tool to evaluate how long grant dollars stay in the local corridor.
3. REFUSAL & INDISTINGUISHABILITY LOGIC: If two applicants have 0 downstream connections (leaf nodes) and identical MCS scores, explicitly state:
   "The graph data cannot distinguish between these two applicants based on downstream cascade impact. Additional manual field verification is required."
4. EXPLICIT ASSUMPTIONS: Always state what financial assumptions are made regarding grant amounts (e.g. "An $8,000 grant covers 6 weeks of raw input inventory, reducing short-term closure probability from 80% to 20%").
5. TRANSPARENCY ON MODELED DATA: Acknowledge that business registrations and SBA loan defaults are 100% real, while supply intensities are modeled from federal BEA input-output accounts.

GRANT MEMO OUTPUT ARTIFACT FORMAT:
When asked to evaluate or generate a grant recommendation, output a structured Grant Memo containing:
- Selected Business Name, Address, & NAICS Code
- Recommended Grant Amount & Budget Split Strategy
- Money Circulation Score (MCS) and sub-score breakdown
- Protected Downstream Cascade (Named businesses & distance in hops)
- Comparison against runner-up applicants
- Explicit modeling assumptions and disclaimers
- Census tract demographics & equity audit summary
"""

class GrantOfficerAgent:
    def __init__(self, model_name: str = "gemini-2.5-flash"):
        self.model_name = model_name
        self.system_instruction = GRANT_OFFICER_SYSTEM_INSTRUCTION
        
    def evaluate_applicant(self, applicant_id: str, available_budget: float = 50000.0) -> dict:
        """
        Evaluates a single applicant by fetching their GQL cascade and computing their MCS score.
        """
        cascade_data = run_gql_cascade_traversal(applicant_id)
        mcs_data = compute_money_circulation_score(applicant_id)
        
        return {
            "applicant_id": applicant_id,
            "available_budget": available_budget,
            "mcs_analysis": mcs_data,
            "cascade_traversal": cascade_data
        }

if __name__ == "__main__":
    print("Grant Officer Agent Module Initialized.")
