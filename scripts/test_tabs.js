const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const frontendHtml = fs.readFileSync('frontend/index.html', 'utf8');

const checks = [
  { name: 'Index has v1-dossier-tab-bar', test: indexHtml.includes('id="v1-dossier-tab-bar"') },
  { name: 'Index has dossier-tab-btn-overview', test: indexHtml.includes('id="dossier-tab-btn-overview"') },
  { name: 'Index has dossier-tab-btn-audit', test: indexHtml.includes('id="dossier-tab-btn-audit"') },
  { name: 'Index has dossier-tab-btn-support', test: indexHtml.includes('id="dossier-tab-btn-support"') },
  { name: 'Index has dossier-tab-content-overview', test: indexHtml.includes('id="dossier-tab-content-overview"') },
  { name: 'Index has dossier-tab-content-audit', test: indexHtml.includes('id="dossier-tab-content-audit"') },
  { name: 'Index has dossier-tab-content-support', test: indexHtml.includes('id="dossier-tab-content-support"') },
  { name: 'Overview content visible by default', test: indexHtml.includes('<div id="dossier-tab-content-overview" class="flex flex-col gap-5">') },
  { name: 'Audit content hidden by default', test: indexHtml.includes('id="dossier-tab-content-audit" class="flex flex-col gap-5 hidden"') },
  { name: 'Support content hidden by default', test: indexHtml.includes('id="dossier-tab-content-support" class="flex flex-col gap-5 hidden"') },
  { name: 'Index has switchDossierTab function', test: indexHtml.includes('function switchDossierTab(') },
  { name: 'switchDossierTab handles leaflet invalidateSize', test: indexHtml.includes('leafletMapInstance.invalidateSize()') },
  { name: 'Print CSS hides tab bar', test: indexHtml.includes('#v1-dossier-tab-bar') && indexHtml.includes('@media print') },
  { name: 'Print CSS displays overview and audit content', test: indexHtml.includes('#dossier-tab-content-overview, #dossier-tab-content-audit') },
  { name: 'frontend/index.html identical to index.html', test: indexHtml === frontendHtml }
];

console.log('=== OPTION A: 3-STAGE WORKFLOW TAB VALIDATION ===');
let allPassed = true;
checks.forEach(c => {
  if (c.test) {
    console.log('✅ ' + c.name);
  } else {
    console.log('❌ ' + c.name);
  }
  if (!c.test) allPassed = false;
});

if (allPassed) {
  console.log('\n🎉 ALL 15 TAB ARCHITECTURE CHECKS PASSED PERFECTLY!');
  process.exit(0);
} else {
  console.error('\n❌ Tab architecture checks failed!');
  process.exit(1);
}
