#!/bin/bash

# Generate optimized require statements for React Native
echo "// Import available local Quran page assets - All 604 pages"
echo "const localQuranPages = {"

cd assets/quran-pages

# Generate in groups of 50 for better readability
for i in {1..604}; do
    formatted_num=$(printf "%03d" $i)
    
    # Add comments every 50 pages
    if [ $((i % 50)) -eq 1 ] && [ $i -gt 1 ]; then
        echo ""
        echo "  // Pages $i-$((i + 49 > 604 ? 604 : i + 49))"
    fi
    
    if [ $i -eq 1 ]; then
        echo "  // Pages 1-50"
    fi
    
    echo "  $i: require('../../assets/quran-pages/${formatted_num}.png'),"
done

echo "};"