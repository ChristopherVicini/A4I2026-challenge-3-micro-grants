/**
 * Node.js Command Center Server for A4I 2026 Challenge 3
 * Runs out-of-the-box on Windows / Mac / Linux with zero dependencies.
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");
const { OfficerQAEngine } = require("./tools/officer_qa_engine");
const qaEngine = new OfficerQAEngine();

const PORT = 8000;
const BASE_DIR = path.join(__dirname, "..");
const FRONTEND_DIR = path.join(BASE_DIR, "frontend");
const DATA_DIR = path.join(BASE_DIR, "data");

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // 0. API: Google Cloud Agent Engine Deployment Metadata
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

  // 1. API: Officer Q&A
  if (pathname === "/api/officer-qa") {
    const q = parsedUrl.query.q || "all";
    const target = parsedUrl.query.target || null;
    const budget = parseFloat(parsedUrl.query.budget || "50000");
    const grant = parseFloat(parsedUrl.query.grant || "25000");
    const candidateA = parsedUrl.query.candidateA || null;
    const candidateB = parsedUrl.query.candidateB || null;

    let result = {};
    if (q === "1") {
      result = qaEngine.answerQ1_WorstDamage(target);
    } else if (q === "2") {
      result = qaEngine.answerQ2_CompareCandidates(candidateA || target, candidateB);
    } else if (q === "3") {
      result = qaEngine.answerQ3_DownstreamFragility(target);
    } else if (q === "4") {
      result = qaEngine.answerQ4_UnawareFarEnd(target);
    } else if (q === "5") {
      result = qaEngine.answerQ5_GrantImpactAnalysis(grant, target);
    } else if (q === "6") {
      result = qaEngine.answerQ6_DemographicsAndEquity(target);
    } else if (q === "7") {
      result = qaEngine.answerQ7_GenerateGrantMemo(target, budget, grant);
    } else {
      result = qaEngine.answerAllOfficerQuestions(target, budget);
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "success", query: q, data: result }));
    return;
  }

  // 1b. API: Specific Business Graph Traversal Snapshot (e.g. 1373515-10-241)
  if (pathname === "/api/graph" || pathname.startsWith("/api/graph/")) {
    let bizId = parsedUrl.query.id || "1373515-10-241";
    if (pathname.startsWith("/api/graph/") && pathname.length > 11) {
      bizId = pathname.substring(11);
    }

    // Try finding specific graph snapshot file
    const specificGraphFile = path.join(DATA_DIR, `${bizId}_Graph.json`);
    const defaultGraphFile = path.join(DATA_DIR, "1373515-10-241_Graph.json");

    if (fs.existsSync(specificGraphFile)) {
      const graphData = JSON.parse(fs.readFileSync(specificGraphFile, "utf8"));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "success", business_id: bizId, data: graphData }));
      return;
    } else if (fs.existsSync(defaultGraphFile)) {
      const graphData = JSON.parse(fs.readFileSync(defaultGraphFile, "utf8"));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "success", business_id: bizId, fallback: "1373515-10-241", data: graphData }));
      return;
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "error", message: `Graph data for ${bizId} not found.` }));
      return;
    }
  }

  // 1c. API: Data Provenance & Real vs Modeled Split
  if (pathname === "/api/provenance" || pathname === "/api/data-provenance") {
    const provenanceData = {
      status: "success",
      corridor: "Central Market, San Francisco",
      source_of_truth: {
        businesses_total: 233,
        source: "SF Open Data Registered Business Locations (LEHD / Census Tract 176.01, 176.02, 178.02)"
      },
      provenance_table: [
        {
          edge_table: "supplies",
          label: "Supplies",
          direction: "Business (supplier_id) → Business (buyer_id)",
          real_vs_modeled: "Rates = Real (BEA), Pairings = Modeled",
          real_status: "HYBRID_MODELED",
          badge_color: "amber",
          methodology: "BEA measures how much industry B buys from industry A per dollar of output (intensity >= 0.005). The notebook pairs actual corridor businesses within <= 1,200 m, drops top-10% ubiquitous supplier industries (like accounting/ads), and keeps the top 5 suppliers per buyer."
        },
        {
          edge_table: "draws_footfall_from",
          label: "DrawsFootfall",
          direction: "Employer (block_id) → Business (business_id)",
          real_vs_modeled: "Job counts = Real (LEHD), Pairings = Modeled",
          real_status: "HYBRID_MODELED",
          badge_color: "purple",
          methodology: "Takes a block's real worker count (jobs) and divides it equally (worker_share) across consumer-facing businesses (retail 44-45, arts 71, food 72, services 81) within <= 500 m (~5-min walk)."
        },
        {
          edge_table: "borrowed_from",
          label: "borrowed_from (Usually joined in SQL, or optional edge)",
          direction: "Business (business_id) → Bank (bank_name)",
          real_vs_modeled: "100% Real (SBA 7(a) FOIA)",
          real_status: "100% REAL",
          badge_color: "emerald",
          methodology: "Actual federal loan records naming the borrowing business, lending bank_name, gross_approval, and charged_off (BOOL — real business failures). Sparse (only a few matches per corridor), and since there is no separate banks node table by default, it's easiest to join onto businesses by business_id as a real fragility/ground-truth signal."
        }
      ]
    };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(provenanceData));
    return;
  }

  // 1d. API: Real Central Market Businesses (supports businesses.json and fallback)
  if (pathname === "/api/businesses") {
    const primaryBizFile = path.join(DATA_DIR, "businesses.json");
    const fallbackBizFile = path.join(DATA_DIR, "central_market_real_businesses.json");

    if (fs.existsSync(primaryBizFile)) {
      const raw = JSON.parse(fs.readFileSync(primaryBizFile, "utf8"));
      const bizList = Array.isArray(raw) ? raw : (raw.businesses || []);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        status: "success",
        source: raw.source || "BigQuery Live (a4i_econ.businesses)",
        count: bizList.length,
        businesses: bizList
      }));
    } else if (fs.existsSync(fallbackBizFile)) {
      const data = JSON.parse(fs.readFileSync(fallbackBizFile, "utf8"));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "success", count: data.length, businesses: data }));
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "error", message: "Businesses dataset not found." }));
    }
    return;
  }

  // 2. API: Modeled Supply Edges
  if (pathname === "/api/supplies") {
    const supFile = path.join(DATA_DIR, "central_market_real_supplies.json");
    if (fs.existsSync(supFile)) {
      const data = JSON.parse(fs.readFileSync(supFile, "utf8"));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "success", count: data.length, edges: data }));
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "error", message: "Supplies dataset not found." }));
    }
    return;
  }

  // 3. API: Evaluate Applicant (MCS + GQL Cascade)
  if (pathname === "/api/evaluate") {
    const target = parsedUrl.query.id || "Cumaica Coffee";
    const bizFile = path.join(DATA_DIR, "central_market_real_businesses.json");
    const supFile = path.join(DATA_DIR, "central_market_real_supplies.json");

    if (fs.existsSync(bizFile) && fs.existsSync(supFile)) {
      const businesses = JSON.parse(fs.readFileSync(bizFile, "utf8"));
      const supplies = JSON.parse(fs.readFileSync(supFile, "utf8"));

      const biz = businesses.find(b => b.name.toLowerCase().includes(target.toLowerCase()) || b.business_id === target) || {
        business_id: "CUSTOM",
        name: target,
        naics4: "7225",
        address: "Market St, San Francisco, CA"
      };

      const outEdges = supplies.filter(s => s.supplier_id === biz.business_id);
      const intensity = outEdges.reduce((sum, e) => sum + e.intensity, 0);
      const directBuyers = outEdges.length;

      // MCS Formula
      const s_retain = Math.min(100, intensity * 350 + (outEdges.length ? 30 : 10));
      const c_cascade = Math.min(100, directBuyers * 3.5 + (directBuyers > 0 ? 15 : 5));
      const f_anchor = Math.min(100, 50 + directBuyers * 1.5);
      const e_equity = 82.5; // Central Market 22.4% poverty rate baseline

      const mcs = (0.35 * s_retain) + (0.25 * c_cascade) + (0.20 * f_anchor) + (0.20 * e_equity);

      const response = {
        status: "success",
        applicant: biz,
        mcsScore: Math.round(mcs * 10) / 10,
        subScores: {
          local_supply_retention: Math.round(s_retain * 10) / 10,
          cascade_multiplier: Math.round(c_cascade * 10) / 10,
          footfall_anchor: Math.round(f_anchor * 10) / 10,
          census_equity: e_equity
        },
        cascadeCount: directBuyers,
        outEdges: outEdges.slice(0, 15)
      };

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(response));
    } else {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "error", message: "Data files missing." }));
    }
    return;
  }

  // 4. API: Verify Supplier Edge (Human-in-the-loop audit)
  if (pathname === "/api/verify-supplier" && req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      try {
        const payload = JSON.parse(body);
        const verifiedPath = path.join(DATA_DIR, "verified_supplier_edges.json");
        let existing = [];
        if (fs.existsSync(verifiedPath)) {
          existing = JSON.parse(fs.readFileSync(verifiedPath, "utf8"));
        }
        existing.push(payload);
        fs.writeFileSync(verifiedPath, JSON.stringify(existing, null, 2));

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ status: "success", message: "Verified supplier recorded.", edge: payload }));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ status: "error", message: err.message }));
      }
    });
    return;
  }

  // Static File Serving (frontend/index.html)
  let filePath = path.join(FRONTEND_DIR, pathname === "/" ? "index.html" : pathname);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(FRONTEND_DIR, "index.html");
  }

  const ext = path.extname(filePath);
  const mimeTypes = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpeg"
  };

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end(`Error loading file: ${err}`);
    } else {
      res.writeHead(200, { "Content-Type": mimeTypes[ext] || "text/plain" });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Corridor Resilience Command Center running at http://localhost:${PORT}`);
  console.log(`📡 SF Open Data & BigQuery Graph GQL APIs ready`);
});
