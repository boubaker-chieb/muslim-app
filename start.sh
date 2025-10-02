#!/bin/bash

echo "🕌 Welcome to Muslim App - تطبيق المسلم الشامل"
echo "=================================================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed!"
    echo ""
fi

# Check for required assets
echo "🎨 Checking assets..."
if [ ! -f "assets/icon.png" ]; then
    echo "⚠️  Warning: assets/icon.png not found"
    echo "   Please add your app icon (1024x1024 PNG)"
fi

if [ ! -f "assets/splash.png" ]; then
    echo "⚠️  Warning: assets/splash.png not found"  
    echo "   Please add your splash screen image (1284x2778 PNG)"
fi

if [ ! -f "assets/adaptive-icon.png" ]; then
    echo "⚠️  Warning: assets/adaptive-icon.png not found"
    echo "   Please add your adaptive icon (1024x1024 PNG)"
fi

if [ ! -f "assets/favicon.png" ]; then
    echo "⚠️  Warning: assets/favicon.png not found"
    echo "   Please add your favicon (48x48 PNG)"
fi

echo ""
echo "🚀 Starting development server..."
echo "   Use Expo Go app to scan the QR code"
echo "   Or press 'a' for Android, 'i' for iOS, 'w' for web"
echo ""

npm start