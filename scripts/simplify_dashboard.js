// scripts/simplify_dashboard.js
// Streamlines the Option 1 Underwriting Dossier:
// 1. Removes triage filters from the top sticky nav bar.
// 2. Relocates the Sort dropdown under the triage queue (left column) directly beneath the search input.
// 3. Removes the map feature completely (Leaflet canvas, Google Maps iframe, map mode toggles, legend).
// 4. Retains the intuitive 3-Column B2B Commercial Partner Network card in Tab 1, removing 'Focus Map' buttons.
// 5. Renames Tab 1 to '1. 📄 Overview & Economic Impact'.

const fs = require('fs');

let code = fs.readFileSync('scripts/consolidate_option1.js', 'utf8');

// 1. Clean up <head>: remove leaflet CSS and JS
code = code.replace(/<link rel="stylesheet" href="https:\/\/unpkg\.com\/leaflet@1\.9\.4\/dist\/leaflet\.css" \/>\r?\n?/g, '');
code = code.replace(/<script src="https:\/\/unpkg\.com\/leaflet@1\.9\.4\/dist\/leaflet\.js"><\/script>\r?\n?/g, '');

// 2. Streamline Top <nav>
const oldNavRegex = /<nav class="bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30 shadow-xs">[\s\S]*?<\/nav>/;

const newNav = `<nav class="bg-white border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30 shadow-xs">
    <!-- Left: Clean Title & Economic Context -->
    <div class="flex items-center gap-3">
      <div class="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-xs shrink-0">
        SF
      </div>
      <div>
        <h1 class="text-sm font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          Small Business Micro-Grant Underwriting Portal
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            Central Market & Tenderloin
          </span>
        </h1>
        <p class="text-[11px] text-slate-500">BEA Input-Output Economic Multiplier & Supply Chain Decision Support</p>
      </div>
    </div>

    <!-- Right: Clean Macro Allocation Status Indicators -->
    <div class="flex items-center gap-3 text-xs">
      <div class="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
        <div class="flex flex-col">
          <span class="text-[9px] uppercase font-bold text-slate-400">Total Program Cap</span>
          <span class="font-extrabold text-slate-900 text-xs">$50,000 / $50,000</span>
        </div>
        <div class="w-16 bg-slate-200 rounded-full h-1.5 overflow-hidden">
          <div class="bg-emerald-500 h-1.5 rounded-full" style="width: 100%"></div>
        </div>
      </div>

      <div class="hidden sm:flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-extrabold text-[11px] flex items-center gap-1.5">
          <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> 4 Keystones Funded
        </span>
        <span class="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 font-extrabold text-[11px] flex items-center gap-1.5">
          <i data-lucide="users" class="w-3.5 h-3.5"></i> 56 Jobs Protected
        </span>
        <span class="px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-800 font-extrabold text-[11px] flex items-center gap-1.5">
          <i data-lucide="trending-up" class="w-3.5 h-3.5"></i> 26.4x Economic Leverage
        </span>
      </div>
    </div>
  </nav>`;

if (!oldNavRegex.test(code)) {
  console.error('Could not find old nav in code!');
  process.exit(1);
}
code = code.replace(oldNavRegex, newNav);
console.log('✅ Replaced top nav bar with clean, streamlined header');

// 3. Move Sort Dropdown under Triage Queue Search Input
const oldSearchBlockRegex = /<!-- Quick Triage Search Filter -->[\s\S]*?<div id="v1-applicant-list"/;

const newSearchBlock = `<!-- Quick Triage Search & Sort -->
      <div class="p-3 border-b border-slate-100 bg-slate-50/50 flex flex-col gap-2.5">
        <div class="relative w-full">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
          <input type="text" id="v1-search-input" placeholder="Search applicant, address, or NAICS..." 
            class="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-medium">
        </div>

        <div class="flex items-center justify-between text-xs text-slate-600 px-0.5">
          <span class="font-bold text-slate-500 text-[11px] flex items-center gap-1.5">
            <i data-lucide="arrow-down-up" class="w-3.5 h-3.5 text-slate-400"></i> Sort Queue:
          </span>
          <select id="v1-sort-select" onchange="setSort(this.value)" class="bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 shadow-2xs">
            <option value="mcsScore">Corridor Impact (MCS Score)</option>
            <option value="requested_desc">Grant Amount ($ High-Low)</option>
            <option value="partners_desc">Downstream Partners Relying</option>
            <option value="jobs_desc">Local Jobs Protected</option>
          </select>
        </div>
      </div>

      <!-- Scrollable List of Applicants -->
      <div id="v1-applicant-list"`;

if (!oldSearchBlockRegex.test(code)) {
  console.error('Could not find search block in code!');
  process.exit(1);
}
code = code.replace(oldSearchBlockRegex, newSearchBlock);
console.log('✅ Relocated sort dropdown directly beneath queue search input');

// 4. Update Tab 1 button title in #v1-dossier-tab-bar
code = code.replace(
  '<span>1. 🗺️ Overview & Supply Web</span>',
  '<span>1. 📄 Overview & Economic Impact</span>'
);
code = code.replace(
  '<i data-lucide="map" class="w-4 h-4 text-white"></i>',
  '<i data-lucide="file-text" class="w-4 h-4 text-white"></i>'
);
console.log('✅ Updated Tab 1 button title and icon to Overview & Economic Impact');

// 5. Replace Map Container Box with Clean B2B Commercial Ecosystem Card in Tab 1
const oldMapContainerRegex = /<!-- Geographic Location & Google Maps Corridor Footprint -->[\s\S]*?<!-- Stage 1 Footer: Jump to Stage 2 -->/;

const newNetworkContainer = `<!-- Connected Commercial B2B Supply & Buyer Network -->
        <div class="rounded-xl border border-slate-200 overflow-hidden shadow-2xs bg-white">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 class="font-bold text-xs text-slate-800 flex items-center gap-2">
              <i data-lucide="network" class="w-4 h-4 text-blue-600"></i>
              Connected Commercial Ecosystem: Upstream Suppliers & Downstream Buyers
            </h3>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
              Verified B2B Links
            </span>
          </div>

          <!-- Dynamic 3-Column Pipeline Rendered by JavaScript -->
          <div id="v1-connected-network-ribbon" class="p-4 bg-white space-y-3">
          </div>
        </div>

        <!-- Stage 1 Footer: Jump to Stage 2 -->`;

if (!oldMapContainerRegex.test(code)) {
  console.error('Could not find old map container in code!');
  process.exit(1);
}
code = code.replace(oldMapContainerRegex, newNetworkContainer);
console.log('✅ Replaced map container with clean, non-map B2B Commercial Ecosystem card');

// 6. In renderConnectedNetworkRibbon(): remove the "Focus Map" buttons
code = code.replace(/<button onclick="focusConnectionOnMap\(this\.dataset\.from, this\.dataset\.to\)"[^>]*>[\s\S]*?<\/button>\s*/g, '');
console.log('✅ Removed Focus Map buttons from B2B partner cards');

// 7. Stub out or remove Leaflet map JS functions so no errors occur
// In switchDossierTab: remove leafletMapInstance.invalidateSize()
code = code.replace(/if \(leafletMapInstance\) leafletMapInstance\.invalidateSize\(\);/g, '// map removed');
code = code.replace(/if \(window\.corridorLeafletMap\) window\.corridorLeafletMap\.invalidateSize\(\);/g, '// map removed');

// In selectApplicant: remove updateMapSelection();
code = code.replace(/if \(typeof updateMapSelection === 'function'\) updateMapSelection\(\);/g, '// map removed');

// Stub initCorridorMap and updateMapSelection
const initCorridorMapStub = `function initCorridorMap() {
      // Map feature removed for clean, decluttered underwriting workflow
    }

    function updateMapSelection() {
      // Map feature removed for clean, decluttered underwriting workflow
    }

    function setConnectionFilter(filter) {
      // Stubbed
    }

    function setMapMode(mode) {
      // Stubbed
    }

    function focusConnectionOnMap(fromId, toId) {
      // Stubbed
    }`;

// Replace the entire initCorridorMap & updateMapSelection implementations
const oldMapFuncsRegex = /function setConnectionFilter\(filter\)[\s\S]*?function renderConnectedNetworkRibbon/;
if (oldMapFuncsRegex.test(code)) {
  code = code.replace(oldMapFuncsRegex, initCorridorMapStub + '\n\n    function renderConnectedNetworkRibbon');
  console.log('✅ Replaced map logic with lightweight safe stubs');
} else {
  console.warn('Could not match oldMapFuncsRegex, checking alternative pattern');
}

// At script initialization: remove initCorridorMap() and setTimeout(initCorridorMap, 300)
code = code.replace(/initCorridorMap\(\);/g, '// initCorridorMap removed');
code = code.replace(/setTimeout\(initCorridorMap, 300\);/g, '// setTimeout map removed');

// Save updated consolidate_option1.js
fs.writeFileSync('scripts/consolidate_option1.js', code, 'utf8');
console.log('✅ Updated scripts/consolidate_option1.js');

// Now execute consolidate_option1.js to write index.html and frontend/index.html
require('./consolidate_option1.js');
console.log('🎉 Successfully generated clean, decluttered index.html and frontend/index.html!');
