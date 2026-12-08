const fs = require('fs');
const path = require('path');

const rootIndexPath = path.join(__dirname, '..', 'index.html');
const frontendIndexPath = path.join(__dirname, '..', 'frontend', 'index.html');

let rawHtml = fs.readFileSync(rootIndexPath, 'utf-8');
const isCRLF = rawHtml.includes('\r\n');
let html = rawHtml.replace(/\r\n/g, '\n');

// 1. Add Leaflet CDN to <head> if not present
const headMarker = '  <!-- Vis.js Network CDN -->';
const leafletCdn = `  <!-- Leaflet Interactive Maps CDN -->
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
  <style>
    .leaflet-popup-content-wrapper {
      border-radius: 0.75rem;
      padding: 0.25rem;
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    }
    .custom-marker {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 9999px;
      font-weight: 800;
      color: white;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.2);
      transition: all 0.2s ease;
      cursor: pointer;
    }
    .custom-marker:hover, .custom-marker.active-pin {
      transform: scale(1.25);
      z-index: 9999 !important;
      box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.4);
    }
  </style>`;

if (!html.includes('leaflet@1.9.4')) {
  html = html.replace(headMarker, `${leafletCdn}\n${headMarker}`);
  console.log("Added Leaflet CDN to <head>.");
}

// 2. Add Geographic Map Card in View 1 right before Underwriter Decision Rationale
const targetInsertionPoint = `        <!-- Underwriter Decision Rationale: Why Are We Approving or Deferring? -->`;

const mapCardHtml = `        <!-- Geographic Location & Google Maps Corridor Footprint -->
        <div class="rounded-xl border border-slate-200 overflow-hidden shadow-2xs bg-white">
          <div class="p-3.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
              </div>
              <div>
                <h3 class="font-bold text-xs text-slate-900 flex items-center gap-2">
                  Corridor Footprint & Embedded Google Maps
                  <span id="v1-map-transit" class="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    Market & 7th St (Civic Center BART)
                  </span>
                </h3>
              </div>
            </div>
            
            <div class="flex items-center gap-1.5 self-end sm:self-center">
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
          <div class="relative w-full h-[310px] bg-slate-100">
            <!-- Mode 1: Leaflet Interactive Cluster Map with supply lines & all 11 pins -->
            <div id="corridor-leaflet-map" class="w-full h-full z-10"></div>

            <!-- Mode 2: Google Maps Embed iframe -->
            <iframe id="v1-gmap-iframe" class="hidden w-full h-full border-0 z-20" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src=""></iframe>

            <!-- Legend Overlay for Corridor Map -->
            <div id="map-legend-overlay" class="absolute bottom-2 left-2 z-[400] bg-white/95 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-slate-200 shadow-md text-[10px] flex items-center gap-2.5">
              <span class="flex items-center gap-1 font-bold text-slate-700">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> Approved Keystone
              </span>
              <span class="flex items-center gap-1 font-bold text-slate-700">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> Review / Waitlist
              </span>
              <span class="flex items-center gap-1 font-bold text-slate-700">
                <span class="w-2.5 h-2.5 rounded-full bg-slate-500 inline-block"></span> Defer / Re-route
              </span>
              <span class="text-slate-400 font-mono">| Click pin to inspect</span>
            </div>
          </div>
        </div>\n\n`;

if (!html.includes('id="corridor-leaflet-map"')) {
  html = html.replace(targetInsertionPoint, `${mapCardHtml}${targetInsertionPoint}`);
  console.log("Added Geographic Map Card to View 1.");
}

// 3. Coordinate dictionary and map helpers to inject in JavaScript
const coordinatesData = {
  "1051477-01-161": { lat: 37.7808, lng: -122.4116, landmark: "Market & 7th St • Civic Center BART (1 min walk)" },
  "1088753-08-161": { lat: 37.7831, lng: -122.4087, landmark: "Market & 5th St • Powell St BART (2 min walk)" },
  "1380319-02-251": { lat: 37.7797, lng: -122.4132, landmark: "Market & 7th/8th St • UN Plaza (2 min walk)" },
  "1071477-01-161": { lat: 37.7816, lng: -122.4107, landmark: "Market & Golden Gate Ave (3 min walk)" },
  "0940334-04-001": { lat: 37.7794, lng: -122.4109, landmark: "7th St & Stevenson St • SOMA West" },
  "1336966-07-231": { lat: 37.7806, lng: -122.4119, landmark: "Market & 7th St • Mid-Market Corner" },
  "1096064-08-161": { lat: 37.7753, lng: -122.4182, landmark: "Market & 11th St • Van Ness Transit Hub" },
  "1013800-12-141": { lat: 37.7766, lng: -122.4144, landmark: "9th St & Mission St • South of Market" },
  "1375215-11-241": { lat: 37.7835, lng: -122.4105, landmark: "Turk St & Taylor St • Tenderloin Gateway" },
  "1293880-12-211": { lat: 37.7799, lng: -122.4128, landmark: "Market & 7th/8th St • Civic Center North" },
  "1397018-08-251": { lat: 37.7738, lng: -122.4161, landmark: "Mission St & 10th St • SOMA Cultural Hub" }
};

const mapScriptInjection = `
    // Geographic Coordinates & Proximity Data for 11 Central Market Businesses
    const businessGeoData = ${JSON.stringify(coordinatesData, null, 2)};
    applicantsData.forEach(app => {
      if (businessGeoData[app.id]) {
        app.lat = businessGeoData[app.id].lat;
        app.lng = businessGeoData[app.id].lng;
        app.landmark = businessGeoData[app.id].landmark;
      }
    });

    let leafletMapInstance = null;
    let leafletMarkers = {};
    let leafletSupplyLines = [];
    let currentMapMode = 'corridor'; // 'corridor' or 'storefront'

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

      // Professional clean CartoDB Voyager tiles (Google Maps / Clean municipal style)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(leafletMapInstance);

      // Render physical supply chain linkages along Market St
      const supplyFlows = [
        { from: "1051477-01-161", to: "1336966-07-231", color: "#2563EB" }, // Cumaica -> Bay Food Market
        { from: "1051477-01-161", to: "1096064-08-161", color: "#2563EB" }, // Cumaica -> Dough Bakery
        { from: "1051477-01-161", to: "1013800-12-141", color: "#2563EB" }, // Cumaica -> Soma Park Inn
        { from: "1088753-08-161", to: "1096064-08-161", color: "#10B981" }, // Sour Flour -> Dough Bakery
        { from: "1088753-08-161", to: "1336966-07-231", color: "#10B981" }, // Sour Flour -> Bay Food Market
        { from: "1380319-02-251", to: "1013800-12-141", color: "#8B5CF6" }, // Pump.Co -> Soma Park Inn
        { from: "1380319-02-251", to: "1336966-07-231", color: "#8B5CF6" }, // Pump.Co -> Bay Food Market
        { from: "1071477-01-161", to: "1397018-08-251", color: "#EC4899" }  // Enertia -> The Ballroom
      ];

      supplyFlows.forEach(flow => {
        const fromApp = applicantsData.find(a => a.id === flow.from);
        const toApp = applicantsData.find(a => a.id === flow.to);
        if (fromApp && toApp) {
          const line = L.polyline([[fromApp.lat, fromApp.lng], [toApp.lat, toApp.lng]], {
            color: flow.color,
            weight: 2,
            opacity: 0.6,
            dashArray: '4, 6'
          }).addTo(leafletMapInstance);
          leafletSupplyLines.push(line);
        }
      });

      // Add pins for all 11 businesses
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
          html: \`<div id="pin-\${app.id}" class="custom-marker" style="background-color: \${pinColor}; width: 28px; height: 28px; border: 2px solid white;">\${pinSymbol}</div>\`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -16]
        });

        const marker = L.marker([app.lat, app.lng], { icon: customIcon }).addTo(leafletMapInstance);
        
        marker.bindPopup(\`
          <div class="text-xs p-1" style="min-width: 170px;">
            <div class="font-bold text-slate-900">\${app.name}</div>
            <div class="text-[10px] text-slate-500 mt-0.5">\${app.address}</div>
            <div class="mt-1 flex items-center justify-between text-[10px]">
              <span class="font-extrabold" style="color: \${pinColor}">\${app.trafficLight}</span>
              <span class="text-slate-600 font-bold">\${app.partnersCount} partners</span>
            </div>
            <button onclick="selectApplicant('\${app.id}')" class="mt-2 w-full py-1 text-[10px] font-bold bg-blue-600 text-white rounded transition hover:bg-blue-700">
              Select in Dossier
            </button>
          </div>
        \`);

        marker.on('click', () => {
          selectApplicant(app.id);
        });

        leafletMarkers[app.id] = marker;
      });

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
        iframeEl.src = \`https://maps.google.com/maps?q=\${query}&t=&z=17&ie=UTF8&iwloc=&output=embed\`;
      }
      if (gmapsLink) {
        gmapsLink.href = \`https://www.google.com/maps/search/?api=1&query=\${query}\`;
      }
    }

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
        gmapsLink.href = \`https://www.google.com/maps/search/?api=1&query=\${query}\`;
      }

      // If in storefront mode, update iframe
      if (currentMapMode === 'storefront') {
        updateGoogleMapsIframe();
      }

      // If Leaflet is active, highlight current marker
      if (leafletMapInstance) {
        // Remove active class from all pins
        document.querySelectorAll('.custom-marker').forEach(el => el.classList.remove('active-pin'));
        
        const activePinEl = document.getElementById(\`pin-\${currentApplicant.id}\`);
        if (activePinEl) {
          activePinEl.classList.add('active-pin');
        }

        // Pan to applicant
        if (currentApplicant.lat && currentApplicant.lng) {
          leafletMapInstance.panTo([currentApplicant.lat, currentApplicant.lng], { animate: true, duration: 0.6 });
        }
      }
    }
`;

// Insert mapScriptInjection right after the dataEndMarker
const scriptEndMarker = `    let currentApplicant = applicantsData[0];`;
if (!html.includes('initCorridorMap()')) {
  html = html.replace(scriptEndMarker, `${mapScriptInjection}\n${scriptEndMarker}`);
  console.log("Injected Map initialization and update scripts.");
}

// Ensure initCorridorMap() is called on page load and updateMapSelection() is called in selectApplicant() and renderView1()
const selectApplicantTarget = `function selectApplicant(id) {`;
const selectApplicantReplacement = `function selectApplicant(id) {
      updateMapSelection();`;

if (html.includes(selectApplicantTarget) && !html.includes('selectApplicant(id) {\n      updateMapSelection();')) {
  html = html.replace(selectApplicantTarget, selectApplicantReplacement);
  console.log("Hooked updateMapSelection into selectApplicant.");
}

// In window onload / init, call initCorridorMap()
const windowInitTarget = `renderView1();`;
const windowInitReplacement = `renderView1();
    setTimeout(initCorridorMap, 200);`;

if (html.includes(windowInitTarget) && !html.includes('setTimeout(initCorridorMap, 200);')) {
  html = html.replace(windowInitTarget, windowInitReplacement);
  console.log("Hooked initCorridorMap into initial page load.");
}

// Also in renderView1, ensure updateMapSelection is called
const renderView1End = `lucide.createIcons();
    }`;

const renderView1EndReplacement = `lucide.createIcons();
      updateMapSelection();
    }`;

if (html.includes(renderView1End)) {
  html = html.replace(renderView1End, renderView1EndReplacement);
  console.log("Hooked updateMapSelection into renderView1.");
}

// Convert back to CRLF if needed
const finalHtml = isCRLF ? html.replace(/\n/g, '\r\n') : html;

fs.writeFileSync(rootIndexPath, finalHtml, 'utf-8');
fs.writeFileSync(frontendIndexPath, finalHtml, 'utf-8');

console.log("Updated both index.html and frontend/index.html with Google Maps and Corridor Cluster Map successfully!");
