#!/bin/bash

# Download all remaining Quran pages (301-604) efficiently
echo "Downloading remaining Quran pages (301-604) for offline reading..."

cd "$(dirname "$0")/assets/quran-pages"

# Function to download with progress tracking
download_remaining_pages() {
    local total_to_download=304  # 604 - 300 = 304 remaining
    local downloaded=0
    local failed=0
    
    echo "Starting download of $total_to_download remaining pages..."
    echo "Progress: [                    ] 0%"
    
    for i in $(seq 301 604); do
        formatted_num=$(printf "%03d" $i)
        url="https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/master/${formatted_num}.png"
        
        if [ ! -f "${formatted_num}.png" ]; then
            curl -L "$url" -o "${formatted_num}.png" --silent --fail --max-time 30
            
            if [ $? -eq 0 ] && [ -f "${formatted_num}.png" ]; then
                downloaded=$((downloaded + 1))
            else
                echo "Failed to download page ${formatted_num}"
                failed=$((failed + 1))
            fi
            
            # Show progress every 10 downloads
            if [ $((downloaded % 10)) -eq 0 ]; then
                local percent=$((downloaded * 100 / total_to_download))
                local bars=$((percent / 5))
                local spaces=$((20 - bars))
                
                printf "\rProgress: ["
                for j in $(seq 1 $bars); do printf "="; done
                for j in $(seq 1 $spaces); do printf " "; done
                printf "] %d%% (%d/%d)" $percent $downloaded $total_to_download
            fi
            
            # Small delay to be respectful
            sleep 0.01
        fi
    done
    
    echo ""
    echo "✅ Download complete!"
    echo "📊 Statistics:"
    echo "   - Downloaded: $downloaded new pages"
    echo "   - Failed: $failed pages"
    echo "   - Total pages: $(ls -1 *.png | wc -l)"
    echo "   - Target: 604 pages"
}

# Start the download
download_remaining_pages

# Verify we have all pages
total_files=$(ls -1 *.png | wc -l)
if [ "$total_files" -eq 604 ]; then
    echo "🎉 SUCCESS: All 604 Quran pages downloaded!"
    echo "📱 Your Quran reader is now completely offline-ready!"
else
    echo "⚠️  Downloaded $total_files out of 604 pages"
    echo "   Some pages may have failed to download"
fi