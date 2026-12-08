const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../frontend/index.html');
const rootPath = path.join(__dirname, '../index.html');

let html = fs.readFileSync(filePath, 'utf8');

// 1. Add connection pill in top header
const headerPillTarget = `<div class="hidden sm:flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-slate-300 font-mono">DataSF Socrata Registry: <b>LIVE</b></span>
      </div>`;

const newHeaderPill = `<div class="hidden sm:flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-slate-300 font-mono">DataSF Socrata Registry: <b>LIVE</b></span>
      </div>
      <button onclick="promptAgentApiUrl()" title="Click to change Deployed Agent API URL" class="flex items-center gap-2 bg-blue-950/70 hover:bg-blue-900 px-3 py-1.5 rounded-lg border border-blue-500/50 text-xs transition cursor-pointer shadow-xs">
        <span id="agent-status-dot" class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-blue-200 font-mono">Agent Backend: <b id="agent-status-label" class="text-white">Connected</b></span>
        <i data-lucide="external-link" class="w-3.5 h-3.5 text-blue-300"></i>
      </button>`;

html = html.replace(headerPillTarget, newHeaderPill);

// 2. Define AGENT_API_BASE_URL and promptAgentApiUrl function in script 3
const scriptInsertMarker = '// DYNAMIC OFFICER QA PANEL CONTROLLER (Answers All 7 Questions from Live Data)';

const configCode = `// CONFIGURABLE AGENT BACKEND API BASE URL
    // Can be configured via UI button in top header, localStorage, or hardcoded here:
    let AGENT_API_BASE_URL = localStorage.getItem("AGENT_API_URL") || "";

    function getAgentApiUrl(endpointPath) {
      if (!AGENT_API_BASE_URL) return endpointPath;
      const base = AGENT_API_BASE_URL.replace(/\\/+$/, '');
      const path = endpointPath.startsWith('/') ? endpointPath : '/' + endpointPath;
      return base + path;
    }

    function promptAgentApiUrl() {
      const current = AGENT_API_BASE_URL || window.location.origin;
      const entered = prompt(
        "Enter your Deployed Agent API Base URL:\\n(e.g. https://your-agent.run.app or http://localhost:8000)\\n\\nLeave blank to use current origin (" + window.location.origin + "):",
        AGENT_API_BASE_URL
      );
      if (entered !== null) {
        AGENT_API_BASE_URL = entered.trim();
        localStorage.setItem("AGENT_API_URL", AGENT_API_BASE_URL);
        checkAgentConnection();
        loadOfficerQA(currentApplicant);
      }
    }

    function checkAgentConnection() {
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
    }

    window.addEventListener("DOMContentLoaded", () => {
      checkAgentConnection();
    });

    `;

html = html.replace(scriptInsertMarker, configCode + scriptInsertMarker);

// 3. Update the fetch in loadOfficerQA to use getAgentApiUrl
html = html.replace(
  'fetch("/api/officer-qa?target=" + targetQuery + "&grant=" + grantQuery)',
  'fetch(getAgentApiUrl("/api/officer-qa?target=" + targetQuery + "&grant=" + grantQuery))'
);

fs.writeFileSync(filePath, html, 'utf8');
fs.writeFileSync(rootPath, html, 'utf8');

console.log("Successfully added deployed agent configuration and connection pill!");
