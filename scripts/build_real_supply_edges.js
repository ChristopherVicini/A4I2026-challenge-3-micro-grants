const fs = require("fs");
const path = require("path");

const businessesPath = path.join(__dirname, "..", "data", "central_market_real_businesses.json");
const beaPath = path.join(__dirname, "..", "data", "bea_direct_requirements.csv");

const businesses = JSON.parse(fs.readFileSync(businessesPath, "utf8"));
console.log(`Loaded ${businesses.length} real businesses.`);

// Load BEA requirements CSV
const beaRaw = fs.readFileSync(beaPath, "utf8").split("\n");
const beaMap = new Map(); // key: `${buyer_prefix}_${supplier_prefix}` -> max coefficient

for (let i = 1; i < beaRaw.length; i++) {
  const line = beaRaw[i].trim();
  if (!line) continue;
  const [b, s, c] = line.split(",");
  const coeff = parseFloat(c);
  if (coeff >= 0.005) { // 0.5 cents per dollar floor
    const key = `${b}_${s}`;
    if (!beaMap.has(key) || beaMap.get(key) < coeff) {
      beaMap.set(key, coeff);
    }
  }
}
console.log(`Loaded ${beaMap.size} valid BEA coefficient pairs >= 0.005.`);

function haversine_m(lon1, lat1, lon2, lat2) {
  const R = 6371000.0;
  const toRad = x => (x * Math.PI) / 180;
  const p1 = toRad(lat1), p2 = toRad(lat2);
  const dp = toRad(lat2 - lat1);
  const dl = toRad(lon2 - lon1);
  const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function getPrefixes(naics) {
  const res = [];
  const clean = naics.replace(/\D/g, "");
  for (let len = 2; len <= Math.min(clean.length, 4); len++) {
    res.push(clean.slice(0, len));
  }
  return res.length ? res : [clean];
}

const MAX_SUPPLY_METRES = 1200; // 1.2km
const edges = [];
const buyerSuppliers = new Map();

for (const buyer of businesses) {
  const bPrefs = getPrefixes(buyer.naics);
  const candidateEdges = [];

  for (const supplier of businesses) {
    if (buyer.business_id === supplier.business_id) continue;
    
    const sPrefs = getPrefixes(supplier.naics);
    let bestCoeff = 0;

    for (const bp of bPrefs) {
      for (const sp of sPrefs) {
        const val = beaMap.get(`${bp}_${sp}`);
        if (val && val > bestCoeff) {
          bestCoeff = val;
        }
      }
    }

    if (bestCoeff > 0) {
      const dist = haversine_m(
        buyer.coordinates[0], buyer.coordinates[1],
        supplier.coordinates[0], supplier.coordinates[1]
      );

      if (dist <= MAX_SUPPLY_METRES) {
        candidateEdges.push({
          supplier_id: supplier.business_id,
          supplier_name: supplier.name,
          buyer_id: buyer.business_id,
          buyer_name: buyer.name,
          intensity: Math.round(bestCoeff * 10000) / 10000,
          metres: Math.round(dist)
        });
      }
    }
  }

  // Keep top 5 suppliers per buyer
  candidateEdges.sort((a, b) => b.intensity - a.intensity || a.metres - b.metres);
  const topEdges = candidateEdges.slice(0, 5);
  for (const e of topEdges) {
    edges.push(e);
  }
}

console.log(`Generated ${edges.length} modeled supply edges across the corridor.`);

const outPath = path.join(__dirname, "..", "data", "central_market_real_supplies.json");
fs.writeFileSync(outPath, JSON.stringify(edges, null, 2));
console.log(`Saved supply edges to ${outPath}`);

// Let's identify the top suppliers with highest downstream reach
const supplierReach = new Map();
for (const e of edges) {
  if (!supplierReach.has(e.supplier_id)) {
    supplierReach.set(e.supplier_id, {
      id: e.supplier_id,
      name: e.supplier_name,
      buyers: []
    });
  }
  supplierReach.get(e.supplier_id).buyers.push({
    buyer_id: e.buyer_id,
    buyer_name: e.buyer_name,
    intensity: e.intensity,
    metres: e.metres
  });
}

const rankedSuppliers = Array.from(supplierReach.values())
  .sort((a, b) => b.buyers.length - a.buyers.length);

console.log("\nTop 10 Corridors Suppliers by Downstream Dependent Count:");
rankedSuppliers.slice(0, 10).forEach((s, idx) => {
  console.log(`${idx + 1}. ${s.name} (ID: ${s.id}) -> ${s.buyers.length} direct buyer dependents downstream.`);
});
