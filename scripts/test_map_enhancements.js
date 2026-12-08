const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const frontendHtml = fs.readFileSync('frontend/index.html', 'utf8');

const checks = [
  { name: 'Index has v1-connected-network-ribbon', test: indexHtml.includes('id="v1-connected-network-ribbon"') },
  { name: 'Index has conn-filter-all', test: indexHtml.includes('id="conn-filter-all"') },
  { name: 'Index has conn-filter-suppliers', test: indexHtml.includes('id="conn-filter-suppliers"') },
  { name: 'Index has conn-filter-buyers', test: indexHtml.includes('id="conn-filter-buyers"') },
  { name: 'Index has corridorSupplyEdges definition', test: indexHtml.includes('const corridorSupplyEdges = [') },
  { name: 'Index has Haversine formula', test: indexHtml.includes('function getHaversineDistanceMeters') },
  { name: 'Index has walking time calculator', test: indexHtml.includes('function getWalkingTimeMinutes') },
  { name: 'Index has supply-line-outbound CSS', test: indexHtml.includes('.supply-line-outbound') },
  { name: 'Index has supply-line-inbound CSS', test: indexHtml.includes('.supply-line-inbound') },
  { name: 'Index has marker-hub CSS', test: indexHtml.includes('.marker-hub') },
  { name: 'Index has marker-buyer CSS', test: indexHtml.includes('.marker-buyer') },
  { name: 'Index has marker-supplier CSS', test: indexHtml.includes('.marker-supplier') },
  { name: 'Index has marker-dimmed CSS', test: indexHtml.includes('.marker-dimmed') },
  { name: 'Index has renderConnectedNetworkRibbon', test: indexHtml.includes('function renderConnectedNetworkRibbon()') },
  { name: 'Index has focusConnectionOnMap', test: indexHtml.includes('function focusConnectionOnMap(') },
  { name: 'Index has setConnectionFilter', test: indexHtml.includes('function setConnectionFilter(') },
  { name: 'frontend/index.html identical to index.html', test: indexHtml === frontendHtml }
];

console.log('=== MAP ENHANCEMENT VALIDATION ===');
let allPassed = true;
checks.forEach(c => {
  if (c.test) {
    console.log('✅ ' + c.name);
  } else {
    console.log('❌ ' + c.name);
    allPassed = false;
  }
});

if (!allPassed) {
  console.error('\n❌ Map enhancement checks failed!');
  process.exit(1);
} else {
  console.log('\n🎉 ALL 17 MAP ENHANCEMENT CHECKS PASSED PERFECTLY!');
}
