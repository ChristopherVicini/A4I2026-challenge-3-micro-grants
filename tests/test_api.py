"""
Unit tests for CivicGraph Advisor FastAPI endpoints.
"""
import unittest
from fastapi.testclient import TestClient
from agent.api import app

class TestAPIEndpoints(unittest.TestCase):

    def setUp(self):
        self.client = TestClient(app)

    def test_root_serves_html(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("CivicGraph Advisor", response.text)

    def test_health_check(self):
        response = self.client.get("/api/health")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data.get("status"), "online")

    def test_get_businesses(self):
        response = self.client.get("/api/businesses?limit=5")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data.get("status"), "success")
        self.assertIn("businesses", data)
        self.assertGreater(len(data["businesses"]), 0)

    def test_get_graph_overview(self):
        response = self.client.get("/api/graph/")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data.get("status"), "success")
        self.assertIn("nodes", data)

    def test_get_business_graph(self):
        response = self.client.get("/api/graph/biz_1079")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("downstream", data)
        self.assertIn("upstream", data)

if __name__ == "__main__":
    unittest.main()
