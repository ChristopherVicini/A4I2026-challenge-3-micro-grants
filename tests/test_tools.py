"""
Unit and integration tests for CivicGraph Advisor graph and decision-support tools.
"""
import unittest
from agent.tools.graph_tools import (
    estimate_requested_grant,
    list_businesses,
    trace_downstream_cascade,
    check_upstream_vendors
)
from agent.tools.resilience_tools import (
    audit_demographic_equity,
    optimize_grant_portfolio
)

class TestGraphTools(unittest.TestCase):

    def test_estimate_requested_grant_industry_tiers(self):
        # Food Services (NAICS 722) -> $15,000
        self.assertEqual(estimate_requested_grant("722511"), 15000)
        # Manufacturing (NAICS 31-33) -> $25,000
        self.assertEqual(estimate_requested_grant("311811"), 25000)
        # Construction (NAICS 23) -> $20,000
        self.assertEqual(estimate_requested_grant("238220"), 20000)
        # Retail Trade (NAICS 44-45) -> $10,000
        self.assertEqual(estimate_requested_grant("445110"), 10000)
        # Personal/Other Services (NAICS 811, 812) -> $7,500
        self.assertEqual(estimate_requested_grant("812112"), 7500)
        # Default / Fallback -> $10,000
        self.assertEqual(estimate_requested_grant("999999"), 10000)
        self.assertEqual(estimate_requested_grant(""), 10000)

    def test_audit_demographic_equity(self):
        tract_ids = ["06075012502", "06075017802"]
        res = audit_demographic_equity(tract_ids)
        self.assertEqual(res["status"], "success")
        self.assertIn("tract_audits", res)
        self.assertEqual(len(res["tract_audits"]), 2)
        self.assertIn("poverty_rate", res["tract_audits"][0])

    def test_optimize_grant_portfolio(self):
        candidates = [
            {"name": "Bakery A", "requested_amount": 15000, "cascade": ["biz_2", "biz_3"]},
            {"name": "Hardware B", "requested_amount": 20000, "cascade": ["biz_4"]},
            {"name": "Cafe C", "requested_amount": 10000, "cascade": []}
        ]
        res = optimize_grant_portfolio(budget=40000, candidate_evaluations=candidates)
        self.assertIn("total_budget", res)
        self.assertIn("remaining_reserve", res)
        self.assertIn("allocated_candidates", res)
        self.assertLessEqual(sum([c["requested_amount"] for c in candidates if c["name"] in res["allocated_candidates"]]), 40000)

    def test_list_businesses(self):
        res = list_businesses(limit=5)
        self.assertEqual(res["status"], "success")
        self.assertIn("businesses", res)
        self.assertGreater(len(res["businesses"]), 0)
        biz = res["businesses"][0]
        self.assertIn("business_id", biz)
        self.assertIn("name", biz)

    def test_trace_downstream_cascade(self):
        res = trace_downstream_cascade("1341518-08-231")
        self.assertEqual(res["status"], "success")
        self.assertIn("business_id", res)
        self.assertIn("cascade", res)

    def test_check_upstream_vendors(self):
        res = check_upstream_vendors("1341518-08-231")
        self.assertIn("business_id", res)
        self.assertIn("vendors", res)

if __name__ == "__main__":
    unittest.main()
