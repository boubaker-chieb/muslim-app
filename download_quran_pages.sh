#!/bin/bash

# Script to download Quran PNG pages from GitHub repository
# Total pages: 604 (from 001.png to 604.png)

echo "Downloading Quran PNG pages..."

# Create directory if it doesn't exist
mkdir -p assets/quran-pages

# Download pages 1-604 with proper zero-padding
for i in {1..604}; do
    # Format number with leading zeros (001, 002, etc.)
    formatted_num=$(printf "%03d" $i)
    url="https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/${formatted_num}.png"
    output_file="assets/quran-pages/${formatted_num}.png"
    
    echo "Downloading page ${formatted_num}..."
    curl -L "$url" -o "$output_file"
    
    # Add small delay to avoid overwhelming the server
    sleep 0.1
done

echo "Download complete! Downloaded 604 Quran pages."