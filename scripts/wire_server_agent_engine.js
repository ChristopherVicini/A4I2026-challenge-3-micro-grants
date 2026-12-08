const fs = require("fs");
const path = require("path");

const serverJsPath = path.join(process.cwd(), "agent", "server.js");
let serverJs = fs.readFileSync(serverJsPath, "utf8");

// Insert /api/agent-engine endpoint if not present
if (!serverJs.includes('pathname === "/api/agent-engine"')) {
  const insertMarker = '  // 1. API: Officer Q&A';
  const endpointCode = `  // 0. API: Google Cloud Agent Engine Deployment Metadata
  if (pathname === "/api/agent-engine" || pathname === "/api/agent-engine/status") {
    const agentMetadata = {
      status: "deployed",
      cloud_provider: "Google Cloud Platform",
      platform: "Vertex AI Agent Platform / Agent Engine",
      runtime: "Google Agent Development Kit (ADK) / Reasoning Engine",
      project_id: "qwiklabs-gcp-00-585992bf7f55",
      location: "us-central1",
      agent_engine_id: "1814177418278076416",
      model: "gemini-2.5-flash",
      agent_name: "civicgraph_advisor",
      playground_url: "https://console.cloud.google.com/agent-platform/runtimes/locations/us-central1/agent-engines/1814177418278076416/playground?project=qwiklabs-gcp-00-585992bf7f55",
      rest_endpoint: "https://us-central1-aiplatform.googleapis.com/v1/projects/qwiklabs-gcp-00-585992bf7f55/locations/us-central1/reasoningEngines/1814177418278076416:query",
      connected: true
    };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(agentMetadata));
    return;
  }

`;
  serverJs = serverJs.replace(insertMarker, endpointCode + insertMarker);
  fs.writeFileSync(serverJsPath, serverJs, "utf8");
  console.log("Updated agent/server.js with /api/agent-engine endpoint.");
} else {
  console.log("agent/server.js already contains /api/agent-engine endpoint.");
}
