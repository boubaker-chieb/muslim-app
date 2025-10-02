#!/bin/bash

# Script to download remaining Quran PNG pages (11-604)
echo "Downloading remaining Quran PNG pages (11-604)..."

cd assets/quran-pages

# Download pages 11-50 first (medium batch)
for i in {11..50}; do
    formatted_num=$(printf "%03d" $i)
    url="https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/${formatted_num}.png"
    
    if [ ! -f "${formatted_num}.png" ]; then
        echo "Downloading page ${formatted_num}..."
        curl -L "$url" -o "${formatted_num}.png" --silent
        sleep 0.05  # Small delay to be respectful
    else
        echo "Page ${formatted_num} already exists, skipping..."
    fi
done

echo "Downloaded pages 11-50. Run this script again to download more pages."
echo "Current progress: Downloaded $(ls -1 *.png | wc -l) out of 604 total pages."