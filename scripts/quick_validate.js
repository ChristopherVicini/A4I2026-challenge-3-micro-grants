const fs = require("fs");
const html = fs.readFileSync("frontend/index.html", "utf8");
const scriptMatches = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)];
console.log("Found", scriptMatches.length, "scripts");
scriptMatches.forEach((m, idx) => {
  try {
    new Function(m[1]);
    console.log("Script #" + (idx+1) + ": OK (" + m[1].length + " chars)");
  } catch (err) {
    console.error("Script #" + (idx+1) + " Error:", err.message);
  }
});
