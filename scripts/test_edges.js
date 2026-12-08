const fs = require('fs');

// The 11 applicants in applicantsData:
const applicants = [
  { id: "1051477-01-161", name: "Cumaica Coffee Roasters", lat: 37.7808, lng: -122.4116 },
  { id: "1088753-08-161", name: "Sour Flour Bakery", lat: 37.7831, lng: -122.4087 },
  { id: "1380319-02-251", name: "Pump.Co Hardware & Services", lat: 37.7797, lng: -122.4132 },
  { id: "1071477-01-161", name: "Enertia Designs Inc", lat: 37.7816, lng: -122.4107 },
  { id: "0940334-04-001", name: "Artsightful Production Studio", lat: 37.7794, lng: -122.4109 },
  { id: "1336966-07-231", name: "Bay Food Market", lat: 37.7806, lng: -122.4119 },
  { id: "1096064-08-161", name: "Dough Specialty Bakery", lat: 37.7753, lng: -122.4182 },
  { id: "1013800-12-141", name: "Soma Park Inn", lat: 37.7766, lng: -122.4144 },
  { id: "1375215-11-241", name: "Munchies & More Market", lat: 37.7835, lng: -122.4105 },
  { id: "1293880-12-211", name: "Baart Programs Market St", lat: 37.7799, lng: -122.4128 },
  { id: "1397018-08-251", name: "The Ballroom Venue", lat: 37.7738, lng: -122.4161 }
];

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

// 20 realistic pairwise commercial supply edges connecting all 11 businesses
const edges = [
  // Cumaica Coffee Roasters (Supplier) -> Outbound
  { from: "1051477-01-161", to: "1336966-07-231", spend: "$36,400/yr", commodity: "Wholesale Roasted Beans & Packaged Coffee", desc: "Daily retail grocery coffee display & hot drip service" },
  { from: "1051477-01-161", to: "1096064-08-161", spend: "$28,800/yr", commodity: "Espresso Beans & Cold Brew Extracts", desc: "Exclusive house roast beans for morning pastry service" },
  { from: "1051477-01-161", to: "1013800-12-141", spend: "$18,500/yr", commodity: "Hospitality Coffee Packs & In-Room Amenities", desc: "Contracted hotel lobby drip & guest room amenities" },
  { from: "1051477-01-161", to: "1375215-11-241", spend: "$14,200/yr", commodity: "Packaged 12oz Beans & Canned Nitro Brews", desc: "Grab-and-go convenience cooler inventory" },

  // Sour Flour Bakery (Supplier) -> Outbound
  { from: "1088753-08-161", to: "1096064-08-161", spend: "$42,000/yr", commodity: "Artisan Sourdough Starter & Parbaked Loaves", desc: "Base sourdough stock & rustic wholesale loaves" },
  { from: "1088753-08-161", to: "1336966-07-231", spend: "$31,500/yr", commodity: "Daily Sourdough Boules & Baguettes", desc: "Fresh artisan bakery aisle vendor consignment" },
  { from: "1088753-08-161", to: "1013800-12-141", spend: "$16,800/yr", commodity: "Breakfast Rolls & Banquet Pastries", desc: "Daily breakfast service delivery for hotel guests" },
  { from: "1088753-08-161", to: "1375215-11-241", spend: "$11,200/yr", commodity: "Sliced Artisan Loaves & Sandwich Bread", desc: "Weekly shelf restock for neighborhood deli counter" },

  // Pump.Co Hardware & Services (Supplier) -> Outbound
  { from: "1380319-02-251", to: "1013800-12-141", spend: "$22,400/yr", commodity: "Plumbing Fixtures, HVAC Filters & Hardware", desc: "On-demand facility maintenance supplies & plumbing parts" },
  { from: "1380319-02-251", to: "1336966-07-231", spend: "$12,800/yr", commodity: "Commercial Refrigeration Maintenance & Tooling", desc: "Cooler condenser gaskets, filters, and display case hardware" },
  { from: "1380319-02-251", to: "1397018-08-251", spend: "$19,600/yr", commodity: "Staging Hardware, Rigging Brackets & Fasteners", desc: "Event stage rigging materials and acoustic panel fasteners" },
  { from: "1380319-02-251", to: "1293880-12-211", spend: "$8,500/yr", commodity: "Facility Sanitation Fixtures & Safety Hardware", desc: "ADA handrails, sanitation dispensers and clinic hardware" },

  // Enertia Designs Inc (Supplier) -> Outbound
  { from: "1071477-01-161", to: "1397018-08-251", spend: "$27,500/yr", commodity: "Acoustic Baffles, Stage Layout & Lighting Truss Design", desc: "Custom modular event staging fabrication and CAD engineering" },
  { from: "1071477-01-161", to: "0940334-04-001", spend: "$18,200/yr", commodity: "Studio Set Framing & Rapid Prototype 3D Prints", desc: "Modular set pieces and custom camera mounting fixtures" },
  { from: "1071477-01-161", to: "1051477-01-161", spend: "$6,800/yr", commodity: "Café Seating Modular Fixtures & Storefront Branding", desc: "Custom outdoor parklet tables and interior merchandise racks" },

  // Artsightful Production Studio (Supplier) -> Outbound
  { from: "0940334-04-001", to: "1397018-08-251", spend: "$15,400/yr", commodity: "Event Videography, Live Streaming & Stage Visuals", desc: "Multi-camera live streaming and concert visual projections" },
  { from: "0940334-04-001", to: "1071477-01-161", spend: "$9,200/yr", commodity: "Product Photography & 3D Render Digital Media", desc: "High-resolution catalog media for industrial design portfolios" },

  // Bay Food Market (Supplier / Buyer hub)
  { from: "1336966-07-231", to: "1293880-12-211", spend: "$7,800/yr", commodity: "Patient Nutrition Snacks, Juices & Clinic Supplies", desc: "Scheduled weekly delivery of nutritional support items" },
  { from: "1336966-07-231", to: "1013800-12-141", spend: "$9,500/yr", commodity: "Lobby Grab-&-Go Sundries & Emergency Produce", desc: "Emergency pantry supplies and guest convenience items" },

  // Baart Programs Market St & Munchies
  { from: "1375215-11-241", to: "1293880-12-211", spend: "$5,200/yr", commodity: "Patient Hydration & Emergency Care Supplies", desc: "Immediate outpatient beverage packs and emergency first aid" }
];

console.log("Validating all 11 applicants in edges:");
applicants.forEach(a => {
  const outbound = edges.filter(e => e.from === a.id);
  const inbound = edges.filter(e => e.to === a.id);
  const total = outbound.length + inbound.length;
  console.log(`- ${a.name} (${a.id}): ${inbound.length} Suppliers IN, ${outbound.length} Buyers OUT (Total: ${total} links)`);
});
