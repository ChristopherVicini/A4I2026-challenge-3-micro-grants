const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const checks = [
  { name: 'All 11 applicants in data', test: (html.match(/id: "/g) || []).length >= 11 },
  { name: 'No View 2 container', test: !html.includes('id="view-2-container"') },
  { name: 'No View 3 container', test: !html.includes('id="view-3-container"') },
  { name: 'No View 4 container', test: !html.includes('id="view-4-container"') },
  { name: 'No top triage filter pills (decluttered nav)', test: !html.includes('id="filter-btn-ALL"') && !html.includes('id="filter-btn-APPROVE"') },
  { name: 'Sort dropdown present and located under triage queue', test: (() => {
    const qColIdx = html.indexOf('id="applicant-queue-col"');
    const listIdx = html.indexOf('id="v1-applicant-list"');
    const sortIdx = html.indexOf('id="v1-sort-select"');
    return sortIdx > qColIdx && sortIdx < listIdx;
  })() },
  { name: 'Macro allocation status indicators present', test: html.includes('$50,000 / $50,000') && html.includes('56 Jobs Protected') },
  { name: 'Audit checklist present', test: html.includes('id="v1-audit-checklist"') && html.includes('id="v1-audit-counter"') },
  { name: 'Cascading failure sequence container present', test: html.includes('id="v1-domino-steps-container"') },
  { name: 'Committee sign-off elements present', test: html.includes('id="v1-signoff-badge"') && html.includes('id="v1-btn-signoff"') },
  { name: 'Map feature removed from layout', test: !html.includes('id="corridor-leaflet-map"') && !html.includes('id="v1-gmap-iframe"') && !html.includes('id="map-container-box"') },
  { name: 'Connected B2B Commercial Ecosystem present in Tab 1', test: html.includes('id="v1-connected-network-ribbon"') },
  { name: 'Tab 1 renamed to Overview & Economic Impact', test: html.includes('1. 📄 Overview & Economic Impact') },
  { name: 'Alternative support container present', test: html.includes('id="v1-alt-support-container"') },
  { name: '1-click copy referral letter function present', test: html.includes('copyReferralLetter()') },
  { name: 'Print 1-page memo function & CSS present', test: html.includes('printMemo()') && html.includes('@media print') },
  { name: 'Identical frontend/index.html', test: html === fs.readFileSync('frontend/index.html', 'utf8') }
];

let allPassed = true;
checks.forEach(c => {
  console.log((c.test ? '✅' : '❌') + ' ' + c.name);
  if (!c.test) allPassed = false;
});

if (allPassed) {
  console.log('\n🎉 ALL 17 STREAMLINED ARCHITECTURAL INTEGRITY CHECKS PASSED!');
  process.exit(0);
} else {
  console.log('\n❌ SOME CHECKS FAILED');
  process.exit(1);
}
