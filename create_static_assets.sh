#!/bin/bash

# Generate a static mapping file for React Native compatibility
echo "Creating static asset mapping..."

cat > src/utils/quranAssets.js << 'EOF'
// Static asset mapping for all Quran pages
// This file contains all require statements for React Native compatibility

export const quranPageAssets = {
EOF

cd assets/quran-pages

# Generate static require statements in smaller chunks
for i in {1..100}; do
    formatted_num=$(printf "%03d" $i)
    if [ -f "${formatted_num}.png" ]; then
        echo "  ${i}: require('../../assets/quran-pages/${formatted_num}.png')," >> ../../src/utils/quranAssets.js
    fi
done

echo "" >> ../../src/utils/quranAssets.js
echo "  // Pages 101-200" >> ../../src/utils/quranAssets.js

for i in {101..200}; do
    formatted_num=$(printf "%03d" $i)
    if [ -f "${formatted_num}.png" ]; then
        echo "  ${i}: require('../../assets/quran-pages/${formatted_num}.png')," >> ../../src/utils/quranAssets.js
    fi
done

echo "" >> ../../src/utils/quranAssets.js
echo "  // Pages 201-300" >> ../../src/utils/quranAssets.js

for i in {201..300}; do
    formatted_num=$(printf "%03d" $i)
    if [ -f "${formatted_num}.png" ]; then
        echo "  ${i}: require('../../assets/quran-pages/${formatted_num}.png')," >> ../../src/utils/quranAssets.js
    fi
done

echo "" >> ../../src/utils/quranAssets.js
echo "  // Pages 301-400" >> ../../src/utils/quranAssets.js

for i in {301..400}; do
    formatted_num=$(printf "%03d" $i)
    if [ -f "${formatted_num}.png" ]; then
        echo "  ${i}: require('../../assets/quran-pages/${formatted_num}.png')," >> ../../src/utils/quranAssets.js
    fi
done

echo "" >> ../../src/utils/quranAssets.js
echo "  // Pages 401-500" >> ../../src/utils/quranAssets.js

for i in {401..500}; do
    formatted_num=$(printf "%03d" $i)
    if [ -f "${formatted_num}.png" ]; then
        echo "  ${i}: require('../../assets/quran-pages/${formatted_num}.png')," >> ../../src/utils/quranAssets.js
    fi
done

echo "" >> ../../src/utils/quranAssets.js
echo "  // Pages 501-604" >> ../../src/utils/quranAssets.js

for i in {501..604}; do
    formatted_num=$(printf "%03d" $i)
    if [ -f "${formatted_num}.png" ]; then
        echo "  ${i}: require('../../assets/quran-pages/${formatted_num}.png')," >> ../../src/utils/quranAssets.js
    fi
done

cat >> ../../src/utils/quranAssets.js << 'EOF'
};

export default quranPageAssets;
EOF

echo "✅ Generated static asset mapping with $(grep -c "require" ../../src/utils/quranAssets.js) pages"