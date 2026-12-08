const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'consolidate_option1.js');
let code = fs.readFileSync(targetFile, 'utf8');

// 1. ADD CACHE BUSTING META TAGS IN <head>
const metaNeedle = '<meta name="viewport" content="width=device-width, initial-scale=1.0">';
const metaAdditions = `<meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
  <meta http-equiv="Pragma" content="no-cache">
  <meta http-equiv="Expires" content="0">`;

if (code.includes(metaNeedle) && !code.includes('http-equiv="Cache-Control"')) {
  code = code.replace(metaNeedle, metaAdditions);
  console.log('✅ Added cache-busting meta headers');
}

// 2. ADD DOSSIER STAGE BUTTONS TO STICKY TOP NAV BAR
const navNeedle = '<div class="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>';
const navStageButtons = `<div class="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>

      <!-- Quick Dossier Workflow Stage Switcher in Sticky Nav -->
      <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
        <span class="text-[10px] uppercase font-bold text-slate-400 px-1.5 hidden xl:inline">Stage:</span>
        <button id="nav-tab-btn-overview" onclick="switchDossierTab('overview')" class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-blue-600 text-white shadow-xs cursor-pointer flex items-center gap-1.5">
          <i data-lucide="map" class="w-3.5 h-3.5"></i>
          <span>1. Overview</span>
        </button>
        <button id="nav-tab-btn-audit" onclick="switchDossierTab('audit')" class="px-2.5 py-1 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer flex items-center gap-1.5">
          <i data-lucide="clipboard-check" class="w-3.5 h-3.5"></i>
          <span>2. Due Diligence</span>
        </button>
        <button id="nav-tab-btn-support" onclick="switchDossierTab('support')" class="px-2.5 py-1 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer flex items-center gap-1.5">
          <i data-lucide="heart-handshake" class="w-3.5 h-3.5"></i>
          <span>3. Alternative Help</span>
        </button>
      </div>

      <div class="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>`;

if (code.includes(navNeedle) && !code.includes('nav-tab-btn-overview')) {
  code = code.replace(navNeedle, navStageButtons);
  console.log('✅ Added sticky nav bar stage switcher');
}

// 3. ENHANCE THE DOSSIER TAB BAR IN THE DOSSIER CARD WITH BOLD HIGHLIGHTS AND HEADER
const oldTabBarSnippetStart = code.indexOf('<!-- Underwriter Workflow Segmented Tab Bar');
const oldTabBarSnippetEnd = code.indexOf('<!-- ========================================== -->\r\n        <!-- TAB 1: OVERVIEW & SUPPLY WEB');
const oldTabBarSnippetEndLF = code.indexOf('<!-- ========================================== -->\n        <!-- TAB 1: OVERVIEW & SUPPLY WEB');
const actualEnd = oldTabBarSnippetEnd !== -1 ? oldTabBarSnippetEnd : oldTabBarSnippetEndLF;

if (oldTabBarSnippetStart !== -1 && actualEnd !== -1) {
  const enhancedTabBar = `<!-- Underwriter Workflow Segmented Tab Bar (Option A: 3-Stage Workflow) -->
        <div class="flex flex-col gap-2 pt-1 pb-1">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <i data-lucide="layers" class="w-4 h-4 text-blue-600"></i> Underwriting Review Stages (Click to Switch):
            </span>
            <span class="text-[10px] text-blue-700 font-extrabold bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200 flex items-center gap-1 shadow-2xs">
              <span class="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span> 3-Stage Workflow Active
            </span>
          </div>
          
          <div id="v1-dossier-tab-bar" class="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-200 shadow-xs">
            <button id="dossier-tab-btn-overview" onclick="switchDossierTab('overview')" class="py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-2 bg-blue-600 text-white shadow-md border-b-2 border-blue-800 cursor-pointer">
              <i data-lucide="map" class="w-4 h-4 text-white"></i>
              <span>1. 🗺️ Overview & Supply Web</span>
            </button>
            <button id="dossier-tab-btn-audit" onclick="switchDossierTab('audit')" class="py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 border border-slate-300 shadow-xs cursor-pointer">
              <i data-lucide="clipboard-check" class="w-4 h-4 text-purple-600"></i>
              <span>2. 📋 Due Diligence & Risk</span>
            </button>
            <button id="dossier-tab-btn-support" onclick="switchDossierTab('support')" class="py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 border border-slate-300 shadow-xs cursor-pointer">
              <i data-lucide="heart-handshake" class="w-4 h-4 text-emerald-600"></i>
              <span>3. 🤝 How Else We Can Help</span>
            </button>
          </div>
        </div>

        `;

  code = code.substring(0, oldTabBarSnippetStart) + enhancedTabBar + code.substring(actualEnd);
  console.log('✅ Enhanced dossier tab bar with bold styling and stage label');
}

// 4. ADD NEXT/PREV STAGE NAVIGATION BUTTONS AT BOTTOM OF TABS
// Tab 1 bottom button
const tab1EndNeedle = '</div>\r\n\r\n        <!-- ========================================== -->\r\n        <!-- TAB 2: DUE DILIGENCE & RISK AUDIT';
const tab1EndNeedleLF = '</div>\n\n        <!-- ========================================== -->\n        <!-- TAB 2: DUE DILIGENCE & RISK AUDIT';

const tab1NavBtn = `
          <!-- Stage 1 Footer: Jump to Stage 2 -->
          <div class="pt-3 border-t border-slate-200 flex justify-end">
            <button onclick="switchDossierTab('audit')" class="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer">
              <span>Next Stage: Due Diligence & Risk Audit</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- ========================================== -->
        <!-- TAB 2: DUE DILIGENCE & RISK AUDIT`;

if (code.includes(tab1EndNeedle)) {
  code = code.replace(tab1EndNeedle, tab1NavBtn);
  console.log('✅ Added Tab 1 forward navigation button');
} else if (code.includes(tab1EndNeedleLF)) {
  code = code.replace(tab1EndNeedleLF, tab1NavBtn);
  console.log('✅ Added Tab 1 forward navigation button (LF)');
}

// Tab 2 bottom buttons
const tab2EndNeedle = '</div>\r\n\r\n        <!-- ========================================== -->\r\n        <!-- TAB 3: HOW ELSE WE CAN HELP';
const tab2EndNeedleLF = '</div>\n\n        <!-- ========================================== -->\n        <!-- TAB 3: HOW ELSE WE CAN HELP';

const tab2NavBtns = `
          <!-- Stage 2 Footer: Back to Stage 1 or Jump to Stage 3 -->
          <div class="pt-3 border-t border-slate-200 flex flex-wrap justify-between items-center gap-2">
            <button onclick="switchDossierTab('overview')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-300 transition flex items-center gap-1.5 cursor-pointer">
              <i data-lucide="arrow-left" class="w-4 h-4"></i>
              <span>Back: Overview & Supply Web</span>
            </button>
            <button onclick="switchDossierTab('support')" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer">
              <span>Next Stage: How Else We Can Help</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- ========================================== -->
        <!-- TAB 3: HOW ELSE WE CAN HELP`;

if (code.includes(tab2EndNeedle)) {
  code = code.replace(tab2EndNeedle, tab2NavBtns);
  console.log('✅ Added Tab 2 navigation buttons');
} else if (code.includes(tab2EndNeedleLF)) {
  code = code.replace(tab2EndNeedleLF, tab2NavBtns);
  console.log('✅ Added Tab 2 navigation buttons (LF)');
}

// Tab 3 bottom button
const tab3EndNeedle = '</div>\r\n\r\n      </div>\r\n    </section>';
const tab3EndNeedleLF = '</div>\n\n      </div>\n    </section>';

const tab3NavBtn = `
          <!-- Stage 3 Footer: Back to Stage 2 -->
          <div class="pt-3 border-t border-slate-200 flex justify-start">
            <button onclick="switchDossierTab('audit')" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-300 transition flex items-center gap-1.5 cursor-pointer">
              <i data-lucide="arrow-left" class="w-4 h-4"></i>
              <span>Back: Due Diligence & Risk Audit</span>
            </button>
          </div>
        </div>

      </div>
    </section>`;

if (code.includes(tab3EndNeedle)) {
  code = code.replace(tab3EndNeedle, tab3NavBtn);
  console.log('✅ Added Tab 3 back navigation button');
} else if (code.includes(tab3EndNeedleLF)) {
  code = code.replace(tab3EndNeedleLF, tab3NavBtn);
  console.log('✅ Added Tab 3 back navigation button (LF)');
}

// 5. UPDATE switchDossierTab FUNCTION TO SYNC BOTH DOSSIER AND NAV BUTTONS
const oldSwitchFnStart = code.indexOf('function switchDossierTab(tabKey) {');
const oldSwitchFnEnd = code.indexOf('let activeConnectionFilter = \'ALL\';', oldSwitchFnStart);

if (oldSwitchFnStart !== -1 && oldSwitchFnEnd !== -1) {
  const newSwitchFn = `function switchDossierTab(tabKey) {
      activeDossierTab = tabKey;
      const tabs = ['overview', 'audit', 'support'];
      
      tabs.forEach(key => {
        // 1. Content containers
        const contentEl = document.getElementById('dossier-tab-content-' + key);
        if (contentEl) {
          contentEl.classList.toggle('hidden', key !== tabKey);
        }

        // 2. Dossier Stage Buttons
        const btnEl = document.getElementById('dossier-tab-btn-' + key);
        if (btnEl) {
          if (key === tabKey) {
            btnEl.className = 'py-3 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-2 bg-blue-600 text-white shadow-md border-b-2 border-blue-800 cursor-pointer';
            const icon = btnEl.querySelector('i');
            if (icon) icon.className = 'w-4 h-4 text-white';
          } else {
            btnEl.className = 'py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 border border-slate-300 shadow-xs cursor-pointer';
            const icon = btnEl.querySelector('i');
            if (icon) {
              if (key === 'overview') icon.className = 'w-4 h-4 text-blue-600';
              if (key === 'audit') icon.className = 'w-4 h-4 text-purple-600';
              if (key === 'support') icon.className = 'w-4 h-4 text-emerald-600';
            }
          }
        }

        // 3. Sticky Top Nav Bar Buttons
        const navBtnEl = document.getElementById('nav-tab-btn-' + key);
        if (navBtnEl) {
          if (key === tabKey) {
            navBtnEl.className = 'px-2.5 py-1 rounded-lg text-xs font-extrabold bg-blue-600 text-white shadow-xs cursor-pointer flex items-center gap-1.5';
          } else {
            navBtnEl.className = 'px-2.5 py-1 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition cursor-pointer flex items-center gap-1.5';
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

  code = code.substring(0, oldSwitchFnStart) + newSwitchFn + code.substring(oldSwitchFnEnd);
  console.log('✅ Updated switchDossierTab function to synchronize both tab bars');
}

fs.writeFileSync(targetFile, code, 'utf8');
console.log('🎉 Finished enhancing tabs prominence. File size:', code.length);
