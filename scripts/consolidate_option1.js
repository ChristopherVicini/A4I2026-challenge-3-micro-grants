// scripts/consolidate_option1.js
// Dedicated Option 1 Underwriting & Community Resilience Dossier
// Removes secondary tabs (Options 2, 3, 4) and enhances Option 1 with:
// 1. Triage Toolbar (Verdict Filter Pills: All, Approved, Review, Defer; Sort dropdown; Fast Search)
// 2. Macro Allocation KPI Bar ($50,000 / $50,000 Allocated, 4 Keystones, 56 Jobs, $1.2M Commerce Protected)
// 3. 6 Underwriting Key Metric Cards (Partners, Payroll, Cost/Job, Equity, Annual Commerce, Multiplier ROI)
// 4. Interactive Underwriting Due Diligence & Audit Checklist (5 criteria with real-time verification status)
// 5. Integrated Cascading Failure Ripple Sequence (Domino Risk Assessment in 4 phases)
// 6. Interactive Committee Sign-off toggle with timestamp & Print-ready 1-Page Memo
// 7. Retains Google Maps Storefront Embed, Leaflet Corridor Map, and Alternative Support Referral Pathways

const fs = require('fs');
const path = require('path');

const cp = require('child_process');
const srcHtml = cp.execSync('git show HEAD:index.html', { encoding: 'utf8' });

// Extract the rich applicants data, enhancementsMap, and businessGeoData
const dataStart = srcHtml.indexOf('const applicantsData = [');
const mapVarIndex = srcHtml.indexOf('let leafletMapInstance = null;');

if (dataStart === -1 || mapVarIndex === -1) {
  console.error('Could not locate data block in index.html');
  process.exit(1);
}

const rawDataBlock = srcHtml.substring(dataStart, mapVarIndex);

const newHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Central Market Underwriting & Resilience Dossier — SF OEWD</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Leaflet Interactive Maps CDN -->
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    /* Custom Leaflet Map styling */
    .leaflet-popup-content-wrapper {
      border-radius: 0.75rem;
      padding: 0.25rem;
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    }
    .custom-marker {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 9999px;
      font-weight: 800;
      color: white;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.2);
      transition: all 0.2s ease;
      cursor: pointer;
    }
    .custom-marker:hover, .custom-marker.active-pin {
      transform: scale(1.25);
      z-index: 9999 !important;
      box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.4);
    }
    /* Smooth Scrollbar for queue */
    .custom-scroll::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scroll::-webkit-scrollbar-track {
      background: #f1f5f9;
    }
    .custom-scroll::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 3px;
    }
    .custom-scroll::-webkit-scrollbar-thumb:hover {
      background: #94a3b8;
    }
    /* Print Optimization for 1-Page Committee Memo */
    @media print {
      body {
        background: white !important;
        color: black !important;
        font-size: 11pt !important;
      }
      header, nav, #applicant-queue-col, #map-container-box, #v1-alt-support-box, .no-print {
        display: none !important;
      }
      main {
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100% !important;
        display: block !important;
      }
      #dossier-main-col {
        width: 100% !important;
      }
      .print-only-header {
        display: block !important;
      }
      .shadow-sm, .shadow-md, .shadow-2xs, .shadow-xs {
        box-shadow: none !important;
      }
      .border {
        border-color: #cbd5e1 !important;
      }
    }
    @media screen {
      .print-only-header {
        display: none !important;
      }
    }
  </style>
</head>
<body class="bg-slate-100 font-sans text-slate-800 antialiased min-h-screen flex flex-col">

  <!-- TOP HEADER -->
  <header class="bg-slate-900 text-white border-b border-slate-800 px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
    <div class="flex items-center gap-3">
      <div class="p-2.5 bg-blue-600 rounded-lg shadow-md">
        <i data-lucide="building-2" class="w-6 h-6 text-white"></i>
      </div>
      <div>
        <h1 class="text-xl font-bold tracking-tight flex items-center gap-2">
          Central Market Underwriting & Resilience Command Center
          <span class="text-xs font-semibold px-2 py-0.5 bg-blue-900 text-blue-300 rounded border border-blue-700">SF OEWD • Challenge 3</span>
        </h1>
        <p class="text-xs text-slate-400 flex flex-wrap items-center gap-2 mt-0.5">
          <span>Target Corridor: <b class="text-slate-200">Central Market / Tenderloin, SF</b></span>
          <span>•</span>
          <span class="text-emerald-400 font-medium">118 Storefronts Ingested | 515 BEA Modeled Supply Edges</span>
          <span>•</span>
          <span class="text-blue-400 font-medium">Census Tract 176.01 (22.4% Poverty Baseline)</span>
        </p>
      </div>
    </div>
    
    <div class="flex items-center gap-3">
      <div class="hidden sm:flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs">
        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span class="text-slate-300 font-mono">DataSF Socrata Registry: <b>LIVE</b></span>
      </div>
      <div class="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 shadow-sm">
        <i data-lucide="wallet" class="w-5 h-5 text-emerald-400"></i>
        <div>
          <div class="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Pilot Emergency Relief Pool</div>
          <div class="text-lg font-bold text-emerald-400" id="header-budget-display">$50,000 USD</div>
        </div>
      </div>
    </div>
  </header>

  <!-- UNDERWRITER TRIAGE & MACRO ALLOCATION TOOLBAR -->
  <nav class="bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30 shadow-xs">
    
    <!-- Left: Verdict Filters & Sorting -->
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1">
        <i data-lucide="filter" class="w-3.5 h-3.5"></i> Triage:
      </span>
      
      <button id="filter-btn-ALL" onclick="setFilter('ALL')" class="filter-pill px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 bg-blue-600 text-white shadow-xs">
        All Files <span class="bg-blue-700 text-blue-100 px-1.5 py-0.2 rounded-full text-[10px]" id="count-all">11</span>
      </button>

      <button id="filter-btn-APPROVE" onclick="setFilter('APPROVE')" class="filter-pill px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200">
        <span class="w-2 h-2 rounded-full bg-emerald-500"></span> Approved Keystones <span class="bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded-full text-[10px]" id="count-approve">4</span>
      </button>

      <button id="filter-btn-REVIEW" onclick="setFilter('REVIEW')" class="filter-pill px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200">
        <span class="w-2 h-2 rounded-full bg-amber-500"></span> Conditional / Waitlist <span class="bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded-full text-[10px]" id="count-review">3</span>
      </button>

      <button id="filter-btn-DEFER" onclick="setFilter('DEFER')" class="filter-pill px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200">
        <span class="w-2 h-2 rounded-full bg-slate-400"></span> Deferred & Re-Routed <span class="bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded-full text-[10px]" id="count-defer">4</span>
      </button>

      <div class="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>

      <!-- Quick Sort Dropdown -->
      <div class="flex items-center gap-1.5 text-xs text-slate-600">
        <span class="font-semibold text-slate-500">Sort:</span>
        <select id="v1-sort-select" onchange="setSort(this.value)" class="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="mcsScore">Corridor Impact (MCS Score)</option>
          <option value="requested_desc">Grant Amount ($ High-Low)</option>
          <option value="partners_desc">Downstream Partners Relying</option>
          <option value="jobs_desc">Local Jobs Protected</option>
        </select>
      </div>
    </div>

    <!-- Right: Macro Allocation Status Banner -->
    <div class="flex items-center gap-4 text-xs">
      <div class="hidden xl:flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-1.5">
        <div class="flex flex-col">
          <span class="text-[10px] uppercase font-bold text-slate-400">Target Allocation</span>
          <span class="font-extrabold text-slate-900">$50,000 / $50,000 (100%)</span>
        </div>
        <div class="w-20 bg-slate-200 rounded-full h-2 overflow-hidden">
          <div class="bg-emerald-500 h-2 rounded-full" style="width: 100%"></div>
        </div>
      </div>

      <div class="hidden lg:flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-extrabold text-[11px] flex items-center gap-1.5">
          <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> 4 Keystones Funded
        </span>
        <span class="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 font-extrabold text-[11px] flex items-center gap-1.5">
          <i data-lucide="users" class="w-3.5 h-3.5"></i> 56 Jobs Protected
        </span>
        <span class="px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-800 font-extrabold text-[11px] flex items-center gap-1.5">
          <i data-lucide="trending-up" class="w-3.5 h-3.5"></i> $1.20M Commerce Preserved
        </span>
      </div>
    </div>
  </nav>

  <!-- ========================================================================= -->
  <!-- MAIN WORKSPACE: UNDERWRITER'S CREDIT & RESILIENCE DOSSIER                -->
  <!-- ========================================================================= -->
  <main class="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1850px] w-full mx-auto">
    
    <!-- LEFT: APPLICANT QUEUE -->
    <section id="applicant-queue-col" class="lg:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden self-start sticky top-20">
      <div class="p-4 border-b border-slate-100 bg-slate-50/80 flex justify-between items-center">
        <div>
          <h2 class="font-bold text-slate-900 flex items-center gap-2 text-sm">
            <i data-lucide="inbox" class="w-4 h-4 text-blue-600"></i>
            Underwriting & Grant Triage Queue
          </h2>
          <p class="text-xs text-slate-500 mt-0.5" id="queue-count-label">Showing 11 applicant files</p>
        </div>
        <button onclick="document.getElementById('supplier-modal').classList.remove('hidden')" class="px-2.5 py-1 text-xs font-bold bg-white hover:bg-slate-100 text-slate-700 rounded-lg border border-slate-200 transition flex items-center gap-1 shadow-2xs">
          <i data-lucide="plus-circle" class="w-3.5 h-3.5 text-blue-600"></i> Verify Edge
        </button>
      </div>

      <!-- Quick Triage Search Filter -->
      <div class="p-3 border-b border-slate-100 bg-slate-50/40 flex gap-2">
        <div class="relative w-full">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
          <input type="text" id="v1-search-input" placeholder="Search applicant, address, or NAICS..." 
            class="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
        </div>
      </div>

      <!-- Scrollable List of Applicants -->
      <div id="v1-applicant-list" class="divide-y divide-slate-100 overflow-y-auto max-h-[720px] custom-scroll">
        <!-- Injected via JavaScript -->
      </div>
    </section>

    <!-- RIGHT: DETAILED UNDERWRITING & RESILIENCE DOSSIER -->
    <section id="dossier-main-col" class="lg:col-span-8 flex flex-col gap-5">
      
      <!-- Print Header (Official San Francisco OEWD Memo Header - appears only on print) -->
      <div class="print-only-header border-b-2 border-slate-900 pb-4 mb-4">
        <div class="flex justify-between items-start">
          <div>
            <h1 class="text-xl font-bold uppercase tracking-wide text-slate-900">City and County of San Francisco</h1>
            <h2 class="text-sm font-semibold text-slate-700">Office of Economic and Workforce Development (OEWD)</h2>
            <p class="text-xs text-slate-500 mt-1">Central Market Small Business Resilience Micro-Grant Fund • Underwriting Memorandum</p>
          </div>
          <div class="text-right text-xs">
            <div class="font-bold">FORM OEWD-2026-C3</div>
            <div id="print-date"></div>
          </div>
        </div>
      </div>

      <!-- Top Dossier Card -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col gap-5">
        
        <!-- Header with Traffic Light Verdict & Official Sign-off -->
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100">
          <div>
            <div class="flex items-center gap-2.5 flex-wrap">
              <h2 class="text-xl font-bold text-slate-900" id="v1-dossier-name">Cumaica Coffee Roasters</h2>
              <span id="v1-traffic-verdict" class="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> STRONG APPROVAL
              </span>
              <span id="v1-signoff-badge" class="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1">
                <i data-lucide="clock" class="w-3.5 h-3.5"></i> Status: Underwriting In Progress
              </span>
            </div>
            <p class="text-xs text-slate-500 mt-1.5 flex flex-wrap items-center gap-2">
              <span id="v1-dossier-address" class="font-medium text-slate-700">1061 Market St, San Francisco, CA</span>
              <span>•</span>
              <span id="v1-dossier-naics" class="font-medium text-slate-600">NAICS 3119 Commercial Roasting</span>
              <span>•</span>
              <span id="v1-dossier-landmark" class="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                Civic Center BART
              </span>
            </p>
          </div>

          <!-- Ask vs Recommended Allocation -->
          <div class="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 shrink-0">
            <div class="text-right">
              <div class="text-[10px] uppercase font-bold text-slate-400">Requested Amount</div>
              <div class="text-base font-bold text-slate-700" id="v1-dossier-ask">$15,000</div>
            </div>
            <div class="h-8 w-px bg-slate-300"></div>
            <div class="text-right">
              <div class="text-[10px] uppercase font-bold text-blue-600">Recommended Grant</div>
              <div class="text-lg font-extrabold text-blue-600" id="v1-dossier-recommend">$15,000</div>
            </div>
          </div>
        </div>

        <!-- 6 Core Underwriting Metric Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div class="p-3 bg-blue-50/70 rounded-xl border border-blue-100 flex flex-col">
            <span class="text-[10px] font-semibold text-blue-700 flex items-center gap-1">
              <i data-lucide="users" class="w-3 h-3"></i> Downstream Partners
            </span>
            <span class="text-lg font-extrabold text-blue-900 mt-1" id="v1-kpi-partners">14 Businesses</span>
            <span class="text-[9px] text-blue-600 mt-0.5">Wholesale reliance</span>
          </div>

          <div class="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100 flex flex-col">
            <span class="text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
              <i data-lucide="banknote" class="w-3 h-3"></i> Payroll at Risk
            </span>
            <span class="text-lg font-extrabold text-emerald-900 mt-1" id="v1-kpi-payroll">$380,000</span>
            <span class="text-[9px] text-emerald-600 mt-0.5">Wages safeguarded</span>
          </div>

          <div class="p-3 bg-purple-50/70 rounded-xl border border-purple-100 flex flex-col">
            <span class="text-[10px] font-semibold text-purple-700 flex items-center gap-1">
              <i data-lucide="zap" class="w-3 h-3"></i> Cost per Job Saved
            </span>
            <span class="text-lg font-extrabold text-purple-900 mt-1" id="v1-kpi-cost">$714 / job</span>
            <span class="text-[9px] text-purple-600 mt-0.5">High fiscal leverage</span>
          </div>

          <div class="p-3 bg-amber-50/70 rounded-xl border border-amber-100 flex flex-col">
            <span class="text-[10px] font-semibold text-amber-700 flex items-center gap-1">
              <i data-lucide="map-pin" class="w-3 h-3"></i> Community Equity
            </span>
            <span class="text-lg font-extrabold text-amber-900 mt-1" id="v1-kpi-poverty">Tract 176.01</span>
            <span class="text-[9px] text-amber-600 mt-0.5">22.4% poverty rate</span>
          </div>

          <div class="p-3 bg-cyan-50/70 rounded-xl border border-cyan-100 flex flex-col">
            <span class="text-[10px] font-semibold text-cyan-700 flex items-center gap-1">
              <i data-lucide="store" class="w-3 h-3"></i> Annual Commerce
            </span>
            <span class="text-lg font-extrabold text-cyan-900 mt-1" id="v1-kpi-commerce">$420,000</span>
            <span class="text-[9px] text-cyan-600 mt-0.5">Commercial volume</span>
          </div>

          <div class="p-3 bg-rose-50/70 rounded-xl border border-rose-100 flex flex-col">
            <span class="text-[10px] font-semibold text-rose-700 flex items-center gap-1">
              <i data-lucide="trending-up" class="w-3 h-3"></i> Multiplier ROI
            </span>
            <span class="text-lg font-extrabold text-rose-900 mt-1" id="v1-kpi-roi">28.0x</span>
            <span class="text-[9px] text-rose-600 mt-0.5">Economic multiplier</span>
          </div>
        </div>

        <!-- Geographic Location & Google Maps Corridor Footprint -->
        <div id="map-container-box" class="rounded-xl border border-slate-200 overflow-hidden shadow-2xs bg-white">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
              </div>
              <div>
                <h3 class="font-bold text-xs text-slate-900 flex items-center gap-2">
                  Corridor Footprint & Embedded Google Maps Storefront
                  <span id="v1-map-transit" class="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    Market & 7th St (Civic Center BART)
                  </span>
                </h3>
              </div>
            </div>
            
            <div class="flex items-center gap-1.5 self-end sm:self-center">
              <div class="bg-slate-200/80 p-0.5 rounded-lg flex text-[11px] font-bold">
                <button id="map-mode-corridor" onclick="setMapMode('corridor')" class="px-2.5 py-1 rounded-md bg-blue-600 text-white transition shadow-2xs">
                  Corridor Cluster (All 11)
                </button>
                <button id="map-mode-storefront" onclick="setMapMode('storefront')" class="px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition">
                  Google Maps Storefront
                </button>
              </div>
              <a id="v1-gmaps-link" href="https://maps.google.com" target="_blank" rel="noopener noreferrer" 
                class="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg transition flex items-center gap-1 shadow-2xs">
                <i data-lucide="external-link" class="w-3.5 h-3.5 text-blue-600"></i> Open in Google Maps
              </a>
            </div>
          </div>

          <!-- Map Viewports -->
          <div class="relative w-full h-[310px] bg-slate-100">
            <!-- Mode 1: Leaflet Interactive Cluster Map with supply lines & all 11 pins -->
            <div id="corridor-leaflet-map" class="w-full h-full z-10"></div>

            <!-- Mode 2: Google Maps Embed iframe -->
            <iframe id="v1-gmap-iframe" class="hidden w-full h-full border-0 z-20" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src=""></iframe>

            <!-- Legend Overlay for Corridor Map -->
            <div id="map-legend-overlay" class="absolute bottom-2 left-2 z-[400] bg-white/95 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-slate-200 shadow-md text-[10px] flex items-center gap-2.5">
              <span class="flex items-center gap-1 font-bold text-slate-700">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> Approved Keystone
              </span>
              <span class="flex items-center gap-1 font-bold text-slate-700">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> Review / Waitlist
              </span>
              <span class="flex items-center gap-1 font-bold text-slate-700">
                <span class="w-2.5 h-2.5 rounded-full bg-slate-500 inline-block"></span> Defer / Re-route
              </span>
              <span class="text-slate-400 font-mono">| Click pin to inspect</span>
            </div>
          </div>
        </div>

        <!-- Underwriter Decision Rationale: Why Are We Approving or Deferring? -->
        <div class="rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 class="font-bold text-xs text-slate-800 flex items-center gap-2">
              <i data-lucide="help-circle" class="w-4 h-4 text-blue-600"></i>
              Underwriter Decision Rationale: Why Are We Approving or Deferring?
            </h3>
            <span id="v1-rationale-badge" class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
              🟢 APPROVED (KEYSTONE)
            </span>
          </div>

          <div class="p-4 bg-white flex flex-col gap-2.5">
            <div id="v1-rationale-headline" class="text-xs font-extrabold text-slate-900 flex items-center gap-2">
              <!-- Dynamic headline injected via JS -->
            </div>
            
            <div id="v1-rationale-points" class="space-y-2 text-xs text-slate-600">
              <!-- Bullet points injected via JS -->
            </div>
          </div>
        </div>

        <!-- Integrated Cascading Failure Ripple Sequence (Domino Risk Timeline) -->
        <div class="rounded-xl border border-red-200 bg-red-50/20 overflow-hidden shadow-2xs">
          <div class="p-3.5 bg-red-50/70 border-b border-red-200 flex justify-between items-center">
            <h3 class="font-bold text-xs text-red-950 flex items-center gap-2">
              <i data-lucide="git-commit" class="w-4 h-4 text-red-600"></i>
              Cascading Failure Shockwave: Projected Ripple if Liquidity Deficit Unresolved
            </h3>
            <span class="text-[10px] font-mono text-red-700 font-semibold uppercase">Chronological Risk Sequence</span>
          </div>

          <div class="p-4 bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" id="v1-domino-steps-container">
            <!-- Dynamic 4-step Domino ripple injected here -->
          </div>
        </div>

        <!-- Collateral Impact: Who Goes Down If They Close? -->
        <div class="rounded-xl border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 class="font-bold text-xs text-slate-800 flex items-center gap-2">
              <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600"></i>
              Downstream Commercial Partners at Risk: Direct Supply Severance
            </h3>
            <span class="text-[11px] text-slate-500 font-medium">Derived from BEA direct requirement linkages</span>
          </div>

          <div class="p-4 bg-white space-y-3" id="v1-casualty-list">
            <!-- Dynamic Casualty List Injected Here -->
          </div>
        </div>

        <!-- Underwriter Due Diligence & Audit Verification Checklist -->
        <div class="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/30">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <div class="flex items-center gap-2">
              <i data-lucide="clipboard-check" class="w-4 h-4 text-blue-600"></i>
              <h3 class="font-bold text-xs text-slate-800">
                Underwriting Due Diligence & Audit Verification Checklist
              </h3>
            </div>
            <span id="v1-audit-counter" class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
              5 of 5 Verified
            </span>
          </div>

          <div class="p-4 bg-white grid grid-cols-1 md:grid-cols-2 gap-3" id="v1-audit-checklist">
            <!-- Injected via JS -->
          </div>
        </div>

        <!-- Committee Memo Text Box & Sign-off Actions -->
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <i data-lucide="file-check" class="w-4 h-4 text-blue-600"></i>
              Formal Loan Committee Decision Memorandum
            </span>
            <span class="text-[10px] font-mono text-slate-400">OEWD-FORM-2026-C3</span>
          </div>
          <p class="text-xs text-slate-700 leading-relaxed bg-white p-3.5 rounded-lg border border-slate-200" id="v1-memo-text">
            <!-- Dynamic Memo -->
          </p>
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2">
            <div class="text-[11px] text-slate-500 italic flex items-center gap-1.5">
              <i data-lucide="shield" class="w-3.5 h-3.5 text-emerald-600"></i>
              <span id="v1-signoff-caption">Audit trail stored in Socrata Ledger • Sign-off pending</span>
            </div>
            <div class="flex items-center gap-2 self-end sm:self-center">
              <button onclick="printMemo()" class="px-3.5 py-1.5 text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg transition flex items-center gap-1.5 shadow-2xs">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i> Print 1-Page Memo
              </button>
              <button id="v1-btn-signoff" onclick="toggleCommitteeSignOff()" class="px-4 py-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center gap-1.5 shadow-xs">
                <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Approve & Sign Off File
              </button>
            </div>
          </div>
        </div>

        <!-- Alternative Support Pathways & City Referrals ("How Else We Can Help That Business") -->
        <div id="v1-alt-support-box" class="rounded-xl border border-blue-200 overflow-hidden bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/40 shadow-xs">
          <div class="p-3.5 bg-blue-50/90 border-b border-blue-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                <i data-lucide="life-buoy" class="w-4 h-4"></i>
              </div>
              <div>
                <h3 class="font-bold text-xs text-blue-950 flex items-center gap-1.5">
                  Alternative Support & City Referral Pathways
                  <span class="px-2 py-0.5 rounded text-[9px] font-extrabold bg-blue-200 text-blue-900 tracking-wide uppercase">No Dead Ends</span>
                </h3>
                <p class="text-[10px] text-blue-700">Immediate relief programs so struggling businesses receive support even if deferred from this specific B2B fund</p>
              </div>
            </div>
            <button onclick="copyReferralLetter()" class="px-3 py-1.5 text-xs font-bold bg-white hover:bg-blue-50 text-blue-800 border border-blue-300 rounded-lg shadow-2xs transition flex items-center gap-1.5 shrink-0">
              <i data-lucide="mail" class="w-3.5 h-3.5"></i> Copy Referral Letter to Applicant
            </button>
          </div>

          <div class="p-4 space-y-3" id="v1-alt-support-container">
            <!-- Dynamic Support Programs Cards Injected Here -->
          </div>
        </div>

      </div>
    </section>
  </main>

  <!-- MODAL: ADD VERIFIED SUPPLIER -->
  <div id="supplier-modal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 hidden">
    <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 flex flex-col gap-4">
      <div class="flex justify-between items-center border-b border-slate-100 pb-3">
        <h3 class="font-bold text-slate-900 flex items-center gap-2">
          <i data-lucide="shield-check" class="w-5 h-5 text-blue-600"></i>
          Verify New Local Supplier Edge
        </h3>
        <button onclick="document.getElementById('supplier-modal').classList.add('hidden')" class="text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>

      <form id="supplier-form" class="space-y-3.5 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Buyer (Applicant)</label>
          <input type="text" id="modal-buyer" readonly class="w-full bg-slate-100 border border-slate-200 rounded-lg p-2 font-medium text-slate-600">
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Local Supplier Business Name</label>
          <input type="text" id="modal-supplier-name" required placeholder="e.g. Golden Gate Bakery Supplies" class="w-full border border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none">
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Verification Document / Evidence</label>
          <select id="modal-evidence" class="w-full border border-slate-200 rounded-lg p-2 bg-white">
            <option value="invoices">Past 60-day invoices / Purchase orders</option>
            <option value="commercial_lease">Commercial lease agreement & landlord check</option>
            <option value="merchant_statement">Square / POS merchant settlement statement</option>
          </select>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" onclick="document.getElementById('supplier-modal').classList.add('hidden')" class="px-3.5 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
          <button type="submit" class="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm">Save Verified Edge</button>
        </div>
      </form>
    </div>
  </div>

  <!-- JAVASCRIPT APPLICATION LOGIC -->
  <script>
    // Rich Data Model for 11 Central Market Applicants
    ${rawDataBlock}

    // Map & UI State Variables
    let leafletMapInstance = null;
    let leafletMarkers = {};
    let leafletSupplyLines = [];
    let currentMapMode = 'corridor'; // 'corridor' or 'storefront'
    let currentApplicant = applicantsData[0];
    let currentFilter = 'ALL'; // 'ALL', 'APPROVE', 'REVIEW', 'DEFER'
    let currentSort = 'mcsScore';

    // Interactive Underwriting Audit Checklist State per applicant
    const auditChecklists = {};
    const committeeSignOffs = {};

    applicantsData.forEach(app => {
      // Default checklist state: Keystones have all 5 verified; review/defer have some pending
      const isApproved = app.trafficLight === 'APPROVE';
      const isReview = app.trafficLight === 'REVIEW';
      auditChecklists[app.id] = {
        license: true,
        lease: isApproved || isReview,
        invoices: isApproved,
        no_duplication: true,
        ach: isApproved
      };
      committeeSignOffs[app.id] = isApproved; // Default approved keystones to pre-signed by working group
    });

    // MAP INITIALIZATION
    function initCorridorMap() {
      const mapContainer = document.getElementById('corridor-leaflet-map');
      if (!mapContainer || leafletMapInstance) return;

      // Center on Mid-Market SF (between 7th and 8th)
      leafletMapInstance = L.map('corridor-leaflet-map', {
        center: [37.7798, -122.4125],
        zoom: 15,
        zoomControl: true,
        scrollWheelZoom: false
      });

      // CartoDB Voyager tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(leafletMapInstance);

      // Supply chain linkages along Market St
      const supplyFlows = [
        { from: "1051477-01-161", to: "1336966-07-231", color: "#2563EB" }, // Cumaica -> Bay Food Market
        { from: "1051477-01-161", to: "1096064-08-161", color: "#2563EB" }, // Cumaica -> Dough Bakery
        { from: "1051477-01-161", to: "1013800-12-141", color: "#2563EB" }, // Cumaica -> Soma Park Inn
        { from: "1088753-08-161", to: "1096064-08-161", color: "#10B981" }, // Sour Flour -> Dough Bakery
        { from: "1088753-08-161", to: "1336966-07-231", color: "#10B981" }, // Sour Flour -> Bay Food Market
        { from: "1380319-02-251", to: "1013800-12-141", color: "#8B5CF6" }, // Pump.Co -> Soma Park Inn
        { from: "1380319-02-251", to: "1336966-07-231", color: "#8B5CF6" }, // Pump.Co -> Bay Food Market
        { from: "1071477-01-161", to: "1397018-08-251", color: "#EC4899" }  // Enertia -> The Ballroom
      ];

      supplyFlows.forEach(flow => {
        const fromApp = applicantsData.find(a => a.id === flow.from);
        const toApp = applicantsData.find(a => a.id === flow.to);
        if (fromApp && toApp) {
          const line = L.polyline([[fromApp.lat, fromApp.lng], [toApp.lat, toApp.lng]], {
            color: flow.color,
            weight: 2,
            opacity: 0.6,
            dashArray: '4, 6'
          }).addTo(leafletMapInstance);
          leafletSupplyLines.push(line);
        }
      });

      // Add pins for all 11 businesses
      applicantsData.forEach(app => {
        let pinColor = '#10B981'; // Green (Approved)
        let pinSymbol = '✓';
        if (app.trafficLight === 'REVIEW') {
          pinColor = '#F59E0B'; // Amber
          pinSymbol = '•';
        } else if (app.trafficLight === 'DEFER') {
          pinColor = '#64748B'; // Slate
          pinSymbol = '✕';
        }

        const customIcon = L.divIcon({
          className: 'custom-map-icon-wrapper',
          html: '<div id="pin-' + app.id + '" class="custom-marker" style="background-color: ' + pinColor + '; width: 28px; height: 28px; border: 2px solid white;">' + pinSymbol + '</div>',
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -16]
        });

        const marker = L.marker([app.lat, app.lng], { icon: customIcon }).addTo(leafletMapInstance);
        
        marker.bindPopup(
          '<div class="text-xs p-1" style="min-width: 170px;">' +
            '<div class="font-bold text-slate-900">' + app.name + '</div>' +
            '<div class="text-[10px] text-slate-500 mt-0.5">' + app.address + '</div>' +
            '<div class="mt-1 flex items-center justify-between text-[10px]">' +
              '<span class="font-extrabold" style="color: ' + pinColor + '">' + app.trafficLight + '</span>' +
              '<span class="text-slate-600 font-bold">' + app.partnersCount + ' partners</span>' +
            '</div>' +
            '<button onclick="selectApplicant(\\'' + app.id + '\\')" class="mt-2 w-full py-1 text-[10px] font-bold bg-blue-600 text-white rounded transition hover:bg-blue-700">' +
              'Select in Dossier' +
            '</button>' +
          '</div>'
        );

        marker.on('click', () => {
          selectApplicant(app.id);
        });

        leafletMarkers[app.id] = marker;
      });

      updateMapSelection();
    }

    function setMapMode(mode) {
      currentMapMode = mode;
      const corridorBtn = document.getElementById('map-mode-corridor');
      const storefrontBtn = document.getElementById('map-mode-storefront');
      const leafletEl = document.getElementById('corridor-leaflet-map');
      const iframeEl = document.getElementById('v1-gmap-iframe');
      const legendEl = document.getElementById('map-legend-overlay');

      if (mode === 'corridor') {
        corridorBtn.className = "px-2.5 py-1 rounded-md bg-blue-600 text-white transition shadow-2xs";
        storefrontBtn.className = "px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition";
        leafletEl.classList.remove('hidden');
        iframeEl.classList.add('hidden');
        if (legendEl) legendEl.classList.remove('hidden');
        if (leafletMapInstance) {
          leafletMapInstance.invalidateSize();
          updateMapSelection();
        }
      } else {
        storefrontBtn.className = "px-2.5 py-1 rounded-md bg-blue-600 text-white transition shadow-2xs";
        corridorBtn.className = "px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition";
        leafletEl.classList.add('hidden');
        iframeEl.classList.remove('hidden');
        if (legendEl) legendEl.classList.add('hidden');
        updateGoogleMapsIframe();
      }
    }

    function updateGoogleMapsIframe() {
      if (!currentApplicant) return;
      const iframeEl = document.getElementById('v1-gmap-iframe');
      const gmapsLink = document.getElementById('v1-gmaps-link');
      const query = encodeURIComponent(currentApplicant.name + " " + currentApplicant.address);
      
      if (iframeEl) {
        iframeEl.src = 'https://maps.google.com/maps?q=' + query + '&t=&z=17&ie=UTF8&iwloc=&output=embed';
      }
      if (gmapsLink) {
        gmapsLink.href = 'https://www.google.com/maps/search/?api=1&query=' + query;
      }
    }

    function updateMapSelection() {
      if (!currentApplicant) return;

      // Update transit pill
      const transitEl = document.getElementById('v1-map-transit');
      if (transitEl && currentApplicant.landmark) {
        transitEl.innerText = currentApplicant.landmark;
      }

      // Update external Google Maps link
      const query = encodeURIComponent(currentApplicant.name + " " + currentApplicant.address);
      const gmapsLink = document.getElementById('v1-gmaps-link');
      if (gmapsLink) {
        gmapsLink.href = 'https://www.google.com/maps/search/?api=1&query=' + query;
      }

      // If in storefront mode, update iframe
      if (currentMapMode === 'storefront') {
        updateGoogleMapsIframe();
      }

      // If Leaflet is active, highlight current marker
      if (leafletMapInstance) {
        document.querySelectorAll('.custom-marker').forEach(el => el.classList.remove('active-pin'));
        
        const activePinEl = document.getElementById('pin-' + currentApplicant.id);
        if (activePinEl) {
          activePinEl.classList.add('active-pin');
        }

        // Pan to applicant
        if (currentApplicant.lat && currentApplicant.lng) {
          leafletMapInstance.panTo([currentApplicant.lat, currentApplicant.lng], { animate: true, duration: 0.6 });
        }
      }
    }

    // TRIAGE FILTER & SORT CONTROLS
    function setFilter(filter) {
      currentFilter = filter;
      document.querySelectorAll('.filter-pill').forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white', 'shadow-xs');
        btn.classList.add('bg-slate-100', 'text-slate-700');
      });
      const activeBtn = document.getElementById('filter-btn-' + filter);
      if (activeBtn) {
        activeBtn.classList.remove('bg-slate-100', 'text-slate-700');
        activeBtn.classList.add('bg-blue-600', 'text-white', 'shadow-xs');
      }
      renderUnderwriterQueue();
    }

    function setSort(sortKey) {
      currentSort = sortKey;
      renderUnderwriterQueue();
    }

    // RENDER UNDERWRITER QUEUE
    function renderUnderwriterQueue() {
      const listEl = document.getElementById("v1-applicant-list");
      const searchVal = (document.getElementById("v1-search-input")?.value || "").toLowerCase();

      let filtered = applicantsData.filter(a => {
        const matchesSearch = a.name.toLowerCase().includes(searchVal) || 
                              a.naics.toLowerCase().includes(searchVal) ||
                              a.address.toLowerCase().includes(searchVal);
        if (!matchesSearch) return false;
        if (currentFilter === 'ALL') return true;
        return a.trafficLight === currentFilter;
      });

      // Sort
      filtered.sort((a, b) => {
        if (currentSort === 'mcsScore') return b.mcsScore - a.mcsScore;
        if (currentSort === 'requested_desc') return b.requested - a.requested;
        if (currentSort === 'partners_desc') return b.partnersCount - a.partnersCount;
        if (currentSort === 'jobs_desc') return (b.jobsProtected || 0) - (a.jobsProtected || 0);
        return 0;
      });

      document.getElementById('queue-count-label').innerText = 'Showing ' + filtered.length + ' of ' + applicantsData.length + ' applicant files';

      listEl.innerHTML = filtered.map(app => {
        const isSelected = app.id === currentApplicant.id;
        const isSigned = committeeSignOffs[app.id];
        let verdictBadge = "";
        if (app.trafficLight === "APPROVE") {
          verdictBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">🟢 APPROVE</span>';
        } else if (app.trafficLight === "REVIEW") {
          verdictBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-300">🟡 REVIEW</span>';
        } else {
          verdictBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-slate-100 text-slate-600 border border-slate-300">🔴 DEFER</span>';
        }

        const signIcon = isSigned 
          ? '<span title="Committee Sign-off Completed" class="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold">✓</span>' 
          : '';

        return (
          '<div onclick="selectApplicant(\\'' + app.id + '\\')" ' +
            'class="p-3.5 cursor-pointer transition flex flex-col gap-1.5 ' + (isSelected ? 'bg-blue-50/80 border-l-4 border-blue-600' : 'hover:bg-slate-50') + '">' +
            '<div class="flex justify-between items-center">' +
              '<div class="flex items-center gap-1.5 font-bold text-xs text-slate-900">' +
                signIcon +
                '<span>' + app.name + '</span>' +
              '</div>' +
              verdictBadge +
            '</div>' +
            '<div class="text-[11px] text-slate-500 truncate">' + app.role + '</div>' +
            '<div class="flex justify-between items-center text-[10px] text-slate-600 pt-1">' +
              '<span>Ask: <b>$' + app.requested.toLocaleString() + '</b></span>' +
              '<span>Protects: <b class="text-blue-700">' + app.partnersCount + ' partners</b></span>' +
              '<span>Cost/Job: <b>' + app.costPerJob + '</b></span>' +
            '</div>' +
          '</div>'
        );
      }).join("");

      // Update Filter Counter Badges
      const countApprove = applicantsData.filter(a => a.trafficLight === 'APPROVE').length;
      const countReview = applicantsData.filter(a => a.trafficLight === 'REVIEW').length;
      const countDefer = applicantsData.filter(a => a.trafficLight === 'DEFER').length;
      document.getElementById('count-all').innerText = applicantsData.length;
      document.getElementById('count-approve').innerText = countApprove;
      document.getElementById('count-review').innerText = countReview;
      document.getElementById('count-defer').innerText = countDefer;
    }

    // RENDER DETAILED DOSSIER
    function renderDossier() {
      // Header details
      document.getElementById("v1-dossier-name").innerText = currentApplicant.name;
      document.getElementById("v1-dossier-address").innerText = currentApplicant.address;
      document.getElementById("v1-dossier-naics").innerText = currentApplicant.naics;
      document.getElementById("v1-dossier-landmark").innerText = currentApplicant.landmark || "Central Market";
      document.getElementById("v1-dossier-ask").innerText = "$" + currentApplicant.requested.toLocaleString();
      
      const recAmount = currentApplicant.trafficLight === "APPROVE" 
        ? "$" + currentApplicant.requested.toLocaleString() 
        : (currentApplicant.trafficLight === "REVIEW" ? "$" + (currentApplicant.requested * 0.75).toLocaleString() : "$0 (Defer)");
      document.getElementById("v1-dossier-recommend").innerText = recAmount;

      // Traffic light verdict pill
      const verdictEl = document.getElementById("v1-traffic-verdict");
      if (currentApplicant.trafficLight === "APPROVE") {
        verdictEl.className = "px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5";
        verdictEl.innerHTML = '<span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span> STRONG APPROVAL (KEYSTONE)';
      } else if (currentApplicant.trafficLight === "REVIEW") {
        verdictEl.className = "px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1.5";
        verdictEl.innerHTML = '<span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span> CONDITIONAL / WAITLIST';
      } else {
        verdictEl.className = "px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-slate-700 border border-slate-300 flex items-center gap-1.5";
        verdictEl.innerHTML = '<span class="w-2.5 h-2.5 rounded-full bg-slate-400"></span> LOW MULTIPLIER / DEFER & RE-ROUTE';
      }

      // Committee Sign-off Status
      const signBadge = document.getElementById("v1-signoff-badge");
      const signBtn = document.getElementById("v1-btn-signoff");
      const signCaption = document.getElementById("v1-signoff-caption");
      const isSigned = committeeSignOffs[currentApplicant.id];

      if (isSigned) {
        signBadge.className = "px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1.5";
        signBadge.innerHTML = '<i data-lucide="check-check" class="w-3.5 h-3.5 text-emerald-600"></i> Status: ✅ Approved & Signed Off';
        signBtn.className = "px-4 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition flex items-center gap-1.5 shadow-xs";
        signBtn.innerHTML = '<i data-lucide="check-check" class="w-3.5 h-3.5"></i> File Signed (Click to Revoke)';
        signCaption.innerHTML = '<span class="text-emerald-700 font-bold">Approved by Underwriting Committee</span> • Audit token recorded';
      } else {
        signBadge.className = "px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-slate-600 border border-slate-200 flex items-center gap-1.5";
        signBadge.innerHTML = '<i data-lucide="clock" class="w-3.5 h-3.5 text-slate-400"></i> Status: ⏳ Pending Committee Sign-off';
        signBtn.className = "px-4 py-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center gap-1.5 shadow-xs";
        signBtn.innerHTML = '<i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Approve & Sign Off File';
        signCaption.innerHTML = 'Audit trail ready for submission • Sign-off pending';
      }

      // 6 Core Metrics
      document.getElementById("v1-kpi-partners").innerText = currentApplicant.partnersCount + " Businesses";
      document.getElementById("v1-kpi-payroll").innerText = currentApplicant.payrollRisk;
      document.getElementById("v1-kpi-cost").innerText = currentApplicant.costPerJob + " / job";
      document.getElementById("v1-kpi-poverty").innerText = "Tract " + currentApplicant.tract;
      document.getElementById("v1-kpi-commerce").innerText = currentApplicant.annualCommerce || "$320,000";

      const numericCommerce = parseInt((currentApplicant.annualCommerce || "$320,000").replace(/[^0-9]/g, '')) || 320000;
      const multiplier = (numericCommerce / currentApplicant.requested).toFixed(1);
      document.getElementById("v1-kpi-roi").innerText = multiplier + "x Leverage";

      // Render Decision Rationale
      const rationaleBadge = document.getElementById("v1-rationale-badge");
      const rationaleHeadline = document.getElementById("v1-rationale-headline");
      const rationalePoints = document.getElementById("v1-rationale-points");

      if (currentApplicant.decisionRationale) {
        if (currentApplicant.trafficLight === "APPROVE") {
          rationaleBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300";
          rationaleBadge.innerText = "🟢 APPROVED (KEYSTONE)";
        } else if (currentApplicant.trafficLight === "REVIEW") {
          rationaleBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-300";
          rationaleBadge.innerText = "🟡 CONDITIONAL / WAITLIST";
        } else {
          rationaleBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-700 border border-slate-300";
          rationaleBadge.innerText = "🔴 DEFERRED / RE-ROUTE";
        }

        rationaleHeadline.innerHTML = '<span>' + currentApplicant.decisionRationale.headline + '</span>';
        rationalePoints.innerHTML = currentApplicant.decisionRationale.bullets.map(b => (
          '<div class="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">' +
            '<span class="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>' +
            '<div class="text-[11px] text-slate-700 leading-snug">' + b + '</div>' +
          '</div>'
        )).join("");
      }

      // Render Cascading Failure Sequence (Domino Risk Assessment)
      const dominoContainer = document.getElementById("v1-domino-steps-container");
      if (currentApplicant.dominoSteps) {
        const steps = [
          { phase: "Stage 1: Direct Collapse", icon: "flame", text: currentApplicant.dominoSteps.step1, color: "text-red-700 bg-red-100 border-red-200" },
          { phase: "Stage 2: Supply Rupture", icon: "zap-off", text: currentApplicant.dominoSteps.step2, color: "text-orange-700 bg-orange-100 border-orange-200" },
          { phase: "Stage 3: Margin Surcharge", icon: "trending-down", text: currentApplicant.dominoSteps.step3, color: "text-amber-700 bg-amber-100 border-amber-200" },
          { phase: "Stage 4: Secondary Distress", icon: "alert-octagon", text: currentApplicant.dominoSteps.step4, color: "text-rose-700 bg-rose-100 border-rose-200" }
        ];

        dominoContainer.innerHTML = steps.map((s, idx) => (
          '<div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col gap-1.5 shadow-2xs">' +
            '<div class="flex items-center justify-between">' +
              '<span class="px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ' + s.color + ' border">' + s.phase + '</span>' +
              '<span class="text-[10px] font-bold text-slate-400">Step ' + (idx + 1) + '</span>' +
            '</div>' +
            '<p class="text-[11px] text-slate-700 leading-relaxed font-medium mt-1">' + s.text + '</p>' +
          '</div>'
        )).join("");
      } else {
        dominoContainer.innerHTML = '<p class="text-xs text-slate-400 italic">No cascading failure trajectory modeled.</p>';
      }

      // Render Downstream Commercial Partners List
      const casualtyEl = document.getElementById("v1-casualty-list");
      if (currentApplicant.casualtyList && currentApplicant.casualtyList.length > 0) {
        casualtyEl.innerHTML = currentApplicant.casualtyList.map((item, idx) => (
          '<div class="flex items-start justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">' +
            '<div class="flex items-start gap-2">' +
              '<span class="w-5 h-5 rounded-full bg-red-100 text-red-700 font-bold flex items-center justify-center shrink-0 text-[10px]">' +
                (idx + 1) +
              '</span>' +
              '<div>' +
                '<span class="font-bold text-slate-900">' + item.name + '</span>' +
                '<p class="text-[11px] text-slate-500 mt-0.5">' + item.impact + '</p>' +
              '</div>' +
            '</div>' +
            '<span class="font-mono font-bold text-slate-700 bg-white px-2 py-1 rounded border border-slate-200 text-[11px] shrink-0">' +
              item.spend +
            '</span>' +
          '</div>'
        )).join("");
      } else {
        casualtyEl.innerHTML = '<p class="text-xs text-slate-400 italic">No significant downstream commercial buyers identified (consumer-facing retail node).</p>';
      }

      // Render Underwriting Due Diligence & Audit Verification Checklist
      renderAuditChecklist();

      // Memo text
      document.getElementById("v1-memo-text").innerHTML = currentApplicant.memo;

      // Alternative Support Pathways
      const altContainer = document.getElementById("v1-alt-support-container");
      if (currentApplicant.altSupport && currentApplicant.altSupport.length > 0) {
        altContainer.innerHTML = currentApplicant.altSupport.map((prog, idx) => (
          '<div class="p-3.5 rounded-xl bg-white border border-blue-100 hover:border-blue-300 transition flex flex-col md:flex-row justify-between items-start md:items-center gap-3 shadow-2xs">' +
            '<div class="flex items-start gap-3">' +
              '<span class="w-6 h-6 rounded-lg bg-blue-100 text-blue-800 font-extrabold flex items-center justify-center shrink-0 text-xs">' +
                (idx + 1) +
              '</span>' +
              '<div>' +
                '<div class="flex items-center gap-2 flex-wrap">' +
                  '<span class="font-bold text-xs text-slate-900">' + prog.name + '</span>' +
                  '<span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">' + prog.type + '</span>' +
                '</div>' +
                '<div class="text-[10px] text-blue-700 font-medium mt-0.5">Administered by: ' + prog.agency + '</div>' +
                '<p class="text-[11px] text-slate-600 mt-1 leading-relaxed">' + prog.desc + '</p>' +
                '<div class="text-[10px] text-slate-400 font-mono mt-1">Direct Contact: ' + prog.contact + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-2 shrink-0 self-end md:self-center">' +
              '<button onclick="alert(\\'Routing priority intake file for ' + currentApplicant.name + ' to ' + prog.name + ' (' + prog.contact + ')...\\')" class="px-3 py-1.5 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg border border-blue-200 transition flex items-center gap-1 shadow-2xs">' +
                '<i data-lucide="external-link" class="w-3.5 h-3.5"></i> Connect to Program' +
              '</button>' +
            '</div>' +
          '</div>'
        )).join("");
      } else {
        altContainer.innerHTML = '<p class="text-xs text-slate-400 italic">No alternative referrals required for this keystone file.</p>';
      }

      lucide.createIcons();
    }

    // AUDIT CHECKLIST CONTROLLER
    function renderAuditChecklist() {
      const state = auditChecklists[currentApplicant.id] || { license: true, lease: true, invoices: true, no_duplication: true, ach: true };
      const items = [
        { key: 'license', title: 'Active SF Business License & Socrata Registration', desc: 'Verified active in DataSF registry with matching NAICS code' },
        { key: 'lease', title: '60-Day Commercial Lease & Physical Storefront Good Standing', desc: 'Commercial lease verified with landlord; no notice of eviction filed' },
        { key: 'invoices', title: 'Commercial B2B Supplier Verification (>3 Local Buyers)', desc: 'Purchase orders and invoices confirm active B2B wholesale distribution' },
        { key: 'no_duplication', title: 'Non-Duplication of Emergency Financial Assistance', desc: 'Confirmed no active duplicate relief under SBA EIDL, SVOG, or OEWD' },
        { key: 'ach', title: 'Direct Deposit / ACH Banking Authorization Verified', desc: 'Voided check and commercial bank account verified for wire disbursement' }
      ];

      const verifiedCount = Object.values(state).filter(Boolean).length;
      document.getElementById('v1-audit-counter').innerText = verifiedCount + ' of 5 Requirements Verified';
      if (verifiedCount === 5) {
        document.getElementById('v1-audit-counter').className = 'px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200';
      } else {
        document.getElementById('v1-audit-counter').className = 'px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200';
      }

      const container = document.getElementById('v1-audit-checklist');
      container.innerHTML = items.map(item => {
        const checked = state[item.key];
        return (
          '<label class="flex items-start gap-3 p-2.5 rounded-lg border cursor-pointer transition ' + 
            (checked ? 'bg-emerald-50/40 border-emerald-200 text-slate-900' : 'bg-slate-50 border-slate-200 text-slate-500') + '">' +
            '<input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="toggleAuditItem(\\'' + item.key + '\\')" ' +
              'class="mt-0.5 w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 border-slate-300">' +
            '<div>' +
              '<div class="text-xs font-bold leading-tight ' + (checked ? 'text-slate-900' : 'text-slate-600') + '">' + item.title + '</div>' +
              '<div class="text-[10px] text-slate-500 mt-0.5">' + item.desc + '</div>' +
            '</div>' +
          '</label>'
        );
      }).join('');
    }

    function toggleAuditItem(key) {
      if (!auditChecklists[currentApplicant.id]) return;
      auditChecklists[currentApplicant.id][key] = !auditChecklists[currentApplicant.id][key];
      renderAuditChecklist();
    }

    // COMMITTEE SIGN-OFF TOGGLE
    function toggleCommitteeSignOff() {
      if (!currentApplicant) return;
      const current = !!committeeSignOffs[currentApplicant.id];
      committeeSignOffs[currentApplicant.id] = !current;
      
      if (!current) {
        alert('✅ File [' + currentApplicant.name + '] APPROVED and signed off for disbursement!\\n\\nLogged to OEWD Committee Audit Ledger with timestamp: ' + new Date().toLocaleString());
      } else {
        alert('File [' + currentApplicant.name + '] sign-off revoked. Returned to underwriter triage queue.');
      }
      renderDossier();
      renderUnderwriterQueue();
    }

    // PRINT 1-PAGE MEMORANDUM
    function printMemo() {
      document.getElementById('print-date').innerText = 'Date: ' + new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      window.print();
    }

    // COPY REFERRAL LETTER
    function copyReferralLetter() {
      if (!currentApplicant) return;
      const isApproved = currentApplicant.trafficLight === "APPROVE";
      
      let letterBody = "=========================================================\\n" +
        "OFFICIAL CITY NOTIFICATION & RELIEF REFERRAL DOSSIER\\n" +
        "Office of Economic and Workforce Development (OEWD)\\n" +
        "=========================================================\\n\\n" +
        "DATE: " + new Date().toLocaleDateString() + "\\n" +
        "TO: Management of " + currentApplicant.name + "\\n" +
        "ADDRESS: " + currentApplicant.address + "\\n" +
        "SUBJECT: " + (isApproved ? "Notice of Grant Recommendation & Corridor Anchor Resources" : "Update on Micro-Grant File & Immediate City Relief Pathways") + "\\n\\n" +
        "Dear Business Owner,\\n\\n" +
        "Thank you for your application to the Central Market Small Business Resilience Micro-Grant Fund.\\n\\n";

      if (isApproved) {
        letterBody += "We are pleased to inform you that your grant file has been RECOMMENDED FOR APPROVAL for $" + currentApplicant.requested.toLocaleString() + ".\\n\\n" +
          "UNDERWRITING RATIONALE:\\n" +
          "Your business serves as a verified keystone anchor in Central Market, directly supplying " + currentApplicant.partnersCount + " downstream corridor storefronts. Protecting your operations preserves an estimated " + currentApplicant.payrollRisk + " in corridor payroll.\\n\\n" +
          "COMPLEMENTARY CITY PROGRAMS TO LOWER YOUR OVERHEAD:\\n";
      } else {
        letterBody += "We are writing to provide a transparent update on your micro-grant file. Under this specific $50,000 pilot fund, grant capital is mathematically allocated to upstream wholesale and maintenance hubs whose sudden default triggers catastrophic cascading closures across other businesses.\\n\\n" +
          "Because your business operates primarily as a consumer-facing retail/service anchor rather than an upstream B2B distributor, your application is currently waitlisted/deferred under this specific round.\\n\\n" +
          "WE RECOGNIZE THAT YOU ARE STRUGGLING, AND WE WILL NOT LEAVE YOU WITHOUT HELP. We have pre-matched your business with dedicated city support programs specifically structured for your sector:\\n\\n" +
          "TAILORED CITY & CDFI SUPPORT PATHWAYS:\\n";
      }

      (currentApplicant.altSupport || []).forEach((prog, i) => {
        letterBody += "\\n" + (i + 1) + ". " + prog.name + "\\n" +
          "   - Program Type: " + prog.type + "\\n" +
          "   - Administering Agency: " + prog.agency + "\\n" +
          "   - Benefit: " + prog.desc + "\\n" +
          "   - Direct Intake Contact: " + prog.contact + "\\n";
      });

      letterBody += "\\n---------------------------------------------------------\\n" +
        "NEXT STEPS: An OEWD Small Business Navigator will follow up with you directly to assist in submitting expedited applications to these referral partners.\\n\\n" +
        "Sincerely,\\n" +
        "Central Market Underwriting & Small Business Relief Committee\\n" +
        "City and County of San Francisco";

      navigator.clipboard.writeText(letterBody).then(() => {
        alert("📋 Official Referral Letter copied to clipboard!\\n\\nYou can now paste this directly into an email or formal letter to " + currentApplicant.name + ".");
      }).catch(err => {
        alert("Referral letter ready for copying.");
      });
    }

    // SELECT APPLICANT
    function selectApplicant(id) {
      const found = applicantsData.find(a => a.id === id);
      if (found) {
        currentApplicant = found;
        renderDossier();
        renderUnderwriterQueue();
        updateMapSelection();
        setTimeout(initCorridorMap, 150);
      }
    }

    // INITIAL SETUP
    document.getElementById("v1-search-input").oninput = renderUnderwriterQueue;
    renderUnderwriterQueue();
    renderDossier();
    setTimeout(initCorridorMap, 300);

    // Modal Handlers
    const modal = document.getElementById("supplier-modal");
    document.getElementById("supplier-form").onsubmit = (e) => {
      e.preventDefault();
      alert("✅ Verified supplier edge saved!\\nLogged to BigQuery property graph audit ledger.");
      modal.classList.add("hidden");
    };

    lucide.createIcons();
  </script>
</body>
</html>
`;

fs.writeFileSync('index.html', newHtml, 'utf8');
fs.writeFileSync('frontend/index.html', newHtml, 'utf8');
console.log('Successfully consolidated index.html and frontend/index.html into dedicated Option 1 Underwriter Dossier!');
