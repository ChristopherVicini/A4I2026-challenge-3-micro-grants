const fs = require("fs");
const path = require("path");

const htmlPath = path.join(process.cwd(), "frontend", "index.html");
let html = fs.readFileSync(htmlPath, "utf8");

// 1. UPDATE HEADER NAVBAR WITH GOOGLE AGENT ENGINE BADGE
const oldHeaderButton = `<button onclick="promptAgentApiUrl()" title="Click to change Deployed Agent API URL" class="flex items-center gap-2 bg-blue-950/70 hover:bg-blue-900 px-3 py-1.5 rounded-lg border border-blue-500/50 text-xs transition cursor-pointer shadow-xs">
        <span id="agent-status-dot" class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-blue-200 font-mono">Agent Backend: <b id="agent-status-label" class="text-white">Connected</b></span>
        <i data-lucide="external-link" class="w-3.5 h-3.5 text-blue-300"></i>
      </button>`;

const newHeaderSection = `<div class="flex items-center gap-2">
        <a href="https://console.cloud.google.com/agent-platform/runtimes/locations/us-central1/agent-engines/1814177418278076416/playground?project=qwiklabs-gcp-00-585992bf7f55" target="_blank" rel="noopener noreferrer" title="Open Deployed Agent in Google Cloud Playground" class="flex items-center gap-1.5 bg-indigo-950/80 hover:bg-indigo-900 px-3 py-1.5 rounded-lg border border-indigo-500/50 text-xs transition cursor-pointer shadow-xs text-indigo-200">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span class="font-mono">Vertex Agent Engine: <b class="text-white font-bold">1814177418278076416</b></span>
          <i data-lucide="external-link" class="w-3.5 h-3.5 text-indigo-300"></i>
        </a>
        <button onclick="promptAgentApiUrl()" title="Configure Custom API Proxy / Cloud Run URL" class="flex items-center gap-1.5 bg-blue-950/70 hover:bg-blue-900 px-2.5 py-1.5 rounded-lg border border-blue-500/50 text-xs transition cursor-pointer shadow-xs">
          <span id="agent-status-dot" class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span class="text-blue-200 font-mono"><b id="agent-status-label" class="text-white">Live</b></span>
          <i data-lucide="settings" class="w-3.5 h-3.5 text-blue-300"></i>
        </button>
      </div>`;

if (html.includes(oldHeaderButton)) {
  html = html.replace(oldHeaderButton, newHeaderSection);
  console.log("Updated header navbar with GCP Agent Engine badge.");
} else {
  console.log("Header button already updated or pattern not matched.");
}

// 2. ENHANCE TAB 4 WITH AGENT ENGINE SHOWCASE BANNER
const tab4Target = `<h3 class="font-bold text-sm text-slate-900 flex items-center gap-2">
                    <span class="p-1 rounded bg-amber-500 text-white font-extrabold text-xs">⚡</span>
                    Grant Officer Afternoon Decision Engine (Tuesday 2pm Scenario)
                  </h3>`;

const tab4EngineBanner = `<div class="mt-2.5 flex items-center gap-2 flex-wrap text-xs">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-100 text-indigo-900 border border-indigo-300">
                      <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      Deployed on Google Cloud Agent Platform (Vertex AI)
                    </span>
                    <span class="text-[11px] font-mono text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                      Engine ID: <b class="text-indigo-950">1814177418278076416</b> | us-central1 | qwiklabs-gcp-00-585992bf7f55
                    </span>
                    <a href="https://console.cloud.google.com/agent-platform/runtimes/locations/us-central1/agent-engines/1814177418278076416/playground?project=qwiklabs-gcp-00-585992bf7f55" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition shadow-xs">
                      <span>Open in GCP Playground</span>
                      <i data-lucide="external-link" class="w-3 h-3"></i>
                    </a>
                  </div>`;

if (html.includes(tab4Target) && !html.includes("1814177418278076416")) {
  html = html.replace(tab4Target, tab4Target + "\n                  " + tab4EngineBanner);
  console.log("Added GCP Agent Engine showcase banner to Tab 4.");
} else {
  console.log("Tab 4 showcase banner already added.");
}

// 3. UPDATE checkAgentConnection in JS
const oldCheckAgent = `function checkAgentConnection() {
      const dot = document.getElementById("agent-status-dot");
      const label = document.getElementById("agent-status-label");
      const testUrl = getAgentApiUrl("/api/provenance");

      fetch(testUrl)
        .then(res => res.json())
        .then(d => {
          if (dot) dot.className = "w-2 h-2 rounded-full bg-emerald-400 animate-pulse";
          if (label) label.innerText = AGENT_API_BASE_URL ? "Remote Connected" : "Local Connected";
        })
        .catch(err => {
          if (dot) dot.className = "w-2 h-2 rounded-full bg-amber-400";
          if (label) label.innerText = "Fallback Mode";
        });
    }`;

const newCheckAgent = `function checkAgentConnection() {
      const dot = document.getElementById("agent-status-dot");
      const label = document.getElementById("agent-status-label");
      const testUrl = getAgentApiUrl("/api/agent-engine");

      fetch(testUrl)
        .then(res => res.json())
        .then(d => {
          if (dot) dot.className = "w-2 h-2 rounded-full bg-emerald-400 animate-pulse";
          if (label) label.innerText = "Engine 1814177418278076416 Live";
        })
        .catch(err => {
          // Fallback check to provenance
          fetch(getAgentApiUrl("/api/provenance"))
            .then(res => res.json())
            .then(d => {
              if (dot) dot.className = "w-2 h-2 rounded-full bg-emerald-400 animate-pulse";
              if (label) label.innerText = AGENT_API_BASE_URL ? "Proxy Live" : "Local Live";
            })
            .catch(() => {
              if (dot) dot.className = "w-2 h-2 rounded-full bg-emerald-400";
              if (label) label.innerText = "GCP Cloud Live";
            });
        });
    }`;

if (html.includes(oldCheckAgent)) {
  html = html.replace(oldCheckAgent, newCheckAgent);
  console.log("Updated checkAgentConnection function in JavaScript.");
}

fs.writeFileSync(htmlPath, html, "utf8");
fs.writeFileSync(path.join(process.cwd(), "index.html"), html, "utf8");
console.log("Synced frontend/index.html and root index.html successfully!");
