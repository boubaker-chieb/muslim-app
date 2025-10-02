#!/bin/bash

# Verification script for offline Quran reader
echo "🔍 Verifying Offline Quran Reader Setup..."
echo "============================================"

# Check if all pages are downloaded
cd assets/quran-pages
total_files=$(ls -1 *.png | wc -l)
echo "📄 Downloaded pages: $total_files / 604"

if [ "$total_files" -eq 604 ]; then
    echo "✅ All Quran pages downloaded successfully!"
else
    echo "❌ Missing $((604 - total_files)) pages"
    exit 1
fi

# Check directory size
size=$(du -sh . | cut -f1)
echo "💾 Total size: $size"

# Check index file
if [ -f "index.js" ]; then
    requires=$(grep -c "require" index.js)
    echo "📋 Index file: ✅ ($requires require statements)"
else
    echo "📋 Index file: ❌ Missing"
    exit 1
fi

# Check for any corrupted files (0 byte files)
corrupted=$(find . -name "*.png" -size 0 | wc -l)
if [ "$corrupted" -eq 0 ]; then
    echo "🔍 File integrity: ✅ All files have content"
else
    echo "🔍 File integrity: ❌ Found $corrupted corrupted files"
    find . -name "*.png" -size 0
fi

echo ""
echo "🎉 Offline Quran Reader Verification Complete!"
echo "📱 Your app now works completely offline for Quran reading"
echo "⚡ Benefits:"
echo "   - Instant page loading (no network delays)"
echo "   - Works without internet connection"  
echo "   - Reduced data usage"
echo "   - Better user experience"