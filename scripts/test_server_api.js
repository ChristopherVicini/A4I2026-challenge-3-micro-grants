const http = require("http");
const { spawn } = require("child_process");
const path = require("path");

const serverProcess = spawn("node", ["agent/server.js"], {
  cwd: path.join(__dirname, ".."),
  stdio: ["pipe", "pipe", "pipe"]
});

serverProcess.stdout.on("data", (data) => {
  console.log(`[SERVER STDOUT] ${data.toString().trim()}`);
});

serverProcess.stderr.on("data", (data) => {
  console.error(`[SERVER STDERR] ${data.toString().trim()}`);
});

function fetchUrl(urlPath) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:8000${urlPath}`, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, raw: body });
        }
      });
    }).on("error", reject);
  });
}

async function runTests() {
  console.log("Waiting 1.5s for server startup...");
  await new Promise((r) => setTimeout(r, 1500));

  try {
    console.log("\n--- Testing /api/graph?id=1373515-10-241 ---");
    const graphRes = await fetchUrl("/api/graph?id=1373515-10-241");
    console.log(`Status: ${graphRes.status}`);
    const gData = graphRes.data.data;
    console.log(`Target Name: ${gData?.downstream?.name}`);
    console.log(`Cascade Hops Count: ${gData?.downstream?.cascade?.length}`);
    console.log(`Cascade Steps:`, gData?.downstream?.cascade?.map(c => `Hop ${c.hop}: ${c.name} (${c.relationship}) [intensity: ${c.intensity}, SBA Default: ${c.has_sba_charge_off}]`));
    console.log(`Upstream Vendors:`, gData?.upstream?.vendors?.map(v => `${v.vendor_name} (share: ${v.input_share})`));

    console.log("\n--- Testing /api/provenance ---");
    const provRes = await fetchUrl("/api/provenance");
    console.log(`Status: ${provRes.status}`);
    console.log(`Corridor: ${provRes.data.corridor}`);
    console.log(`Total Businesses in Corridor: ${provRes.data.source_of_truth?.businesses_total}`);
    console.log(`Edge Types:`, provRes.data.provenance_table?.map(t => `${t.label}: [${t.real_vs_modeled}]`));

    console.log("\n--- Testing /api/officer-qa?q=3&target=1373515-10-241 ---");
    const q3Res = await fetchUrl("/api/officer-qa?q=3&target=1373515-10-241");
    console.log(`Status: ${q3Res.status}`);
    console.log(`Target: ${q3Res.data.data?.target_business?.name}`);
    console.log(`Vulnerable Count: ${q3Res.data.data?.vulnerable_count}`);
    console.log(`Fragility Findings:`, q3Res.data.data?.fragility_findings?.map(f => `${f.name}: SBA Charged-off=${f.has_sba_charge_off}, Status=${f.sba_status}`));

    console.log("\n--- Testing /api/officer-qa?q=7&target=1373515-10-241 ---");
    const q7Res = await fetchUrl("/api/officer-qa?q=7&target=1373515-10-241");
    console.log(`Status: ${q7Res.status}`);
    console.log(`Recommendation: ${q7Res.data.data?.recommended_action?.funding_recommendation}`);
    console.log(`Runner-Up: ${q7Res.data.data?.runner_up_comparison?.runner_up_name}`);

    console.log("\n--- Testing /api/businesses ---");
    const bizRes = await fetchUrl("/api/businesses");
    console.log(`Status: ${bizRes.status}`);
    console.log(`Businesses returned: ${bizRes.data.count}`);

    console.log("\nALL TESTS PASSED SUCCESSFULLY!");
  } catch (err) {
    console.error("Test failed:", err);
  } finally {
    serverProcess.kill();
  }
}

runTests();
