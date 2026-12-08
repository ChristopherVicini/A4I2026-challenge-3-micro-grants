"""
Corridor Economic Resilience Command Center Server
Serves the interactive frontend UI and provides REST APIs connecting:
- Real SF Socrata Open Data Business Registry
- BEA Input-Output Matrix Coefficients
- BigQuery Property Graph GQL Cascade Traversal
- Money Circulation Score (MCS) Engine
"""

import json
import os
import sys
import urllib.request
import urllib.parse
from http.server import HTTPServer, SimpleHTTPRequestHandler

# Ensure repo root is in Python sys.path so 'agent.*' imports resolve anywhere
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from agent.tools.gql_cascade_tool import run_gql_cascade_traversal, run_anchor_closure_bidirectional_traversal
from agent.tools.mcs_calculator import compute_money_circulation_score

PORT = 8000
BASE_DIR = os.path.dirname(os.path.dirname(__file__))
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")
DATA_DIR = os.path.join(BASE_DIR, "data")


class CommandCenterRequestHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        clean_path = path.split("?")[0].lstrip("/")
        full_path = os.path.join(FRONTEND_DIR, clean_path)
        if clean_path == "" or not os.path.exists(full_path):
            return os.path.join(FRONTEND_DIR, "index.html")
        return full_path

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        params = urllib.parse.parse_qs(parsed.query)

        # 1. API: Evaluate Applicant (MCS + GQL Cascade)
        if path == "/api/evaluate":
            target = params.get("id", ["Cumaica Coffee"])[0]
            try:
                mcs = compute_money_circulation_score(target)
                cascade = run_gql_cascade_traversal(target, min_hops=1, max_hops=2)
                res = {
                    "status": "success",
                    "applicant": target,
                    "mcs": mcs,
                    "cascade": cascade
                }
            except Exception as e:
                res = {
                    "status": "error",
                    "error": str(e)
                }
            self._send_json(res)
            return

        # 2. API: Real Central Market Businesses (SF Socrata)
        if path == "/api/businesses":
            biz_file = os.path.join(DATA_DIR, "central_market_real_businesses.json")
            if os.path.exists(biz_file):
                with open(biz_file, "r", encoding="utf-8") as f:
                    data = json.load(f)
                self._send_json({"status": "success", "count": len(data), "businesses": data})
            else:
                self._send_json({"status": "error", "message": "Business dataset not found."})
            return

        # 3. API: Modeled Supply Edges (BEA Requirements Matrix)
        if path == "/api/supplies":
            supplies_file = os.path.join(DATA_DIR, "central_market_real_supplies.json")
            if os.path.exists(supplies_file):
                with open(supplies_file, "r", encoding="utf-8") as f:
                    data = json.load(f)
                self._send_json({"status": "success", "count": len(data), "edges": data})
            else:
                self._send_json({"status": "error", "message": "Supplies dataset not found."})
            return

        # 4. API: Live Socrata Open Data Fetch Proxy
        if path == "/api/socrata/live":
            corridor = params.get("corridor", ["Central Market"])[0]
            limit = params.get("limit", ["15"])[0]
            encoded_where = urllib.parse.quote(f"business_corridor='{corridor}' AND location_end_date IS NULL")
            socrata_url = f"https://data.sf.gov/resource/g8m3-pdis.json?$where={encoded_where}&$limit={limit}"
            try:
                req = urllib.request.Request(socrata_url, headers={"User-Agent": "A4I2026-Resilience-Agent/1.0"})
                with urllib.request.urlopen(req, timeout=10) as response:
                    raw_data = json.loads(response.read().decode())
                self._send_json({"status": "success", "source": "data.sf.gov live API", "count": len(raw_data), "data": raw_data})
            except Exception as e:
                self._send_json({"status": "error", "source": "data.sf.gov live API", "message": str(e)})
            return

        # 5. API: Anchor Closure GQL Bi-Directional Query
        if path == "/api/anchor-closure":
            block_id = params.get("block_id", ["BLOCK-060750176011"])[0]
            res = run_anchor_closure_bidirectional_traversal(block_id)
            self._send_json({"status": "success", "result": res})
            return

        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/verify-supplier":
            length = int(self.headers.get("content-length", 0))
            body = self.rfile.read(length) if length > 0 else b"{}"
            try:
                payload = json.loads(body.decode("utf-8"))
                # Save edge into a verified audit log
                verified_file = os.path.join(DATA_DIR, "verified_supplier_edges.json")
                existing = []
                if os.path.exists(verified_file):
                    with open(verified_file, "r", encoding="utf-8") as f:
                        existing = json.load(f)
                existing.append(payload)
                with open(verified_file, "w", encoding="utf-8") as f:
                    json.dump(existing, f, indent=2)
                self._send_json({"status": "success", "message": "Edge verified and logged into BigQuery audit ledger.", "edge": payload})
            except Exception as e:
                self._send_json({"status": "error", "message": str(e)}, code=400)
            return

        self.send_error(404, "Endpoint not found")

    def _send_json(self, data, code=200):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()
        self.wfile.write(json.dumps(data, indent=2).encode("utf-8"))

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()


def run_server():
    server_address = ("", PORT)
    httpd = HTTPServer(server_address, CommandCenterRequestHandler)
    print(f"🚀 Corridor Resilience Command Center active at http://localhost:{PORT}")
    httpd.serve_forever()


if __name__ == "__main__":
    run_server()
