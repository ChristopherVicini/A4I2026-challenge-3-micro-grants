"""
Unit tests for CivicGraph Advisor ADK Agent structure and configuration.
"""
import unittest
from agent.agent import CivicGraphAdvisorAgent, root_agent

class TestAgentStructure(unittest.TestCase):

    def test_root_agent_initialized(self):
        self.assertIsNotNone(root_agent)
        self.assertEqual(root_agent.name, "civicgraph_advisor")
        self.assertIn("gemini", root_agent.model.lower())

    def test_root_agent_tools(self):
        tools = root_agent.tools
        self.assertTrue(len(tools) >= 5, "Expected at least 5 tools registered with root_agent")
        tool_names = [getattr(t, "__name__", str(t)) for t in tools]
        self.assertTrue(any("cascade" in name for name in tool_names))
        self.assertTrue(any("equity" in name for name in tool_names))
        self.assertTrue(any("portfolio" in name for name in tool_names))

    def test_advisor_agent_class(self):
        advisor = CivicGraphAdvisorAgent()
        self.assertEqual(advisor.model_name, "gemini-2.5-flash")
        self.assertTrue(callable(advisor.evaluate_corridor_applicants))

if __name__ == "__main__":
    unittest.main()
