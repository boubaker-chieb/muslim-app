// Generate all require statements as a single object
const fs = require('fs');
const path = require('path');

const quranPagesDir = path.join(__dirname, 'assets', 'quran-pages');

// Check if directory exists
if (!fs.existsSync(quranPagesDir)) {
  console.error('Quran pages directory not found');
  process.exit(1);
}

let output = '// Import available local Quran page assets - All 604 pages\n';
output += 'const localQuranPages = {\n';

for (let i = 1; i <= 604; i++) {
  const paddedNumber = i.toString().padStart(3, '0');
  const filePath = path.join(quranPagesDir, `${paddedNumber}.png`);
  
  if (fs.existsSync(filePath)) {
    output += `  ${i}: require('../../assets/quran-pages/${paddedNumber}.png'),\n`;
  }
}

output += '};\n';

console.log(output);
console.log(`\n// Generated ${Object.keys(require).length} require statements`);