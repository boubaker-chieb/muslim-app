#!/bin/bash

# Generate complete static require mapping for all 604 Quran pages
echo "Generating complete local asset mapping for quranData.js..."

cat > temp_complete_mapping.js << 'EOF'
/**
 * Get Quran page image source (local asset) - Complete mapping
 * @param {number} pageNumber - Page number (1-604)
 * @returns {object} - Local asset source
 */
export function getQuranPageUrl(pageNumber) {
  // Complete mapping for all 604 pages - fully offline
  const localPages = {
EOF

cd assets/quran-pages

# Generate require statements for all pages
for i in {1..604}; do
    formatted_num=$(printf "%03d" $i)
    if [ -f "${formatted_num}.png" ]; then
        echo "    ${i}: require('../../assets/quran-pages/${formatted_num}.png')," >> ../../temp_complete_mapping.js
    fi
done

cat >> ../../temp_complete_mapping.js << 'EOF'
  };
  
  // Return local asset - all pages are available offline
  if (localPages[pageNumber]) {
    return localPages[pageNumber];
  }
  
  // This should never happen since all pages are included
  console.error(`Quran page ${pageNumber} not found in local assets`);
  return null;
}
EOF

echo "✅ Complete mapping generated in temp_complete_mapping.js"
echo "📄 Generated mappings for $(grep -c "require" temp_complete_mapping.js) pages"
echo ""
echo "To use this complete mapping:"
echo "1. Copy the function from temp_complete_mapping.js"
echo "2. Replace the getQuranPageUrl function in src/utils/quranData.js"
echo "3. All 604 pages will be available offline!"
echo ""
echo "⚠️  Note: This will increase app bundle size due to all static requires"