#!/bin/bash

# Generate index.js file for all Quran page assets
echo "Generating assets/quran-pages/index.js for all 604 pages..."

cat > assets/quran-pages/index.js << 'EOF'
// Auto-generated index file for all Quran page assets
// This file maps page numbers to their local assets for React Native compatibility

const quranAssets = {
EOF

cd assets/quran-pages

# Generate require statements for all existing files
for i in {1..604}; do
    formatted_num=$(printf "%03d" $i)
    if [ -f "${formatted_num}.png" ]; then
        echo "  ${i}: require('./${formatted_num}.png')," >> index.js
    fi
done

cat >> index.js << 'EOF'
};

export default quranAssets;

// Export individual getters for better tree-shaking
export const getQuranPage = (pageNumber) => {
  return quranAssets[pageNumber] || null;
};

export const getAllPages = () => quranAssets;

export const getPageCount = () => Object.keys(quranAssets).length;
EOF

echo "✅ Generated index.js with $(grep -c "require" assets/quran-pages/index.js) page assets"