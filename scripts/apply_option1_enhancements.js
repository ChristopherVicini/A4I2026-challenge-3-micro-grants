const fs = require('fs');
const path = require('path');

const targetFile = path.join(__dirname, 'consolidate_option1.js');
let code = fs.readFileSync(targetFile, 'utf8');

console.log('Original consolidate_option1.js length:', code.length);

// 1. ENHANCED CSS
const cssIdx = code.indexOf('.custom-marker:hover');
if (cssIdx === -1) {
  console.error('Could not find .custom-marker:hover');
  process.exit(1);
}
const cssClose = code.indexOf('}', cssIdx);
if (cssClose === -1) {
  console.error('Could not find closing brace for .custom-marker:hover');
  process.exit(1);
}

const cssAdditions = `
    /* Animated Supply Flow Lines */
    @keyframes flowOutbound {
      from { stroke-dashoffset: 24; }
      to { stroke-dashoffset: 0; }
    }
    @keyframes flowInbound {
      from { stroke-dashoffset: 0; }
      to { stroke-dashoffset: 24; }
    }
    .supply-line-outbound {
      stroke-dasharray: 6, 6;
      animation: flowOutbound 1.2s linear infinite;
    }
    .supply-line-inbound {
      stroke-dasharray: 6, 6;
      animation: flowInbound 1.2s linear infinite;
    }
    /* Dynamic Map Marker Roles */
    .marker-hub {
      box-shadow: 0 0 0 5px rgba(37, 99, 235, 0.45), 0 6px 14px rgba(30, 58, 138, 0.4);
      transform: scale(1.28);
      z-index: 9000 !important;
      animation: hubPulse 2s infinite;
    }
    @keyframes hubPulse {
      0%, 100% { box-shadow: 0 0 0 5px rgba(37, 99, 235, 0.45), 0 6px 14px rgba(30, 58, 138, 0.4); }
      50% { box-shadow: 0 0 0 10px rgba(37, 99, 235, 0.15), 0 8px 18px rgba(30, 58, 138, 0.5); }
    }
    .marker-buyer {
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.35), 0 4px 10px rgba(6, 95, 70, 0.25);
      z-index: 8000 !important;
      border: 2px solid #10b981 !important;
    }
    .marker-supplier {
      box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.35), 0 4px 10px rgba(91, 33, 182, 0.25);
      z-index: 8000 !important;
      border: 2px solid #8b5cf6 !important;
    }
    .marker-dimmed {
      opacity: 0.35 !important;
      filter: grayscale(85%);
      transform: scale(0.85);
      z-index: 1000 !important;
      transition: all 0.3s ease;
    }
    .marker-dimmed:hover {
      opacity: 0.9 !important;
      filter: grayscale(0%);
      transform: scale(1.05);
      z-index: 5000 !important;
    }
    /* Flow Midpoint Badges */
    .flow-badge-buyer {
      background: rgba(6, 78, 59, 0.92);
      color: #ecfdf5;
      font-size: 10px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 9999px;
      border: 1px solid rgba(52, 211, 153, 0.6);
      box-shadow: 0 2px 6px rgba(0,0,0,0.25);
      white-space: nowrap;
    }
    .flow-badge-supplier {
      background: rgba(76, 29, 149, 0.92);
      color: #f5f3ff;
      font-size: 10px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 9999px;
      border: 1px solid rgba(167, 139, 250, 0.6);
      box-shadow: 0 2px 6px rgba(0,0,0,0.25);
      white-space: nowrap;
    }`;

code = code.substring(0, cssClose + 1) + cssAdditions + code.substring(cssClose + 1);
console.log('✅ CSS additions injected');

// 2. ENHANCED HTML (Map container and Connected Ribbon)
const htmlStart = code.indexOf('id="map-container-box"');
const htmlParentStart = code.lastIndexOf('<div', htmlStart);
const htmlEnd = code.indexOf('<!-- Underwriter Decision Rationale: Why Are We Approving or Deferring? -->');

if (htmlParentStart === -1 || htmlEnd === -1) {
  console.error('Could not find HTML map section anchors');
  process.exit(1);
}

const htmlReplacement = `<div id="map-container-box" class="rounded-xl border border-slate-200 overflow-hidden shadow-2xs bg-white">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
              </div>
              <div>
                <h3 class="font-bold text-xs text-slate-900 flex items-center gap-2 flex-wrap">
                  Interactive Corridor Footprint & Commercial Supply Web
                  <span id="v1-map-transit" class="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    Market & 7th St (Civic Center BART)
                  </span>
                </h3>
              </div>
            </div>
            
            <div class="flex items-center gap-2 flex-wrap self-end md:self-center">
              <!-- Animated Edge Filter Pills -->
              <div class="bg-slate-200/90 p-0.5 rounded-lg flex text-[10px] font-extrabold shadow-2xs">
                <button id="conn-filter-all" onclick="setConnectionFilter('ALL')" class="px-2.5 py-1 rounded-md bg-blue-600 text-white transition shadow-2xs">
                  All Links (<span id="conn-count-all">0</span>)
                </button>
                <button id="conn-filter-suppliers" onclick="setConnectionFilter('SUPPLIERS')" class="px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition">
                  🚚 Upstream (<span id="conn-count-suppliers">0</span>)
                </button>
                <button id="conn-filter-buyers" onclick="setConnectionFilter('BUYERS')" class="px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition">
                  📦 Downstream (<span id="conn-count-buyers">0</span>)
                </button>
              </div>

              <!-- Map View Toggle -->
              <div class="bg-slate-200/80 p-0.5 rounded-lg flex text-[11px] font-bold">
                <button id="map-mode-corridor" onclick="setMapMode('corridor')" class="px-2.5 py-1 rounded-md bg-blue-600 text-white transition shadow-2xs">
                  Corridor Cluster (All 11)
                </button>
                <button id="map-mode-storefront" onclick="setMapMode('storefront')" class="px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition">
                  Google Maps Storefront
                </button>
              </div>
              <a id="v1-gmaps-link" href="https://maps.google.com" target="_blank" rel="noopener noreferrer" 
                class="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg transition flex items-center gap-1 shadow-2xs">
                <i data-lucide="external-link" class="w-3.5 h-3.5 text-blue-600"></i> Open in Google Maps
              </a>
            </div>
          </div>

          <!-- Map Viewports -->
          <div class="relative w-full h-[360px] bg-slate-100">
            <!-- Mode 1: Leaflet Interactive Cluster Map with supply lines & all 11 pins -->
            <div id="corridor-leaflet-map" class="w-full h-full z-10"></div>

            <!-- Mode 2: Google Maps Embed iframe -->
            <iframe id="v1-gmap-iframe" class="hidden w-full h-full border-0 z-20" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src=""></iframe>

            <!-- Legend Overlay for Corridor Map -->
            <div id="map-legend-overlay" class="absolute bottom-2 left-2 z-[400] bg-white/95 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-slate-200/80 shadow-xs text-[10px] space-y-1">
              <div class="font-bold text-slate-700 flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block animate-ping"></span>
                <span>Commercial Supply Relationships:</span>
              </div>
              <div class="flex items-center gap-2.5 flex-wrap">
                <span class="flex items-center gap-1 text-slate-800 font-bold"><span class="w-2.5 h-2.5 rounded-full bg-blue-600 border border-white"></span> ⭐ Selected Hub</span>
                <span class="flex items-center gap-1 text-emerald-800 font-bold"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white"></span> 📦 Downstream Buyer</span>
                <span class="flex items-center gap-1 text-purple-800 font-bold"><span class="w-2.5 h-2.5 rounded-full bg-purple-500 border border-white"></span> 🚚 Upstream Supplier</span>
                <span class="flex items-center gap-1 text-slate-400 font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-slate-300"></span> Other Corridors</span>
              </div>
              <div class="text-[9px] text-slate-500 border-t border-slate-100 pt-0.5 flex items-center gap-3">
                <span class="flex items-center gap-1"><span class="w-3 h-0.5 bg-emerald-500 inline-block"></span> Green dash = Sells To</span>
                <span class="flex items-center gap-1"><span class="w-3 h-0.5 bg-purple-500 inline-block"></span> Purple dash = Buys From</span>
                <span class="text-blue-600 font-bold">Labels show $/yr & walking time</span>
              </div>
            </div>
          </div>

          <!-- Connected Corridor Ecosystem Ribbon (Intuitive Commercial Pipeline) -->
          <div id="v1-connected-network-ribbon" class="p-4 bg-slate-50/70 border-t border-slate-200 space-y-3">
            <!-- Dynamic 3-Column Pipeline Rendered by JavaScript -->
          </div>
        </div>

        `;

code = code.substring(0, htmlParentStart) + htmlReplacement + code.substring(htmlEnd);
console.log('✅ HTML section replaced');

// 3. ENHANCED JAVASCRIPT
const jsStart = code.indexOf('let leafletSupplyLines = [];');
const jsEnd = code.indexOf('// TRIAGE FILTER & SORT CONTROLS');

if (jsStart === -1 || jsEnd === -1) {
  console.error('Could not find JS section bounds');
  process.exit(1);
}

const jsReplacement = `// 23 Validated Pairwise Commercial Supply Edges Linking all 11 Mid-Market Businesses
    const corridorSupplyEdges = [
      // Cumaica Coffee Roasters (Hub)
      { from: "1051477-01-161", to: "1336966-07-231", spend: "$36,400/yr", commodity: "Wholesale Roasted Beans & Packaged Coffee", desc: "Daily retail grocery coffee display & hot drip service" },
      { from: "1051477-01-161", to: "1096064-08-161", spend: "$28,800/yr", commodity: "Espresso Beans & Cold Brew Extracts", desc: "Exclusive house roast beans for morning pastry service" },
      { from: "1051477-01-161", to: "1013800-12-141", spend: "$18,500/yr", commodity: "Hospitality Coffee Packs & In-Room Amenities", desc: "Contracted hotel lobby drip & guest room amenities" },
      { from: "1051477-01-161", to: "1375215-11-241", spend: "$14,200/yr", commodity: "Packaged 12oz Beans & Canned Nitro Brews", desc: "Grab-and-go convenience cooler inventory" },

      // Sour Flour Bakery (Hub)
      { from: "1088753-08-161", to: "1096064-08-161", spend: "$42,000/yr", commodity: "Artisan Sourdough Starter & Parbaked Loaves", desc: "Base sourdough stock & rustic wholesale loaves" },
      { from: "1088753-08-161", to: "1336966-07-231", spend: "$31,500/yr", commodity: "Daily Sourdough Boules & Baguettes", desc: "Fresh artisan bakery aisle vendor consignment" },
      { from: "1088753-08-161", to: "1013800-12-141", spend: "$16,800/yr", commodity: "Breakfast Rolls & Banquet Pastries", desc: "Daily breakfast service delivery for hotel guests" },
      { from: "1088753-08-161", to: "1375215-11-241", spend: "$11,200/yr", commodity: "Sliced Artisan Loaves & Sandwich Bread", desc: "Weekly shelf restock for neighborhood deli counter" },

      // Pump.Co Hardware & Services (Hub)
      { from: "1380319-02-251", to: "1013800-12-141", spend: "$22,400/yr", commodity: "Plumbing Fixtures, HVAC Filters & Hardware", desc: "On-demand facility maintenance supplies & plumbing parts" },
      { from: "1380319-02-251", to: "1336966-07-231", spend: "$12,800/yr", commodity: "Commercial Refrigeration Maintenance & Tooling", desc: "Cooler condenser gaskets, filters, and display case hardware" },
      { from: "1380319-02-251", to: "1397018-08-251", spend: "$19,600/yr", commodity: "Staging Hardware, Rigging Brackets & Fasteners", desc: "Event stage rigging materials and acoustic panel fasteners" },
      { from: "1380319-02-251", to: "1293880-12-211", spend: "$8,500/yr", commodity: "Facility Sanitation Fixtures & Safety Hardware", desc: "ADA handrails, sanitation dispensers and clinic hardware" },
      { from: "1380319-02-251", to: "1088753-08-161", spend: "$14,500/yr", commodity: "Commercial Oven Valves & Gas Line Maintenance", desc: "Quarterly preventative maintenance & certified high-temp parts" },

      // Enertia Designs Inc (Hub)
      { from: "1071477-01-161", to: "1397018-08-251", spend: "$27,500/yr", commodity: "Acoustic Baffles, Stage Layout & Lighting Truss Design", desc: "Custom modular event staging fabrication and CAD engineering" },
      { from: "1071477-01-161", to: "0940334-04-001", spend: "$18,200/yr", commodity: "Studio Set Framing & Rapid Prototype 3D Prints", desc: "Modular set pieces and custom camera mounting fixtures" },
      { from: "1071477-01-161", to: "1051477-01-161", spend: "$6,800/yr", commodity: "Café Seating Modular Fixtures & Storefront Branding", desc: "Custom outdoor parklet tables and interior merchandise racks" },
      { from: "1071477-01-161", to: "1380319-02-251", spend: "$8,200/yr", commodity: "CNC Machining Blueprints & CAD Tooling Specs", desc: "Custom bracket schematics and industrial design specifications" },

      // Artsightful Production Studio (Hub)
      { from: "0940334-04-001", to: "1397018-08-251", spend: "$15,400/yr", commodity: "Event Videography, Live Streaming & Stage Visuals", desc: "Multi-camera live streaming and concert visual projections" },
      { from: "0940334-04-001", to: "1071477-01-161", spend: "$9,200/yr", commodity: "Product Photography & 3D Render Digital Media", desc: "High-resolution catalog media for industrial design portfolios" },

      // Bay Food Market (Hub)
      { from: "1336966-07-231", to: "1293880-12-211", spend: "$7,800/yr", commodity: "Patient Nutrition Snacks, Juices & Clinic Supplies", desc: "Scheduled weekly delivery of nutritional support items" },
      { from: "1336966-07-231", to: "1013800-12-141", spend: "$9,500/yr", commodity: "Lobby Grab-&-Go Sundries & Emergency Produce", desc: "Emergency pantry supplies and guest convenience items" },

      // Dough Specialty Bakery (Outbound to Venue)
      { from: "1096064-08-161", to: "1397018-08-251", spend: "$16,500/yr", commodity: "Catering Desserts, Cake Bites & VIP Event Platters", desc: "Contracted dessert bar catering for weekend corporate galas" },

      // Munchies & More Market
      { from: "1375215-11-241", to: "1293880-12-211", spend: "$5,200/yr", commodity: "Patient Hydration & Emergency Care Supplies", desc: "Immediate outpatient beverage packs and emergency first aid" }
    ];

    // Proximity Distance & Walking Time Calculator (Haversine Formula)
    function getHaversineDistanceMeters(lat1, lon1, lat2, lon2) {
      const R = 6371000; // Earth radius in meters
      const toRad = deg => (deg * Math.PI) / 180;
      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);
      const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return Math.round(R * c);
    }

    function getWalkingTimeMinutes(meters) {
      // Average urban pedestrian walking speed along Market St: 80 meters/min (~3 mph)
      const minutes = Math.round(meters / 80);
      return minutes < 1 ? 1 : minutes;
    }

    let leafletSupplyLines = [];
    let activeSupplyPolylines = [];
    let activeMidpointLabels = [];
    let activeConnectionFilter = 'ALL'; // 'ALL', 'SUPPLIERS', 'BUYERS'
    let currentMapMode = 'corridor'; // 'corridor' or 'storefront'
    let currentApplicant = applicantsData[0];
    let currentFilter = 'ALL'; // 'ALL', 'APPROVE', 'REVIEW', 'DEFER'
    let currentSort = 'mcsScore';

    // Interactive Underwriting Audit Checklist State per applicant
    const auditChecklists = {};
    const committeeSignOffs = {};

    applicantsData.forEach(app => {
      // Default checklist state: Keystones have all 5 verified; review/defer have some pending
      const isApproved = app.trafficLight === 'APPROVE';
      const isReview = app.trafficLight === 'REVIEW';
      auditChecklists[app.id] = {
        license: true,
        lease: isApproved || isReview,
        invoices: isApproved,
        no_duplication: true,
        ach: isApproved
      };
      committeeSignOffs[app.id] = isApproved; // Default approved keystones to pre-signed by working group
    });

    // CONNECTION FILTER CONTROLS
    function setConnectionFilter(filterType) {
      activeConnectionFilter = filterType;
      
      const btnAll = document.getElementById('conn-filter-all');
      const btnSuppliers = document.getElementById('conn-filter-suppliers');
      const btnBuyers = document.getElementById('conn-filter-buyers');

      if (!btnAll || !btnSuppliers || !btnBuyers) return;

      btnAll.className = filterType === 'ALL' ? 'px-2.5 py-1 rounded-md bg-blue-600 text-white transition shadow-2xs' : 'px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition';
      btnSuppliers.className = filterType === 'SUPPLIERS' ? 'px-2.5 py-1 rounded-md bg-purple-600 text-white transition shadow-2xs' : 'px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition';
      btnBuyers.className = filterType === 'BUYERS' ? 'px-2.5 py-1 rounded-md bg-emerald-600 text-white transition shadow-2xs' : 'px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition';

      updateMapSelection();
    }

    // FOCUS ON A SPECIFIC CONNECTION
    function focusConnectionOnMap(fromId, toId) {
      if (currentMapMode !== 'corridor') {
        setMapMode('corridor');
      }
      const fromApp = applicantsData.find(a => a.id === fromId);
      const toApp = applicantsData.find(a => a.id === toId);
      if (fromApp && toApp && leafletMapInstance) {
        leafletMapInstance.flyToBounds([[fromApp.lat, fromApp.lng], [toApp.lat, toApp.lng]], {
          padding: [50, 50],
          maxZoom: 17,
          duration: 0.8
        });
      }
    }

    // MAP INITIALIZATION
    function initCorridorMap() {
      const mapContainer = document.getElementById('corridor-leaflet-map');
      if (!mapContainer || leafletMapInstance) return;

      // Center on Mid-Market SF (between 7th and 8th)
      leafletMapInstance = L.map('corridor-leaflet-map', {
        center: [37.7798, -122.4125],
        zoom: 15,
        zoomControl: true,
        scrollWheelZoom: false
      });

      // CartoDB Voyager tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(leafletMapInstance);

      // Create base marker objects for all 11 applicants
      applicantsData.forEach(app => {
        let pinColor = '#10B981'; // Green (Approved)
        let pinSymbol = '✓';
        if (app.trafficLight === 'REVIEW') {
          pinColor = '#F59E0B'; // Amber
          pinSymbol = '•';
        } else if (app.trafficLight === 'DEFER') {
          pinColor = '#64748B'; // Slate
          pinSymbol = '✕';
        }

        const customIcon = L.divIcon({
          className: 'custom-map-icon-wrapper',
          html: '<div id="pin-' + app.id + '" class="custom-marker" style="background-color: ' + pinColor + '; width: 28px; height: 28px; border: 2px solid white;">' + pinSymbol + '</div>',
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -16]
        });

        const marker = L.marker([app.lat, app.lng], { icon: customIcon }).addTo(leafletMapInstance);
        
        marker.bindPopup(
          '<div class="text-xs p-1" style="min-width: 180px;">' +
            '<div class="font-bold text-slate-900">' + app.name + '</div>' +
            '<div class="text-[10px] text-slate-500 mt-0.5">' + app.address + '</div>' +
            '<div class="mt-1 flex items-center justify-between text-[10px]">' +
              '<span class="font-extrabold" style="color: ' + pinColor + '">' + app.trafficLight + '</span>' +
              '<span class="text-slate-600 font-bold">' + app.partnersCount + ' partners</span>' +
            '</div>' +
            '<button onclick="selectApplicant(this.dataset.id)" data-id="' + app.id + '" class="mt-2 w-full py-1 bg-blue-600 text-white rounded font-bold text-[10px] hover:bg-blue-700 transition">View Full Underwriter Dossier</button>' +
          '</div>'
        );

        marker.on('click', () => {
          selectApplicant(app.id);
        });

        leafletMarkers[app.id] = marker;
      });

      // Render initial supply lines and ribbon
      updateMapSelection();
    }

    function setMapMode(mode) {
      currentMapMode = mode;
      const corridorBtn = document.getElementById('map-mode-corridor');
      const storefrontBtn = document.getElementById('map-mode-storefront');
      const leafletEl = document.getElementById('corridor-leaflet-map');
      const iframeEl = document.getElementById('v1-gmap-iframe');
      const legendEl = document.getElementById('map-legend-overlay');

      if (mode === 'corridor') {
        corridorBtn.className = "px-2.5 py-1 rounded-md bg-blue-600 text-white transition shadow-2xs";
        storefrontBtn.className = "px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition";
        leafletEl.classList.remove('hidden');
        iframeEl.classList.add('hidden');
        if (legendEl) legendEl.classList.remove('hidden');
        if (leafletMapInstance) {
          leafletMapInstance.invalidateSize();
          updateMapSelection();
        }
      } else {
        storefrontBtn.className = "px-2.5 py-1 rounded-md bg-blue-600 text-white transition shadow-2xs";
        corridorBtn.className = "px-2.5 py-1 rounded-md text-slate-700 hover:text-slate-900 transition";
        leafletEl.classList.add('hidden');
        iframeEl.classList.remove('hidden');
        if (legendEl) legendEl.classList.add('hidden');
        updateGoogleMapsIframe();
      }
    }

    function updateGoogleMapsIframe() {
      if (!currentApplicant) return;
      const iframeEl = document.getElementById('v1-gmap-iframe');
      const gmapsLink = document.getElementById('v1-gmaps-link');
      const query = encodeURIComponent(currentApplicant.name + " " + currentApplicant.address);
      
      if (iframeEl) {
        iframeEl.src = 'https://maps.google.com/maps?q=' + query + '&t=&z=17&ie=UTF8&iwloc=&output=embed';
      }
      if (gmapsLink) {
        gmapsLink.href = 'https://www.google.com/maps/search/?api=1&query=' + query;
      }
    }

    // UPDATE MAP SELECTION & SUPPLY WEB
    function updateMapSelection() {
      if (!currentApplicant) return;

      // Update transit pill
      const transitEl = document.getElementById('v1-map-transit');
      if (transitEl && currentApplicant.landmark) {
        transitEl.innerText = currentApplicant.landmark;
      }

      // Update external Google Maps link
      const query = encodeURIComponent(currentApplicant.name + " " + currentApplicant.address);
      const gmapsLink = document.getElementById('v1-gmaps-link');
      if (gmapsLink) {
        gmapsLink.href = 'https://www.google.com/maps/search/?api=1&query=' + query;
      }

      // If in storefront mode, update iframe
      if (currentMapMode === 'storefront') {
        updateGoogleMapsIframe();
      }

      // If Leaflet map is initialized, update pins, animated supply flow lines & labels
      if (leafletMapInstance) {
        // 1. Clear any active dynamic polylines and midpoint badges
        activeSupplyPolylines.forEach(p => leafletMapInstance.removeLayer(p));
        activeSupplyPolylines = [];
        activeMidpointLabels.forEach(l => leafletMapInstance.removeLayer(l));
        activeMidpointLabels = [];

        // 2. Identify outbound (buyers) and inbound (suppliers) edges for current applicant
        const outboundEdges = corridorSupplyEdges.filter(e => e.from === currentApplicant.id);
        const inboundEdges = corridorSupplyEdges.filter(e => e.to === currentApplicant.id);

        // Update counts in filter toolbar
        const countAllEl = document.getElementById('conn-count-all');
        const countSuppliersEl = document.getElementById('conn-count-suppliers');
        const countBuyersEl = document.getElementById('conn-count-buyers');
        if (countAllEl) countAllEl.innerText = outboundEdges.length + inboundEdges.length;
        if (countSuppliersEl) countSuppliersEl.innerText = inboundEdges.length;
        if (countBuyersEl) countBuyersEl.innerText = outboundEdges.length;

        // Determine which edges to display based on active filter
        let visibleEdges = [];
        if (activeConnectionFilter === 'ALL') {
          visibleEdges = [
            ...outboundEdges.map(e => ({ ...e, flowType: 'BUYER' })),
            ...inboundEdges.map(e => ({ ...e, flowType: 'SUPPLIERS' }))
          ];
        } else if (activeConnectionFilter === 'BUYERS') {
          visibleEdges = outboundEdges.map(e => ({ ...e, flowType: 'BUYER' }));
        } else if (activeConnectionFilter === 'SUPPLIERS') {
          visibleEdges = inboundEdges.map(e => ({ ...e, flowType: 'SUPPLIERS' }));
        }

        // 3. Update marker styling for all 11 applicants
        applicantsData.forEach(app => {
          const pinEl = document.getElementById('pin-' + app.id);
          if (pinEl) {
            // Remove previous roles
            pinEl.classList.remove('active-pin', 'marker-hub', 'marker-buyer', 'marker-supplier', 'marker-dimmed');

            if (app.id === currentApplicant.id) {
              // Active Hub
              pinEl.classList.add('active-pin', 'marker-hub');
              pinEl.style.width = '34px';
              pinEl.style.height = '34px';
              pinEl.innerHTML = '⭐';
            } else if (outboundEdges.some(e => e.to === app.id)) {
              // Downstream Buyer
              pinEl.classList.add('marker-buyer');
              pinEl.style.width = '28px';
              pinEl.style.height = '28px';
              pinEl.innerHTML = '📦';
            } else if (inboundEdges.some(e => e.from === app.id)) {
              // Upstream Supplier
              pinEl.classList.add('marker-supplier');
              pinEl.style.width = '28px';
              pinEl.style.height = '28px';
              pinEl.innerHTML = '🚚';
            } else {
              // Unconnected to this specific hub
              pinEl.classList.add('marker-dimmed');
              pinEl.style.width = '22px';
              pinEl.style.height = '22px';
              pinEl.innerHTML = '•';
            }
          }
        });

        // 4. Draw Animated Supply Flow Lines & Midpoint Badges
        const boundsCoords = [[currentApplicant.lat, currentApplicant.lng]];

        visibleEdges.forEach(edge => {
          const fromApp = applicantsData.find(a => a.id === edge.from);
          const toApp = applicantsData.find(a => a.id === edge.to);

          if (fromApp && toApp) {
            const isBuyerFlow = edge.flowType === 'BUYER';
            const lineColor = isBuyerFlow ? '#10b981' : '#8b5cf6'; // Emerald for buyers, Purple for suppliers
            const lineClass = isBuyerFlow ? 'supply-line-outbound' : 'supply-line-inbound';

            // Add polyline with directional animation class
            const polyline = L.polyline([[fromApp.lat, fromApp.lng], [toApp.lat, toApp.lng]], {
              color: lineColor,
              weight: 3.5,
              opacity: 0.85,
              className: lineClass
            }).addTo(leafletMapInstance);

            polyline.bindPopup(
              '<div class="text-xs p-1" style="min-width: 200px;">' +
                '<div class="font-bold ' + (isBuyerFlow ? 'text-emerald-800' : 'text-purple-800') + '">' +
                  (isBuyerFlow ? '📦 Downstream Delivery Flow' : '🚚 Upstream Intake Flow') +
                '</div>' +
                '<div class="text-[11px] font-semibold text-slate-800 mt-1">' + fromApp.name + ' ➔ ' + toApp.name + '</div>' +
                '<div class="text-[10px] text-slate-600 mt-0.5"><b>Volume:</b> ' + edge.spend + '</div>' +
                '<div class="text-[10px] text-slate-600"><b>Commodity:</b> ' + edge.commodity + '</div>' +
                '<div class="text-[10px] text-slate-500 mt-1 italic">' + edge.desc + '</div>' +
              '</div>'
            );

            activeSupplyPolylines.push(polyline);

            // Compute distance and walking time
            const distMeters = getHaversineDistanceMeters(fromApp.lat, fromApp.lng, toApp.lat, toApp.lng);
            const walkMin = getWalkingTimeMinutes(distMeters);

            // Midpoint coordinates for spend & distance badge
            const midLat = (fromApp.lat + toApp.lat) / 2;
            const midLng = (fromApp.lng + toApp.lng) / 2;

            boundsCoords.push([toApp.lat, toApp.lng]);
            boundsCoords.push([fromApp.lat, fromApp.lng]);

            // Add midpoint pill marker
            const badgeClass = isBuyerFlow ? 'flow-badge-buyer' : 'flow-badge-supplier';
            const badgeIcon = isBuyerFlow ? '📦' : '🚚';
            const badgeHtml = '<div class="' + badgeClass + '">' + badgeIcon + ' ' + edge.spend.replace('/yr','') + ' • ' + distMeters + 'm (' + walkMin + 'm walk)</div>';

            const badgeMarker = L.marker([midLat, midLng], {
              icon: L.divIcon({
                className: 'custom-midpoint-badge',
                html: badgeHtml,
                iconSize: [120, 20],
                iconAnchor: [60, 10]
              }),
              interactive: false
            }).addTo(leafletMapInstance);

            activeMidpointLabels.push(badgeMarker);
          }
        });

        // Fit map bounds to show active applicant and all visible supply partners smoothly
        if (boundsCoords.length > 1) {
          leafletMapInstance.flyToBounds(boundsCoords, {
            padding: [45, 45],
            maxZoom: 16,
            duration: 0.6
          });
        } else {
          leafletMapInstance.flyTo([currentApplicant.lat, currentApplicant.lng], 16, { duration: 0.6 });
        }
      }

      // Render the Connected Corridor Ecosystem Ribbon below map
      renderConnectedNetworkRibbon();
    }

    // RENDER CONNECTED CORRIDOR ECOSYSTEM RIBBON (3-COLUMN INTUITIVE PIPELINE)
    function renderConnectedNetworkRibbon() {
      const ribbonContainer = document.getElementById('v1-connected-network-ribbon');
      if (!ribbonContainer || !currentApplicant) return;

      const outboundEdges = corridorSupplyEdges.filter(e => e.from === currentApplicant.id);
      const inboundEdges = corridorSupplyEdges.filter(e => e.to === currentApplicant.id);

      // Calculate total network trade volume
      let totalOutboundSpend = 0;
      outboundEdges.forEach(e => {
        const num = parseInt(e.spend.replace(/[^0-9]/g, '')) || 0;
        totalOutboundSpend += num;
      });

      let totalInboundSpend = 0;
      inboundEdges.forEach(e => {
        const num = parseInt(e.spend.replace(/[^0-9]/g, '')) || 0;
        totalInboundSpend += num;
      });

      const totalCorridorVolume = totalOutboundSpend + totalInboundSpend;

      // Build Upstream Column HTML
      let upstreamCardsHtml = '';
      if (inboundEdges.length === 0) {
        upstreamCardsHtml = 
          '<div class="bg-white rounded-xl border border-dashed border-slate-300 p-3.5 text-center text-slate-500 text-xs">' +
            '<div class="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-1.5"><i data-lucide="layers" class="w-4 h-4"></i></div>' +
            '<div class="font-bold text-slate-700">Primary Wholesale / Self-Sustained Intake</div>' +
            '<div class="text-[11px] text-slate-400 mt-0.5">Operates as a direct primary producer or procures via regional agricultural/materials distributors.</div>' +
          '</div>';
      } else {
        inboundEdges.forEach(edge => {
          const supplierApp = applicantsData.find(a => a.id === edge.from);
          if (!supplierApp) return;

          const distMeters = getHaversineDistanceMeters(currentApplicant.lat, currentApplicant.lng, supplierApp.lat, supplierApp.lng);
          const walkMin = getWalkingTimeMinutes(distMeters);

          upstreamCardsHtml += 
            '<div class="bg-white rounded-xl border border-purple-200 p-3 shadow-2xs hover:border-purple-400 transition space-y-2">' +
              '<div class="flex items-start justify-between gap-1.5">' +
                '<div>' +
                  '<div class="font-bold text-xs text-slate-900 flex items-center gap-1.5">' +
                    '<span class="w-2 h-2 rounded-full bg-purple-500"></span>' +
                    supplierApp.name +
                  '</div>' +
                  '<div class="text-[10px] text-slate-500">' + supplierApp.address + '</div>' +
                '</div>' +
                '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-purple-100 text-purple-800 shrink-0">' +
                  edge.spend +
                '</span>' +
              '</div>' +
              '<div class="p-2 rounded-lg bg-purple-50/60 border border-purple-100/80 text-[11px] text-purple-950 font-medium">' +
                '<span class="font-bold text-purple-900">Delivers:</span> ' + edge.commodity +
              '</div>' +
              '<div class="flex items-center justify-between text-[10px] pt-1 border-t border-slate-100">' +
                '<span class="text-slate-600 font-semibold flex items-center gap-1">' +
                  '<i data-lucide="footprints" class="w-3 h-3 text-purple-600"></i>' +
                  distMeters + 'm • ' + walkMin + ' min walk' +
                '</span>' +
                '<div class="flex items-center gap-1">' +
                  '<button onclick="focusConnectionOnMap(this.dataset.from, this.dataset.to)" data-from="' + supplierApp.id + '" data-to="' + currentApplicant.id + '" class="px-2 py-0.5 text-[10px] font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded transition">' +
                    '🎯 Focus Map' +
                  '</button>' +
                  '<button onclick="selectApplicant(this.dataset.id)" data-id="' + supplierApp.id + '" class="px-2 py-0.5 text-[10px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition">' +
                    '📋 Dossier' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>';
        });
      }

      // Build Downstream Column HTML
      let downstreamCardsHtml = '';
      if (outboundEdges.length === 0) {
        downstreamCardsHtml = 
          '<div class="bg-white rounded-xl border border-dashed border-slate-300 p-3.5 text-center text-slate-500 text-xs">' +
            '<div class="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-1.5"><i data-lucide="store" class="w-4 h-4"></i></div>' +
            '<div class="font-bold text-slate-700">Retail Direct / Consumer Endpoint</div>' +
            '<div class="text-[11px] text-slate-400 mt-0.5">Sells directly to walk-in patrons, hotel guests, or clinic patients rather than wholesale B2B accounts.</div>' +
          '</div>';
      } else {
        outboundEdges.forEach(edge => {
          const buyerApp = applicantsData.find(a => a.id === edge.to);
          if (!buyerApp) return;

          const distMeters = getHaversineDistanceMeters(currentApplicant.lat, currentApplicant.lng, buyerApp.lat, buyerApp.lng);
          const walkMin = getWalkingTimeMinutes(distMeters);

          downstreamCardsHtml += 
            '<div class="bg-white rounded-xl border border-emerald-200 p-3 shadow-2xs hover:border-emerald-400 transition space-y-2">' +
              '<div class="flex items-start justify-between gap-1.5">' +
                '<div>' +
                  '<div class="font-bold text-xs text-slate-900 flex items-center gap-1.5">' +
                    '<span class="w-2 h-2 rounded-full bg-emerald-500"></span>' +
                    buyerApp.name +
                  '</div>' +
                  '<div class="text-[10px] text-slate-500">' + buyerApp.address + '</div>' +
                '</div>' +
                '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-100 text-emerald-800 shrink-0">' +
                  edge.spend +
                '</span>' +
              '</div>' +
              '<div class="p-2 rounded-lg bg-emerald-50/60 border border-emerald-100/80 text-[11px] text-emerald-950 font-medium">' +
                '<span class="font-bold text-emerald-900">Supplies:</span> ' + edge.commodity +
              '</div>' +
              '<div class="flex items-center justify-between text-[10px] pt-1 border-t border-slate-100">' +
                '<span class="text-slate-600 font-semibold flex items-center gap-1">' +
                  '<i data-lucide="footprints" class="w-3 h-3 text-emerald-600"></i>' +
                  distMeters + 'm • ' + walkMin + ' min walk' +
                '</span>' +
                '<div class="flex items-center gap-1">' +
                  '<button onclick="focusConnectionOnMap(this.dataset.from, this.dataset.to)" data-from="' + currentApplicant.id + '" data-to="' + buyerApp.id + '" class="px-2 py-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded transition">' +
                    '🎯 Focus Map' +
                  '</button>' +
                  '<button onclick="selectApplicant(this.dataset.id)" data-id="' + buyerApp.id + '" class="px-2 py-0.5 text-[10px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded transition">' +
                    '📋 Dossier' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>';
        });
      }

      // Assemble 3-Column Pipeline
      ribbonContainer.innerHTML = 
        '<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">' +
          '<div>' +
            '<h4 class="font-bold text-xs text-slate-900 flex items-center gap-2">' +
              '<i data-lucide="git-merge" class="w-4 h-4 text-blue-600"></i>' +
              'Connected Corridor Ecosystem — Commercial Supply Dependencies' +
            '</h4>' +
            '<p class="text-[11px] text-slate-500">Visual mapping of verified B2B intake (Upstream) and delivery accounts (Downstream) within walking distance</p>' +
          '</div>' +
          '<div class="flex items-center gap-2">' +
            '<span class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-blue-100 text-blue-800 border border-blue-200 shadow-2xs">' +
              '$' + totalCorridorVolume.toLocaleString() + '/yr Corridor Trade Web' +
            '</span>' +
          '</div>' +
        '</div>' +

        '<div class="grid grid-cols-1 lg:grid-cols-3 gap-3.5 pt-1">' +
          '<!-- Column 1: Upstream Suppliers -->' +
          '<div class="space-y-2">' +
            '<div class="p-2 rounded-lg bg-purple-100/70 border border-purple-200 flex items-center justify-between">' +
              '<span class="text-xs font-bold text-purple-900 flex items-center gap-1.5">' +
                '<i data-lucide="truck" class="w-3.5 h-3.5 text-purple-700"></i>' +
                '🚚 Upstream Suppliers (Who Supplies Them)' +
              '</span>' +
              '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-purple-200 text-purple-900">' +
                inboundEdges.length + ' Links' +
              '</span>' +
            '</div>' +
            '<div class="space-y-2.5">' + upstreamCardsHtml + '</div>' +
          '</div>' +

          '<!-- Column 2: Active Hub Summary -->' +
          '<div class="space-y-2">' +
            '<div class="p-2 rounded-lg bg-blue-100/70 border border-blue-200 flex items-center justify-between">' +
              '<span class="text-xs font-bold text-blue-900 flex items-center gap-1.5">' +
                '<i data-lucide="building-2" class="w-3.5 h-3.5 text-blue-700"></i>' +
                '⭐ Active Hub: ' + currentApplicant.name.split(' ')[0] + ' ...' +
              '</span>' +
              '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-200 text-blue-900">' +
                (outboundEdges.length + inboundEdges.length) + ' Total Edges' +
              '</span>' +
            '</div>' +
            '<div class="bg-white rounded-xl border-2 border-blue-400 p-3.5 shadow-sm space-y-3">' +
              '<div class="flex items-center justify-between">' +
                '<span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Corridor Role</span>' +
                '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold ' +
                  (currentApplicant.trafficLight === 'APPROVE' ? 'bg-emerald-100 text-emerald-800' : (currentApplicant.trafficLight === 'REVIEW' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700')) + '">' +
                  currentApplicant.trafficLight +
                '</span>' +
              '</div>' +
              '<div>' +
                '<div class="font-extrabold text-sm text-slate-900">' + currentApplicant.name + '</div>' +
                '<div class="text-[11px] text-slate-500 mt-0.5">' + currentApplicant.address + '</div>' +
              '</div>' +
              '<div class="grid grid-cols-2 gap-2 text-center text-xs py-1 border-y border-slate-100">' +
                '<div class="p-1.5 rounded-lg bg-slate-50">' +
                  '<div class="text-[10px] text-slate-500 font-medium">B2B Partners</div>' +
                  '<div class="font-extrabold text-blue-700 text-sm">' + currentApplicant.partnersCount + ' Storefronts</div>' +
                '</div>' +
                '<div class="p-1.5 rounded-lg bg-slate-50">' +
                  '<div class="text-[10px] text-slate-500 font-medium">At-Risk Payroll</div>' +
                  '<div class="font-extrabold text-slate-900 text-sm">' + currentApplicant.payrollRisk + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="text-[11px] text-slate-600 leading-relaxed bg-blue-50/50 p-2.5 rounded-lg border border-blue-100">' +
                '<span class="font-bold text-blue-900">Ecosystem Significance:</span> ' +
                (outboundEdges.length > 0 ? 
                  'Directly supplies <b>' + outboundEdges.length + ' downstream corridor businesses</b> along Market St. Interruption creates immediate supply shortages for morning retail and hospitality.' :
                  'Functions as a key consumer endpoint. Supported by <b>' + inboundEdges.length + ' local suppliers</b> for daily inventory and maintenance.') +
              '</div>' +
            '</div>' +
          '</div>' +

          '<!-- Column 3: Downstream Buyers -->' +
          '<div class="space-y-2">' +
            '<div class="p-2 rounded-lg bg-emerald-100/70 border border-emerald-200 flex items-center justify-between">' +
              '<span class="text-xs font-bold text-emerald-900 flex items-center gap-1.5">' +
                '<i data-lucide="package-check" class="w-3.5 h-3.5 text-emerald-700"></i>' +
                '📦 Downstream Buyers (Who Relies On Them)' +
              '</span>' +
              '<span class="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-200 text-emerald-900">' +
                outboundEdges.length + ' Links' +
              '</span>' +
            '</div>' +
            '<div class="space-y-2.5">' + downstreamCardsHtml + '</div>' +
          '</div>' +
        '</div>';

      lucide.createIcons();
    }

    `;

code = code.substring(0, jsStart) + jsReplacement + code.substring(jsEnd);
console.log('✅ JS section replaced');

fs.writeFileSync(targetFile, code, 'utf8');
console.log('🎉 Successfully saved enhanced consolidate_option1.js. New length:', code.length);
