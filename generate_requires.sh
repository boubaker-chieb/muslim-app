#!/bin/bash

# Generate require statements for all PNG files in assets/quran-pages
echo "Generating require statements for Quran pages..."

cd assets/quran-pages

# Count current files
file_count=$(ls -1 *.png 2>/dev/null | wc -l)
echo "Found $file_count PNG files"

# Generate the require statements
echo "const localQuranPages = {"

for file in $(ls *.png 2>/dev/null | sort -V); do
    # Extract number from filename (001.png -> 1)
    page_num=$(echo "$file" | sed 's/^0*//' | sed 's/\.png$//')
    echo "  $page_num: require('../../assets/quran-pages/$file'),"
done

echo "};"

echo ""
echo "Copy the above object to replace the localQuranPages in src/utils/quranData.js"