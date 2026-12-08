const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const checks = [
  { name: 'All 11 applicants in data', test: (html.match(/id: "/g) || []).length >= 11 },
  { name: 'No View 2 container', test: !html.includes('id="view-2-container"') },
  { name: 'No View 3 container', test: !html.includes('id="view-3-container"') },
  { name: 'No View 4 container', test: !html.includes('id="view-4-container"') },
  { name: 'No tab navigation buttons', test: !html.includes('id="tab-btn-1"') },
  { name: 'Triage filter pills present', test: html.includes('filter-btn-ALL') && html.includes('filter-btn-APPROVE') && html.includes('filter-btn-REVIEW') && html.includes('filter-btn-DEFER') },
  { name: 'Sort dropdown present', test: html.includes('id="v1-sort-select"') },
  { name: 'Macro allocation KPI bar present', test: html.includes('$50,000 / $50,000 (100%)') && html.includes('56 Jobs Protected') },
  { name: 'Audit checklist present', test: html.includes('id="v1-audit-checklist"') && html.includes('id="v1-audit-counter"') },
  { name: 'Cascading failure sequence container present', test: html.includes('id="v1-domino-steps-container"') },
  { name: 'Committee sign-off elements present', test: html.includes('id="v1-signoff-badge"') && html.includes('id="v1-btn-signoff"') },
  { name: 'Leaflet corridor map present', test: html.includes('id="corridor-leaflet-map"') },
  { name: 'Google Maps embed iframe present', test: html.includes('id="v1-gmap-iframe"') },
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
  console.log('\n🎉 ALL 17 ARCHITECTURAL INTEGRITY CHECKS PASSED!');
  process.exit(0);
} else {
  console.log('\n❌ SOME CHECKS FAILED');
  process.exit(1);
}
