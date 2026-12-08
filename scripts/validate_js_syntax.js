const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Extract all <script> tags and test parsing
const scriptRegex = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let scriptIndex = 0;
while ((match = scriptRegex.exec(html)) !== null) {
  scriptIndex++;
  const code = match[1];
  try {
    new Function(code);
    console.log(`✅ Script #${scriptIndex} syntax valid (${code.length} chars)`);
  } catch (err) {
    console.error(`❌ Script #${scriptIndex} syntax error:`, err.message);
    process.exit(1);
  }
}
console.log('All inline scripts have 100% valid JavaScript syntax!');
