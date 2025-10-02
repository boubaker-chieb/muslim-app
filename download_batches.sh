#!/bin/bash

# Script to download all Quran PNG pages efficiently in batches
echo "Starting comprehensive Quran pages download..."

cd assets/quran-pages

# Function to download a batch of pages
download_batch() {
    local start=$1
    local end=$2
    local batch_name=$3
    
    echo "Downloading batch: $batch_name (pages $start-$end)..."
    
    for i in $(seq $start $end); do
        formatted_num=$(printf "%03d" $i)
        url="https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/${formatted_num}.png"
        
        if [ ! -f "${formatted_num}.png" ]; then
            echo "  Downloading page ${formatted_num}..."
            curl -L "$url" -o "${formatted_num}.png" --silent --fail
            
            if [ $? -eq 0 ]; then
                echo "    ✓ Downloaded ${formatted_num}.png"
            else
                echo "    ✗ Failed to download ${formatted_num}.png"
            fi
            
            # Small delay to be respectful to the server
            sleep 0.02
        else
            echo "    Page ${formatted_num} already exists, skipping..."
        fi
    done
    
    echo "Completed batch: $batch_name"
    echo "Current progress: Downloaded $(ls -1 *.png | wc -l) out of 604 total pages."
    echo ""
}

# Download in manageable batches
download_batch 51 100 "Batch 1"
download_batch 101 150 "Batch 2" 
download_batch 151 200 "Batch 3"
download_batch 201 250 "Batch 4"
download_batch 251 300 "Batch 5"

echo "Downloaded first 300 pages. Run again to continue with remaining pages (301-604)."