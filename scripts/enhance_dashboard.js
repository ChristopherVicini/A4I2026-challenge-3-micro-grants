const fs = require('fs');
const path = require('path');

const rootIndexPath = path.join(__dirname, '..', 'index.html');
const frontendIndexPath = path.join(__dirname, '..', 'frontend', 'index.html');

let rawHtml = fs.readFileSync(rootIndexPath, 'utf-8');
const isCRLF = rawHtml.includes('\r\n');
let html = rawHtml.replace(/\r\n/g, '\n');

// 1. Replace the HTML around View 1 to insert Decision Rationale and Alternative Support
const targetHtml = `        <!-- Plain English: Who Goes Down If They Close? -->
        <div class="rounded-xl border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 class="font-bold text-xs text-slate-800 flex items-center gap-2">
              <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600"></i>
              Collateral Impact Assessment: Who Goes Down If They Close?
            </h3>
            <span class="text-[11px] text-slate-500 font-medium">Derived from BEA direct requirement linkages</span>
          </div>

          <div class="p-4 bg-white space-y-3" id="v1-casualty-list">
            <!-- Dynamic Casualty List Injected Here -->
          </div>
        </div>

        <!-- Committee Memo Text Box & Actions -->
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <i data-lucide="file-check" class="w-4 h-4 text-blue-600"></i>
              Formal Loan Committee Decision Memo
            </span>
            <span class="text-[10px] font-mono text-slate-400">OEWD-FORM-2026-C3</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed bg-white p-3.5 rounded-lg border border-slate-200" id="v1-memo-text">
            <!-- Dynamic Memo -->
          </p>
          <div class="flex justify-between items-center pt-2">
            <span class="text-[11px] text-slate-500 italic">Ready to present to grant review committee</span>
            <div class="flex items-center gap-2">
              <button onclick="window.print()" class="px-3.5 py-1.5 text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg transition flex items-center gap-1.5 shadow-2xs">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i> Print 1-Page Memo
              </button>
              <button onclick="alert('✅ Loan file marked as APPROVED for Committee Sign-off!')" class="px-4 py-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center gap-1.5 shadow-xs">
                <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Approve Loan File
              </button>
            </div>
          </div>
        </div>`;

const replacementHtml = `        <!-- Underwriter Decision Rationale: Why Are We Approving or Deferring? -->
        <div class="rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 class="font-bold text-xs text-slate-800 flex items-center gap-2">
              <i data-lucide="help-circle" class="w-4 h-4 text-blue-600"></i>
              Underwriter Decision Rationale: Why Are We Approving or Deferring?
            </h3>
            <span id="v1-rationale-badge" class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
              🟢 APPROVED (KEYSTONE)
            </span>
          </div>

          <div class="p-4 bg-white flex flex-col gap-2.5">
            <div id="v1-rationale-headline" class="text-xs font-extrabold text-slate-900 flex items-center gap-2">
              <!-- Dynamic headline injected via JS -->
            </div>
            
            <div id="v1-rationale-points" class="space-y-2 text-xs text-slate-600">
              <!-- Bullet points injected via JS -->
            </div>
          </div>
        </div>

        <!-- Plain English: Who Goes Down If They Close? -->
        <div class="rounded-xl border border-slate-200 overflow-hidden">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 class="font-bold text-xs text-slate-800 flex items-center gap-2">
              <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600"></i>
              Collateral Impact Assessment: Who Goes Down If They Close?
            </h3>
            <span class="text-[11px] text-slate-500 font-medium">Derived from BEA direct requirement linkages</span>
          </div>

          <div class="p-4 bg-white space-y-3" id="v1-casualty-list">
            <!-- Dynamic Casualty List Injected Here -->
          </div>
        </div>

        <!-- Committee Memo Text Box & Actions -->
        <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col gap-3">
          <div class="flex justify-between items-center">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <i data-lucide="file-check" class="w-4 h-4 text-blue-600"></i>
              Formal Loan Committee Decision Memo
            </span>
            <span class="text-[10px] font-mono text-slate-400">OEWD-FORM-2026-C3</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed bg-white p-3.5 rounded-lg border border-slate-200" id="v1-memo-text">
            <!-- Dynamic Memo -->
          </p>
          <div class="flex justify-between items-center pt-2">
            <span class="text-[11px] text-slate-500 italic">Ready to present to grant review committee</span>
            <div class="flex items-center gap-2">
              <button onclick="window.print()" class="px-3.5 py-1.5 text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg transition flex items-center gap-1.5 shadow-2xs">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i> Print 1-Page Memo
              </button>
              <button onclick="alert('✅ Loan file marked as APPROVED for Committee Sign-off!')" class="px-4 py-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition flex items-center gap-1.5 shadow-xs">
                <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Approve Loan File
              </button>
            </div>
          </div>
        </div>

        <!-- Alternative Support Pathways & City Referrals ("How Else We Can Help That Business") -->
        <div class="rounded-xl border border-blue-200 overflow-hidden bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/40 shadow-xs">
          <div class="p-3.5 bg-blue-50/90 border-b border-blue-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div class="flex items-center gap-2.5">
              <div class="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                <i data-lucide="life-buoy" class="w-4 h-4"></i>
              </div>
              <div>
                <h3 class="font-bold text-xs text-blue-950 flex items-center gap-1.5">
                  Alternative Support & City Referral Pathways
                  <span class="px-2 py-0.5 rounded text-[9px] font-extrabold bg-blue-200 text-blue-900 tracking-wide uppercase">No Dead Ends</span>
                </h3>
                <p class="text-[10px] text-blue-700">Immediate relief programs so struggling businesses receive support even if deferred from this B2B fund</p>
              </div>
            </div>
            <button onclick="copyReferralLetter()" class="px-3 py-1.5 text-xs font-bold bg-white hover:bg-blue-50 text-blue-800 border border-blue-300 rounded-lg shadow-2xs transition flex items-center gap-1.5 shrink-0">
              <i data-lucide="mail" class="w-3.5 h-3.5"></i> Copy Referral Letter to Applicant
            </button>
          </div>

          <div class="p-4 space-y-3" id="v1-alt-support-container">
            <!-- Dynamic Support Programs Cards Injected Here -->
          </div>
        </div>`;

if (html.includes(targetHtml)) {
  html = html.replace(targetHtml, replacementHtml);
  console.log("Successfully replaced View 1 HTML components.");
} else {
  console.error("targetHtml not found in index.html!");
  process.exit(1);
}

// 2. Enhance applicantsData objects
const applicantsEnhancements = {
  "1051477-01-161": { // Cumaica
    decisionRationale: {
      headline: "Strong Approval: Keystone Roaster & Primary Wholesale Bean Supplier for 14 Local Storefronts",
      bullets: [
        "<b>Upstream Wholesale Supplier:</b> Directly supplies fresh roasted beans and packaged retail items to 14 neighboring cafes, corner grocers, and dining services along Market Street.",
        "<b>High Fiscal Return on Investment:</b> A $15,000 grant protects $420,000 in corridor annual commerce ($28:1 economic leverage) and 21 jobs at an industry-leading $714/job.",
        "<b>Community Equity Priority:</b> Anchored in high-need Census Tract 176.01 (22.4% poverty), preserving living-wage local roasting & production jobs."
      ]
    },
    altSupport: [
      {
        name: "CleanPowerSF Commercial Energy Efficiency Rebate",
        agency: "SF Public Utilities Commission (SFPUC)",
        type: "Equipment Rebate ($5,000 - $10,000)",
        desc: "Subsidizes commercial roasting exhaust electrification and high-efficiency heat insulation to lower monthly utility overhead.",
        contact: "cleanpowersf@sfwater.org • (415) 551-4730"
      },
      {
        name: "OEWD Storefront & Security Improvement Grant",
        agency: "SF Office of Economic & Workforce Development",
        type: "Direct Grant (Up to $8,000)",
        desc: "Provides matching funds for storefront glass reinforcement, exterior pedestrian lighting, and roll-up gate maintenance.",
        contact: "sfosb@sfgov.org • (415) 554-6134"
      }
    ]
  },
  "1088753-08-161": { // Sour Flour Bakery
    decisionRationale: {
      headline: "Strong Approval: Neighborhood Baking Anchor Supplying 11 Eateries and Retail Cafes",
      bullets: [
        "<b>Prevents 4-Step Domino Cascade:</b> 11 local restaurants rely on Sour Flour for morning fresh sourdough and buns; closure forces expensive par-baked industrial imports (+18% freight cost surge).",
        "<b>Culinary Workforce Pipeline:</b> Operates an active community apprenticeship and baking education program employing Tenderloin and SOMA residents.",
        "<b>Capital Efficiency:</b> Protects 16 corridor jobs at $875 per job saved with $310,000 in corridor commerce safeguarded."
      ]
    },
    altSupport: [
      {
        name: "California Rebuilding Fund / TMC Community Capital",
        agency: "TMC Community Capital (Certified CDFI)",
        type: "Low-Interest Term Loan (4.25% fixed, up to $100k)",
        desc: "Provides working capital loans to purchase commercial flour in bulk and buffer against volatile commodity ingredient spikes.",
        contact: "loans@tmccommunitycapital.org"
      },
      {
        name: "OEWD Food & Beverage Sector Apprenticeship Incentive",
        agency: "City of San Francisco Workforce Division",
        type: "Wage Subsidy ($4,000 per apprentice)",
        desc: "Reimburses 50% of apprentice wages for local residents hired through the First Source Hiring program.",
        contact: "workforce.development@sfgov.org"
      }
    ]
  },
  "1380319-02-251": { // Pump.Co
    decisionRationale: {
      headline: "Strong Approval: Critical Physical Infrastructure & Emergency Facility Maintenance Hub",
      bullets: [
        "<b>Only Walking-Distance Hardware Provider:</b> Serves 9 local commercial buildings, hotels, and restaurants for urgent plumbing, electrical, and facility repairs.",
        "<b>Eliminates Severe Operational Downtime:</b> Local maintenance contractors avoid 2-3 day delivery lag times by sourcing emergency parts locally, preventing store shutdowns.",
        "<b>High Capital Efficiency:</b> Safeguards 10 local facility support jobs at $900 per job with a modest $9,000 allocation."
      ]
    },
    altSupport: [
      {
        name: "Main Street Launch SBDC Small Business Working Capital",
        agency: "Main Street Launch (Certified CDFI)",
        type: "Microloan ($10,000 - $25,000)",
        desc: "Offers flexible inventory financing for replacement plumbing and hardware inventory without predatory interest.",
        contact: "info@mainstreetlaunch.org • (415) 888-2687"
      },
      {
        name: "SF Department of Environment Green Business Certification",
        agency: "SF Environment Department",
        type: "Free Technical Audit & Marketing Rebate ($2,500)",
        desc: "Audits hardware inventory to feature energy-efficient fixtures eligible for direct city procurement contracts.",
        contact: "greenbusiness@sfgov.org"
      }
    ]
  },
  "1071477-01-161": { // Enertia Designs
    decisionRationale: {
      headline: "Strong Approval: In Hackathon 5-25 Sweet Spot for Commercial Fabrication & Fit-Out",
      bullets: [
        "<b>Sweet Spot Upstream Fabricator:</b> Directly partners with 7 corridor storefronts and startups for custom retail fixtures, staging, and prototyping.",
        "<b>Prevents Prolonged Corridor Blight:</b> When retail spaces fail to get tenant improvements, spaces stay vacant 6-8 months longer, stalling footfall.",
        "<b>High Circulation Score:</b> Money Circulation Score of 78.5/100, safeguarding $190k in local B2B commerce."
      ]
    },
    altSupport: [
      {
        name: "SF Arts & Cultural District Commercial Workspace Relief",
        agency: "SF Planning & Grants for the Arts",
        type: "Creative Tenant Subsidy (Up to $10,000)",
        desc: "Provides rental subsidies to keep commercial fabrication and creative production spaces inside Central Market.",
        contact: "gfta@sfgov.org"
      },
      {
        name: "OEWD Commercial Lease Legal Defense & Mediation",
        agency: "Bar Association of San Francisco & OEWD",
        type: "100% Free Legal Mediation",
        desc: "Pro-bono legal counsel to negotiate commercial lease extensions and restructure back-rent deficits with building owners.",
        contact: "smallbizlease@sfgov.org"
      }
    ]
  },
  "0940334-04-001": { // Artsightful
    decisionRationale: {
      headline: "Conditional / Review: Specialized Creative Production Services with Moderate Multiplier",
      bullets: [
        "<b>Cultural District Support:</b> Provides specialized lighting, event staging, and production design for 5 local cultural venues.",
        "<b>Secondary Essential Rank:</b> While culturally vital, loss of creative staging does not immediately trigger supply bankruptcy for food or hardware stores.",
        "<b>Budget Constraint:</b> Partial allocation recommended if fund exceeds $50k or if matching arts funds are deployed."
      ]
    },
    altSupport: [
      {
        name: "SF Arts Commission (SFAC) Cultural Equity Initiative Grant",
        agency: "San Francisco Arts Commission",
        type: "Direct Grant ($25,000 - $50,000 unrestricted)",
        desc: "Designed specifically for creative studios, BIPOC cultural producers, and performance venues located in SOMA and Tenderloin.",
        contact: "sfac.grants@sfgov.org • (415) 252-2255"
      },
      {
        name: "Grants for the Arts (GFTA) Neighborhood Arts Preservation",
        agency: "City Administrator's Office",
        type: "Operational Support Grant (Up to $15,000)",
        desc: "Supports small-budget neighborhood arts production organizations serving underserved communities.",
        contact: "gfta-help@sfgov.org"
      }
    ]
  },
  "1336966-07-231": { // Bay Food Market
    decisionRationale: {
      headline: "Waitlisted: High Community Food Need, but Low Upstream B2B Supply Contagion",
      bullets: [
        "<b>Consumer Retail Leaf Node:</b> Operates primarily as an end-of-chain grocer selling to individual residents. Losing it does not shut down other businesses.",
        "<b>Better Matched with Dedicated Food Programs:</b> Dedicated grocery and food security grants exist with much larger budgets specifically for corner grocers.",
        "<b>Priority Recommendation:</b> Immediate warm hand-off to OEWD Healthy Retail SF and MEDA Adelante Micro-Loan."
      ]
    },
    altSupport: [
      {
        name: "OEWD Healthy Retail SF Initiative",
        agency: "SF Office of Economic and Workforce Development & DPH",
        type: "Equipment Grant (Up to $15,000) + Free Business Consulting",
        desc: "Provides 100% free commercial refrigeration, produce display cases, and POS software to transition corner stores into fresh food hubs.",
        contact: "healthyretail@sfgov.org • (415) 554-6969"
      },
      {
        name: "MEDA Adelante Community Microloan",
        agency: "Mission Economic Development Agency (MEDA)",
        type: "0% to 3% Interest Microloan ($5,000 - $20,000)",
        desc: "Bilingual community financing for neighborhood grocers to purchase inventory and buffer cashflow gaps without personal collateral.",
        contact: "adelante@medasf.org • (415) 282-3334"
      }
    ]
  },
  "1096064-08-161": { // Dough Bakery
    decisionRationale: {
      headline: "Waitlisted: Consumer Retail Café with Minimal Downstream B2B Dependencies",
      bullets: [
        "<b>Buyer Rather than Supplier:</b> Acts as a consumer endpoint buying wholesale goods from Cumaica and Sour Flour; no other business depends on Dough for survival.",
        "<b>Funding Upstream Protects Dough:</b> By funding Sour Flour and Cumaica, Dough's supply chain is preserved without consuming grant capital.",
        "<b>Fiscal Allocation:</b> $8,000 is better reserved for wholesale suppliers that protect 10+ businesses simultaneously."
      ]
    },
    altSupport: [
      {
        name: "SF SBDC Cash Flow & Retail Margin Optimization",
        agency: "San Francisco Small Business Development Center",
        type: "Free 1-on-1 Financial Advisory",
        desc: "Specialized retail bakery consulting to restructure vendor contracts, adjust menu pricing, and eliminate unviable low-margin SKUs.",
        contact: "sfsbdc@sfgov.org • (415) 937-7232"
      },
      {
        name: "OEWD Shared Spaces Temporary Permitting & Fee Relief",
        agency: "SF Planning & Public Works",
        type: "Permit Fee Waiver & $2,500 Parklet Grant",
        desc: "Subsidizes outdoor seating parklet maintenance to increase dining capacity and capture additional Market St footfall.",
        contact: "sharedspaces@sfgov.org"
      }
    ]
  },
  "1013800-12-141": { // Soma Park Inn
    decisionRationale: {
      headline: "Deferred: Hospitality Leaf Node with Low Multiplier and High Capital Cost",
      bullets: [
        "<b>High Capital Ask ($16,000):</b> Consumes 32% of the entire $50k corridor pool while only protecting 1 downstream booking partner.",
        "<b>Poor Cost-Per-Job Efficiency:</b> At $4,000 per job saved, it is 5.6x less efficient than approved keystone anchors.",
        "<b>No Supply Chain Contagion:</b> Other hotels in the district can absorb room demand without any vendor cascading closures."
      ]
    },
    altSupport: [
      {
        name: "SF Office of Small Business Commercial Hospitality Navigators",
        agency: "SF Office of Small Business",
        type: "City Tax & Fee Deferral Programs",
        desc: "Assists hospitality operators in restructuring gross receipts taxes, hotel room tax deferrals, and city fee waivers.",
        contact: "sfosb@sfgov.org • (415) 554-6134"
      },
      {
        name: "California Rebuilding Fund (Working Capital)",
        agency: "Community Reinvestment Fund (CDFI)",
        type: "Fixed Rate Loan (Up to $100,000)",
        desc: "Longer-term working capital designed to bridge seasonal hotel occupancy dips without depleting municipal micro-grants.",
        contact: "apply@californiarebuildingfund.org"
      }
    ]
  },
  "1375215-11-241": { // Munchies & More
    decisionRationale: {
      headline: "Deferred: End-of-Chain Convenience Bodega with Zero Upstream Contagion",
      bullets: [
        "<b>Pure Retail Endpoint:</b> Zero business-to-business wholesale connections. Closure creates no domino contagion across the corridor.",
        "<b>Substitutable Consumer Demand:</b> 3 other convenience storefronts operate within a 2-block radius to absorb local footfall.",
        "<b>Relief Alternative:</b> Direct referral to OEWD Healthy Retail SF equipment and commercial storefront grants."
      ]
    },
    altSupport: [
      {
        name: "OEWD Storefront Vandalism Relief Grant Program",
        agency: "SF Office of Economic and Workforce Development",
        type: "Direct Grant ($2,000 - $4,000)",
        desc: "Reimburses immediate out-of-pocket costs for broken storefront windows, door repairs, and security vandalism incidents.",
        contact: "sfosb@sfgov.org • (415) 554-6134"
      },
      {
        name: "MEDA Adelante Small Business Working Capital",
        agency: "Mission Economic Development Agency",
        type: "0% Interest Microloan ($5,000)",
        desc: "Quick-turnaround microloans for corner stores to replenish beverage and shelf inventory without predatory cash advance debt.",
        contact: "adelante@medasf.org"
      }
    ]
  },
  "1293880-12-211": { // Baart Programs
    decisionRationale: {
      headline: "Redirected: Specialized Clinical Healthcare Eligible for Dedicated DPH Funding",
      bullets: [
        "<b>Outside Commercial Micro-Grant Scope:</b> Healthcare clinics are funded through public health contracts and Medi-Cal reimbursement schedules.",
        "<b>Multi-Million Dollar Health Programs Available:</b> Commercial corridor micro-grants cannot effectively resolve clinical or pharmaceutical budget deficits.",
        "<b>Zero B2B Supply Risk:</b> No commercial restaurants or shops purchase supplies from Baart Programs."
      ]
    },
    altSupport: [
      {
        name: "SF Department of Public Health (DPH) Behavioral Health Facility Grant",
        agency: "San Francisco Department of Public Health",
        type: "Direct Capital & Clinical Services Contract ($50,000+)",
        desc: "Dedicated clinical operating grants for certified substance use disorder and community outpatient clinics.",
        contact: "dph.contracts@sfdph.org • (415) 554-2500"
      },
      {
        name: "California Health Facilities Financing Authority (CHFFA)",
        agency: "State of California State Treasurer's Office",
        type: "HELP II Low-Interest Loan (3% fixed, up to $2,000,000)",
        desc: "Low-interest loans for non-profit health facilities to finance tenant improvements, clinical equipment, and lease refinancing.",
        contact: "chffa@treasurer.ca.gov"
      }
    ]
  },
  "1397018-08-251": { // The Ballroom Venue
    decisionRationale: {
      headline: "Deferred: Event Venue with High Cost-Per-Job and Minimal Commercial Interdependence",
      bullets: [
        "<b>Low Fiscal Efficiency ($7,500/job):</b> Requesting $15,000 while protecting only 2 jobs, yielding the lowest ROI in the applicant pool.",
        "<b>Zero Upstream Supply Impact:</b> Does not manufacture or wholesale goods to any corridor businesses.",
        "<b>Better Aligned with Entertainment & Arts Grants:</b> Eligible for SF Arts Commission and SF Office of Small Business nightlife initiatives."
      ]
    },
    altSupport: [
      {
        name: "SF Entertainment Commission Venue Safety & Operations Subsidy",
        agency: "San Francisco Entertainment Commission",
        type: "Permit Subsidies & Operational Grants (Up to $10,000)",
        desc: "Assists live event and nightlife venues with sound attenuation, crowd management compliance, and security fee relief.",
        contact: "entertainment.commission@sfgov.org • (415) 554-6678"
      },
      {
        name: "San Francisco Arts Commission Cultural Equity Grants",
        agency: "San Francisco Arts Commission",
        type: "Community Event & Performance Grant ($15,000 - $30,000)",
        desc: "Funds historic and community performance venues activating commercial spaces along Mission and Market Streets.",
        contact: "sfac.grants@sfgov.org"
      }
    ]
  }
};

// Inject enhancements into JavaScript by mapping them after applicantsData definition
const dataEndMarker = `    let currentApplicant = applicantsData[0];`;

const enhancementInjection = `    // Attach Decision Rationale and Alternative Support Pathways
    const enhancementsMap = ${JSON.stringify(applicantsEnhancements, null, 2)};
    applicantsData.forEach(app => {
      if (enhancementsMap[app.id]) {
        app.decisionRationale = enhancementsMap[app.id].decisionRationale;
        app.altSupport = enhancementsMap[app.id].altSupport;
      }
    });

    let currentApplicant = applicantsData[0];`;

if (html.includes(dataEndMarker)) {
  html = html.replace(dataEndMarker, enhancementInjection);
  console.log("Successfully attached enhancementsMap to applicantsData.");
} else {
  console.error("dataEndMarker not found!");
  process.exit(1);
}

// 3. Update renderView1 in JavaScript to render Decision Rationale and Alternative Support
const oldRenderView1Code = `      // Render Casualty List
      const casualtyEl = document.getElementById("v1-casualty-list");
      if (currentApplicant.casualtyList && currentApplicant.casualtyList.length > 0) {
        casualtyEl.innerHTML = currentApplicant.casualtyList.map((item, idx) => \`
          <div class="flex items-start justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
            <div class="flex items-start gap-2">
              <span class="w-5 h-5 rounded-full bg-red-100 text-red-700 font-bold flex items-center justify-center shrink-0 text-[10px]">
                \${idx + 1}
              </span>
              <div>
                <span class="font-bold text-slate-900">\${item.name}</span>
                <p class="text-[11px] text-slate-500 mt-0.5">\${item.impact}</p>
              </div>
            </div>
            <span class="font-mono font-bold text-slate-700 bg-white px-2 py-1 rounded border border-slate-200 text-[11px]">
              \${item.spend}
            </span>
          </div>
        \`).join("");
      } else {
        casualtyEl.innerHTML = \`<p class="text-xs text-slate-400 italic">No significant downstream commercial buyers identified (leaf retail node).</p>\`;
      }

      document.getElementById("v1-memo-text").innerHTML = currentApplicant.memo;
      lucide.createIcons();
    }`;

const newRenderView1Code = `      // Render Decision Rationale (Why are we approving or deferring?)
      const rationaleBadge = document.getElementById("v1-rationale-badge");
      const rationaleHeadline = document.getElementById("v1-rationale-headline");
      const rationalePoints = document.getElementById("v1-rationale-points");

      if (currentApplicant.decisionRationale) {
        if (currentApplicant.trafficLight === "APPROVE") {
          rationaleBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300";
          rationaleBadge.innerText = "🟢 APPROVED (KEYSTONE)";
          rationaleHeadline.className = "text-xs font-extrabold text-emerald-950 flex items-center gap-2";
        } else if (currentApplicant.trafficLight === "REVIEW") {
          rationaleBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-300";
          rationaleBadge.innerText = "🟡 CONDITIONAL / WAITLIST";
          rationaleHeadline.className = "text-xs font-extrabold text-amber-950 flex items-center gap-2";
        } else {
          rationaleBadge.className = "px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-700 border border-slate-300";
          rationaleBadge.innerText = "🔴 DEFERRED / RE-ROUTE";
          rationaleHeadline.className = "text-xs font-extrabold text-slate-900 flex items-center gap-2";
        }

        rationaleHeadline.innerHTML = \`<span>\${currentApplicant.decisionRationale.headline}</span>\`;
        rationalePoints.innerHTML = currentApplicant.decisionRationale.bullets.map(b => \`
          <div class="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
            <div class="text-[11px] text-slate-700 leading-snug">\${b}</div>
          </div>
        \`).join("");
      }

      // Render Casualty List
      const casualtyEl = document.getElementById("v1-casualty-list");
      if (currentApplicant.casualtyList && currentApplicant.casualtyList.length > 0) {
        casualtyEl.innerHTML = currentApplicant.casualtyList.map((item, idx) => \`
          <div class="flex items-start justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
            <div class="flex items-start gap-2">
              <span class="w-5 h-5 rounded-full bg-red-100 text-red-700 font-bold flex items-center justify-center shrink-0 text-[10px]">
                \${idx + 1}
              </span>
              <div>
                <span class="font-bold text-slate-900">\${item.name}</span>
                <p class="text-[11px] text-slate-500 mt-0.5">\${item.impact}</p>
              </div>
            </div>
            <span class="font-mono font-bold text-slate-700 bg-white px-2 py-1 rounded border border-slate-200 text-[11px]">
              \${item.spend}
            </span>
          </div>
        \`).join("");
      } else {
        casualtyEl.innerHTML = \`<p class="text-xs text-slate-400 italic">No significant downstream commercial buyers identified (leaf retail node).</p>\`;
      }

      document.getElementById("v1-memo-text").innerHTML = currentApplicant.memo;

      // Render Alternative Support Pathways ("How Else We Can Help That Business")
      const altContainer = document.getElementById("v1-alt-support-container");
      if (currentApplicant.altSupport && currentApplicant.altSupport.length > 0) {
        altContainer.innerHTML = currentApplicant.altSupport.map((prog, idx) => \`
          <div class="p-3.5 rounded-xl bg-white border border-blue-100 hover:border-blue-300 transition flex flex-col md:flex-row justify-between items-start md:items-center gap-3 shadow-2xs">
            <div class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-lg bg-blue-100 text-blue-800 font-extrabold flex items-center justify-center shrink-0 text-xs">
                \${idx + 1}
              </span>
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="font-bold text-xs text-slate-900">\${prog.name}</span>
                  <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">\${prog.type}</span>
                </div>
                <div class="text-[10px] text-blue-700 font-medium mt-0.5">Administered by: \${prog.agency}</div>
                <p class="text-[11px] text-slate-600 mt-1 leading-relaxed">\${prog.desc}</p>
                <div class="text-[10px] text-slate-400 font-mono mt-1">Contact: \${prog.contact}</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 self-end md:self-center">
              <button onclick="alert('Routing referral package for \${currentApplicant.name} to \${prog.name}...') " class="px-3 py-1.5 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg border border-blue-200 transition flex items-center gap-1 shadow-2xs">
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Connect to Partner
              </button>
            </div>
          </div>
        \`).join("");
      } else {
        altContainer.innerHTML = \`<p class="text-xs text-slate-400 italic">No alternative referrals necessary at this stage.</p>\`;
      }

      lucide.createIcons();
    }

    // Copy Official Referral Letter Template to Clipboard
    function copyReferralLetter() {
      if (!currentApplicant) return;
      const isApproved = currentApplicant.trafficLight === "APPROVE";
      
      let letterBody = "=========================================================\\n" +
        "OFFICIAL CITY NOTIFICATION & RELIEF REFERRAL DOSSIER\\n" +
        "Office of Economic and Workforce Development (OEWD)\\n" +
        "=========================================================\\n\\n" +
        "DATE: " + new Date().toLocaleDateString() + "\\n" +
        "TO: Management of " + currentApplicant.name + "\\n" +
        "ADDRESS: " + currentApplicant.address + "\\n" +
        "SUBJECT: " + (isApproved ? "Notice of Grant Recommendation & Corridor Anchor Resources" : "Update on Micro-Grant File & Immediate City Relief Pathways") + "\\n\\n" +
        "Dear Business Owner,\\n\\n" +
        "Thank you for your application to the Central Market Small Business Resilience Micro-Grant Fund.\\n\\n";

      if (isApproved) {
        letterBody += "We are pleased to inform you that your grant file has been RECOMMENDED FOR APPROVAL for $" + currentApplicant.requested.toLocaleString() + ".\\n\\n" +
          "UNDERWRITING RATIONALE:\\n" +
          "Your business serves as a verified keystone anchor in Central Market, directly supplying " + currentApplicant.partnersCount + " downstream corridor storefronts. Protecting your operations preserves an estimated " + currentApplicant.payrollRisk + " in corridor payroll.\\n\\n" +
          "COMPLEMENTARY CITY PROGRAMS TO LOWER YOUR OVERHEAD:\\n";
      } else {
        letterBody += "We are writing to provide a transparent update on your micro-grant file. Under this specific $50,000 pilot fund, grant capital is mathematically allocated to upstream wholesale and maintenance hubs whose sudden default triggers catastrophic cascading closures across other businesses.\\n\\n" +
          "Because your business operates primarily as a consumer-facing retail/service anchor rather than an upstream B2B distributor, your application is currently waitlisted/deferred under this specific round.\\n\\n" +
          "WE RECOGNIZE THAT YOU ARE STRUGGLING, AND WE WILL NOT LEAVE YOU WITHOUT HELP. We have pre-matched your business with dedicated city support programs specifically structured for your sector:\\n\\n" +
          "TAILORED CITY & CDFI SUPPORT PATHWAYS:\\n";
      }

      (currentApplicant.altSupport || []).forEach((prog, i) => {
        letterBody += "\\n" + (i + 1) + ". " + prog.name + "\\n" +
          "   - Program Type: " + prog.type + "\\n" +
          "   - Administering Agency: " + prog.agency + "\\n" +
          "   - Benefit: " + prog.desc + "\\n" +
          "   - Direct Intake Contact: " + prog.contact + "\\n";
      });

      letterBody += "\\n---------------------------------------------------------\\n" +
        "NEXT STEPS: An OEWD Small Business Navigator will follow up with you directly to assist in submitting expedited applications to these referral partners.\\n\\n" +
        "Sincerely,\\n" +
        "Central Market Underwriting & Small Business Relief Committee\\n" +
        "City and County of San Francisco";

      navigator.clipboard.writeText(letterBody).then(() => {
        alert("📋 Official Referral Letter copied to clipboard!\\n\\nYou can now paste this directly into an email or formal letter to " + currentApplicant.name + ".");
      }).catch(err => {
        alert("Referral letter ready for copying.");
      });
    }`;

if (html.includes(oldRenderView1Code)) {
  html = html.replace(oldRenderView1Code, newRenderView1Code);
  console.log("Successfully replaced oldRenderView1Code with new rationale and referral logic.");
} else {
  console.error("oldRenderView1Code not found!");
  process.exit(1);
}

// Convert back to CRLF if original file was CRLF
const finalHtml = isCRLF ? html.replace(/\n/g, '\r\n') : html;

// 4. Save to index.html and frontend/index.html
fs.writeFileSync(rootIndexPath, finalHtml, 'utf-8');
fs.writeFileSync(frontendIndexPath, finalHtml, 'utf-8');

console.log("Updated both index.html and frontend/index.html successfully!");
