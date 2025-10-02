#!/bin/bash

# Generate complete localQuranPages object efficiently
echo "Generating compact require statements for all 604 pages..."

cd assets/quran-pages

echo "// All Quran pages (1-604) - Auto-generated"
echo "const localQuranPages = {};"
echo ""
echo "// Dynamically require all pages"
echo "for (let i = 1; i <= 604; i++) {"
echo "  const pageNum = i.toString().padStart(3, '0');"
echo "  try {"
echo "    localQuranPages[i] = require(\`../../assets/quran-pages/\${pageNum}.png\`);"
echo "  } catch (e) {"
echo "    console.warn(\`Failed to load page \${i}:\`, e);"
echo "  }"
echo "}"

echo ""
echo "Copy the above code to replace the localQuranPages section in src/utils/quranData.js"