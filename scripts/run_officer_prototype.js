/**
 * Runner Script: Officer Q&A & Grant Memo Generator Prototype
 * Challenge 3: Community Economic Resilience & Micro-Grants
 *
 * Usage:
 *   node scripts/run_officer_prototype.js
 *   node scripts/run_officer_prototype.js --target "Cumaica Coffee" --budget 50000 --grant 20000
 */

const fs = require("fs");
const path = require("path");
const { OfficerQAEngine } = require("../agent/tools/officer_qa_engine");

const args = process.argv.slice(2);
let target = null;
let budget = 50000;
let grant = 25000;

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--target" && args[i + 1]) target = args[++i];
  if (args[i] === "--budget" && args[i + 1]) budget = parseFloat(args[++i]);
  if (args[i] === "--grant" && args[i + 1]) grant = parseFloat(args[++i]);
}

const engine = new OfficerQAEngine();
const result = engine.answerAllOfficerQuestions(target, budget);

console.log("================================================================================");
console.log("🏙️  CHALLENGE 3: COMMUNITY ECONOMIC RESILIENCE — EXECUTIVE OFFICER PROTOTYPE");
console.log("   San Francisco Office of Economic & Workforce Development (OEWD)");
console.log("   Mode: PROACTIVE KEYSTONE TRIAGE (No Prior Applicant List Required)");
console.log("================================================================================\n");

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("❓ QUESTION 1: 'If I fund nobody, which closure does the most damage?'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log(`📌 ${result.q1_damage.headline}`);
console.log(`   Rationale: ${result.q1_damage.details.rationale}`);
console.log(`   Direct & Indirect Businesses Exposed: ${result.q1_damage.details.total_businesses_exposed}`);
console.log(`   Estimated Annual Local Trade at Risk: ${result.q1_damage.details.estimated_annual_local_trade_at_risk}`);
console.log("   Top Ranked Corridor Keystones:");
result.q1_damage.ranked_candidates.slice(0, 5).forEach((c, idx) => {
  console.log(`     ${idx + 1}. ${c.name} (${c.address}) — ${c.totalDownstream} businesses downstream | Intensity: ${c.totalIntensity}`);
});
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("❓ QUESTION 2: 'Show me why this one and not that one.'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
const comp = result.q2_compare.comparison;
console.log(`⚖️  Primary: ${comp.primary.name} vs. Runner-Up: ${comp.runner_up.name}`);
console.log(`   - ${comp.primary.name}: ${comp.primary.total_downstream} downstream businesses (${comp.primary.hop1_count} direct, ${comp.primary.hop2_count} second-order) | Intensity: ${comp.primary.intensity_sum}`);
console.log(`   - ${comp.runner_up.name}: ${comp.runner_up.total_downstream} downstream businesses (${comp.runner_up.hop1_count} direct, ${comp.runner_up.hop2_count} second-order) | Intensity: ${comp.runner_up.intensity_sum}`);
console.log(`   Decision: ${result.q2_compare.decision_rationale}`);
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("❓ QUESTION 3: 'This applicant has suppliers downstream. Are any of them fragile?'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log(`🔍 Seed Business Evaluated: ${result.q3_fragility.seed_business}`);
console.log(`   ${result.q3_fragility.fragile_analysis.finding}`);
console.log("   Sample Fragile Buyers at Risk of Cascade Failure:");
result.q3_fragility.fragile_analysis.sample_fragile_buyers.forEach(b => {
  console.log(`     • ${b.name} (NAICS ${b.naics4}) — Cash runway ~${b.cash_runway_estimate_weeks} wks | Fragility: [${b.fragility_rating}]`);
});
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("❓ QUESTION 4: 'Nobody at the far end of that chain applied. Should they have?'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log(`📢 ${result.q4_unaware.finding}`);
console.log(`   Explanation: ${result.q4_unaware.explanation}`);
console.log("   Unaware Second-Order Commercial Venues:");
result.q4_unaware.unaware_second_hop_businesses.forEach(u => {
  console.log(`     • ${u.business_name} (${u.address}) — Depends via: ${u.depends_via} (Intensity: ${u.link_intensity})`);
});
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("❓ QUESTION 5: 'What does $8,000 actually change?'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log(`💵 Working Capital Runway: ${result.q5_grant_impact.assumptions.working_capital_runway}`);
console.log(`📉 Probability Shift: ${result.q5_grant_impact.assumptions.failure_probability_shift}`);
console.log(`🛡️  Protected Value: ${result.q5_grant_impact.assumptions.protected_downstream_trade}`);
console.log(`⚠️  Sensitivity: ${result.q5_grant_impact.sensitivity_analysis.if_supplier_easily_replaceable}`);
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("❓ QUESTION 6: 'Whose neighborhood does this help?'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log(`📍 Corridor: ${result.q6_equity.corridor} (Tracts: ${result.q6_equity.census_tracts.join(", ")})`);
console.log(`   Poverty Rate: ${result.q6_equity.neighborhood_demographics.poverty_rate}`);
console.log(`   Transit Dependency: ${result.q6_equity.neighborhood_demographics.transit_dependency}`);
console.log(`   Public Assistance: ${result.q6_equity.neighborhood_demographics.household_assistance_snap}`);
console.log(`   Verdict: ${result.q6_equity.equity_audit_verdict.verdict} — ${result.q6_equity.equity_audit_verdict.rationale}`);
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("❓ QUESTION 7: 'Write it up. I present Friday.'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
const memoPath = path.join(__dirname, "..", "grant_memo_friday_presentation.md");
fs.writeFileSync(memoPath, result.q7_memo.memo_markdown, "utf8");
console.log(`✅ Grant Memo generated and saved to: ${memoPath}`);
console.log("================================================================================");
