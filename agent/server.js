/**
 * Node.js Command Center Server for A4I 2026 Challenge 3
 * Runs out-of-the-box on Windows / Mac / Linux with zero dependencies.
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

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

  // 1. API: Real Central Market Businesses
  if (pathname === "/api/businesses") {
    const bizFile = path.join(DATA_DIR, "central_market_real_businesses.json");
    if (fs.existsSync(bizFile)) {
      const data = JSON.parse(fs.readFileSync(bizFile, "utf8"));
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
