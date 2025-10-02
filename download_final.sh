#!/bin/bash

# Script to complete the remaining Quran pages download (301-604)
echo "Downloading final batches of Quran pages (301-604)..."

cd assets/quran-pages

# Function to download a batch of pages with progress
download_final_batch() {
    local start=$1
    local end=$2
    local batch_name=$3
    
    echo "Downloading $batch_name (pages $start-$end)..."
    
    local count=0
    local batch_size=$((end - start + 1))
    
    for i in $(seq $start $end); do
        formatted_num=$(printf "%03d" $i)
        url="https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/${formatted_num}.png"
        
        if [ ! -f "${formatted_num}.png" ]; then
            curl -L "$url" -o "${formatted_num}.png" --silent --fail
            count=$((count + 1))
            
            # Show progress every 10 files
            if [ $((count % 10)) -eq 0 ]; then
                echo "  Progress: $count/$batch_size downloaded in $batch_name"
            fi
            
            sleep 0.01  # Minimal delay
        fi
    done
    
    echo "✓ Completed $batch_name: downloaded $count new pages"
    echo "Total progress: $(ls -1 *.png | wc -l) out of 604 pages"
    echo ""
}

# Download remaining pages in efficient batches
download_final_batch 301 400 "Final Batch 1"
download_final_batch 401 500 "Final Batch 2"
download_final_batch 501 604 "Final Batch 3"

echo "🎉 Download complete! All Quran pages are now available locally."
echo "Final count: $(ls -1 *.png | wc -l) pages downloaded"

# Update the require statements
echo "Generating final require statements..."
cd ../..
./generate_requires.sh > final_requires.txt
echo "✓ Final require statements saved to final_requires.txt"
echo "  You can now update src/utils/quranData.js with all 604 pages!"