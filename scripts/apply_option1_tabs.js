const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'consolidate_option1.js');
let code = fs.readFileSync(targetFile, 'utf8');
console.log('Original consolidate_option1.js size:', code.length);

// 1. UPDATE PRINT STYLES
const printNeedle = 'header, nav, #applicant-queue-col, #map-container-box, #v1-alt-support-box, .no-print';
if (!code.includes(printNeedle)) {
  console.error('Could not find printNeedle');
  process.exit(1);
}
code = code.replace(
  printNeedle,
  'header, nav, #applicant-queue-col, #map-container-box, #v1-alt-support-box, #v1-dossier-tab-bar, .no-print'
);

const printCloseNeedle = '.print-only-header {\r\n        display: block !important;\r\n      }';
const printCloseNeedleLF = '.print-only-header {\n        display: block !important;\n      }';

let printAdded = false;
const printAdditions = `
      #dossier-tab-content-overview, #dossier-tab-content-audit {
        display: flex !important;
      }
      #dossier-tab-content-support {
        display: none !important;
      }`;

if (code.includes(printCloseNeedle)) {
  code = code.replace(printCloseNeedle, printCloseNeedle + printAdditions);
  printAdded = true;
} else if (code.includes(printCloseNeedleLF)) {
  code = code.replace(printCloseNeedleLF, printCloseNeedleLF + printAdditions);
  printAdded = true;
}

console.log('Print CSS updated:', printAdded);

// 2. LOCATE HTML SECTIONS
const headerAnchor = '<!-- Header with Traffic Light Verdict & Official Sign-off -->';
const kpisAnchor = '<!-- 6 Core Underwriting Metric Cards -->';
const mapAnchor = 'id="map-container-box"';
const rationaleAnchor = '<!-- Underwriter Decision Rationale: Why Are We Approving or Deferring? -->';
const dominoAnchor = '<!-- Integrated Cascading Failure Ripple Sequence (Domino Risk Timeline) -->';
const altAnchor = '<!-- Alternative Support Pathways & City Referrals ("How Else We Can Help That Business") -->';

const headerIdx = code.indexOf(headerAnchor);
const kpisIdx = code.indexOf(kpisAnchor);
const mapStart = code.lastIndexOf('<div', code.indexOf(mapAnchor));
const rationaleIdx = code.indexOf(rationaleAnchor);
const dominoIdx = code.indexOf(dominoAnchor);
const altIdx = code.indexOf(altAnchor);
const secIdx = code.indexOf('</section>', altIdx);
const beforeSec = code.lastIndexOf('</div>', secIdx);

if ([headerIdx, kpisIdx, mapStart, rationaleIdx, dominoIdx, altIdx, secIdx, beforeSec].some(x => x === -1)) {
  console.error('Failed to find one or more section boundaries!');
  process.exit(1);
}

const kpisSlice = code.substring(kpisIdx, mapStart).trim();
const mapSlice = code.substring(mapStart, rationaleIdx).trim();
const rationaleSlice = code.substring(rationaleIdx, dominoIdx).trim();
const auditSlice = code.substring(dominoIdx, altIdx).trim();
const supportSlice = code.substring(altIdx, beforeSec).trim();

// Assemble Tabbed Layout
const tabbedHtml = `<!-- Underwriter Workflow Segmented Tab Bar (Option A: 3-Stage Workflow) -->
        <div id="v1-dossier-tab-bar" class="flex items-center gap-2 p-1.5 bg-slate-100/90 rounded-xl border border-slate-200 shadow-2xs">
          <button id="dossier-tab-btn-overview" onclick="switchDossierTab('overview')" class="flex-1 py-2.5 px-3 text-xs font-extrabold rounded-lg bg-white text-blue-900 shadow-xs border border-slate-200/80 transition flex items-center justify-center gap-2 cursor-pointer">
            <i data-lucide="map" class="w-4 h-4 text-blue-600"></i>
            <span>🗺️ Overview & Supply Web</span>
          </button>
          <button id="dossier-tab-btn-audit" onclick="switchDossierTab('audit')" class="flex-1 py-2.5 px-3 text-xs font-bold rounded-lg text-slate-600 hover:text-slate-900 transition flex items-center justify-center gap-2 cursor-pointer">
            <i data-lucide="clipboard-check" class="w-4 h-4 text-purple-600"></i>
            <span>📋 Due Diligence & Risk</span>
          </button>
          <button id="dossier-tab-btn-support" onclick="switchDossierTab('support')" class="flex-1 py-2.5 px-3 text-xs font-bold rounded-lg text-slate-600 hover:text-slate-900 transition flex items-center justify-center gap-2 cursor-pointer">
            <i data-lucide="heart-handshake" class="w-4 h-4 text-emerald-600"></i>
            <span>🤝 How Else We Can Help</span>
          </button>
        </div>

        <!-- ========================================== -->
        <!-- TAB 1: OVERVIEW & SUPPLY WEB               -->
        <!-- ========================================== -->
        <div id="dossier-tab-content-overview" class="flex flex-col gap-5">
          ${rationaleSlice}

          ${kpisSlice}

          ${mapSlice}
        </div>

        <!-- ========================================== -->
        <!-- TAB 2: DUE DILIGENCE & RISK AUDIT          -->
        <!-- ========================================== -->
        <div id="dossier-tab-content-audit" class="flex flex-col gap-5 hidden">
          ${auditSlice}
        </div>

        <!-- ========================================== -->
        <!-- TAB 3: HOW ELSE WE CAN HELP (SUPPORT)       -->
        <!-- ========================================== -->
        <div id="dossier-tab-content-support" class="flex flex-col gap-5 hidden">
          ${supportSlice}
        </div>

      `;

// Replace from kpisIdx to beforeSec with tabbedHtml
code = code.substring(0, kpisIdx) + tabbedHtml + code.substring(beforeSec + 6);
console.log('✅ HTML tabbed layout injected successfully');

// 3. INJECT JAVASCRIPT TAB SWITCHER
const jsAnchor = 'let activeConnectionFilter = \'ALL\';';
const jsAnchorIdx = code.indexOf(jsAnchor);
if (jsAnchorIdx === -1) {
  console.error('Could not find jsAnchor');
  process.exit(1);
}

const jsTabLogic = `let activeDossierTab = 'overview';

    function switchDossierTab(tabKey) {
      activeDossierTab = tabKey;
      const tabs = ['overview', 'audit', 'support'];
      
      tabs.forEach(key => {
        const contentEl = document.getElementById('dossier-tab-content-' + key);
        const btnEl = document.getElementById('dossier-tab-btn-' + key);
        if (contentEl) {
          contentEl.classList.toggle('hidden', key !== tabKey);
        }
        if (btnEl) {
          if (key === tabKey) {
            btnEl.className = 'flex-1 py-2.5 px-3 text-xs font-extrabold rounded-lg bg-white text-blue-900 shadow-xs border border-slate-200/80 transition flex items-center justify-center gap-2 cursor-pointer';
          } else {
            btnEl.className = 'flex-1 py-2.5 px-3 text-xs font-bold rounded-lg text-slate-600 hover:text-slate-900 transition flex items-center justify-center gap-2 cursor-pointer';
          }
        }
      });

      if (tabKey === 'overview' && typeof leafletMapInstance !== 'undefined' && leafletMapInstance) {
        setTimeout(() => {
          leafletMapInstance.invalidateSize();
          if (typeof updateMapSelection === 'function') updateMapSelection();
        }, 80);
      }

      if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
      }
    }

    `;

code = code.substring(0, jsAnchorIdx) + jsTabLogic + code.substring(jsAnchorIdx);
console.log('✅ switchDossierTab JS logic injected');

// 4. UPDATE selectApplicant TO AUTO-REFRESH MAP WHEN ON OVERVIEW TAB
const selectApplicantNeedle = `function selectApplicant(id) {
      const found = applicantsData.find(a => a.id === id);
      if (found) {
        currentApplicant = found;
        renderDossier();
        renderUnderwriterQueue();
        updateMapSelection();
        setTimeout(initCorridorMap, 150);
      }
    }`;

const selectApplicantReplacement = `function selectApplicant(id) {
      const found = applicantsData.find(a => a.id === id);
      if (found) {
        currentApplicant = found;
        renderDossier();
        renderUnderwriterQueue();
        updateMapSelection();
        if (activeDossierTab === 'overview' && typeof leafletMapInstance !== 'undefined' && leafletMapInstance) {
          setTimeout(() => {
            leafletMapInstance.invalidateSize();
            initCorridorMap();
          }, 150);
        }
      }
    }`;

if (code.includes(selectApplicantNeedle)) {
  code = code.replace(selectApplicantNeedle, selectApplicantReplacement);
  console.log('✅ selectApplicant function updated');
} else {
  console.log('Note: selectApplicant already customized or matching slightly different whitespace');
}

fs.writeFileSync(targetFile, code, 'utf8');
console.log('🎉 Successfully saved updated consolidate_option1.js, size:', code.length);
