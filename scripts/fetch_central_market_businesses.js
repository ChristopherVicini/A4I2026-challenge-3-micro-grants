const https = require("https");
const fs = require("fs");
const path = require("path");

const url = "https://data.sf.gov/resource/g8m3-pdis.json?$where=" + 
  encodeURIComponent("business_corridor='Central Market' AND location_end_date IS NULL") + 
  "&$limit=500";

console.log("Fetching live Central Market businesses from SF Socrata API...");

https.get(url, (res) => {
  let data = "";
  res.on("data", (chunk) => data += chunk);
  res.on("end", () => {
    try {
      const list = JSON.parse(data);
      console.log(`Fetched ${list.length} raw businesses from City API.`);
      if (list.length > 0) {
        console.log("Sample row keys:", Object.keys(list[0]));
        console.log("Sample row:", JSON.stringify(list[0], null, 2));
      }
      
      const CORP = /\b(inc|llc|l\.l\.c|corp|corporation|ltd|limited|lp|llp|company|co)\b/i;
      const RES = /\b(apt|unit|ste|suite)\b|#/i;
      const STORE = ["44", "45", "71", "72", "81", "54", "51", "62", "31", "32", "33"];
      
      const filtered = list.filter(b => {
        const rawNaics = b.self_reported_naics_code || b.naics_code || "";
        const naics = rawNaics.replace(/\D/g, "");
        const addr = b.full_business_address || b.street_address || "";
        const name = (b.dba_name || b.ownership_name || "").trim();
        return naics.length >= 2 && STORE.includes(naics.slice(0, 2)) && name.length >= 2 && !RES.test(addr);
      });
      
      console.log(`Filtered down to ${filtered.length} qualified storefront businesses in Central Market.`);
      
      const results = filtered.map(b => {
        const rawNaics = b.self_reported_naics_code || b.naics_code || "";
        const naics = rawNaics.replace(/\D/g, "");
        return {
          business_id: b.ttxid || b.location_id || b.uniqueid,
          name: (b.dba_name || b.ownership_name || "").trim(),
          legal_name: (b.ownership_name || "").trim(),
          address: (b.full_business_address || b.street_address || "").trim(),
          zip: (b.business_zip || b.zip_code || "94103").slice(0, 5),
          naics: naics,
          naics4: naics.slice(0, 4),
          naics_description: b.naics_code_description || `NAICS ${naics.slice(0, 4)}`,
          corridor: "Central Market",
          coordinates: b.location && b.location.coordinates ? b.location.coordinates : [-122.411, 37.778]
        };
      });
      
      const outputPath = path.join(__dirname, "..", "data", "central_market_real_businesses.json");
      fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
      console.log(`Saved ${results.length} real Central Market businesses to ${outputPath}`);
      
      console.log("\nTop 10 Businesses Sample:");
      results.slice(0, 10).forEach((b, i) => {
        console.log(`${i+1}. ${b.name} | NAICS: ${b.naics4} (${b.naics_description}) | Addr: ${b.address} | ID: ${b.business_id}`);
      });
    } catch (err) {
      console.error("Error processing response:", err);
    }
  });
}).on("error", (err) => {
  console.error("HTTP request error:", err);
});
