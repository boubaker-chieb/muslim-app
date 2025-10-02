# 🕌 Muslim App - Setup & Installation Guide

## Prerequisites

Before starting, ensure you have:

- **Node.js** 16 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Expo CLI** (`npm install -g @expo/cli`)
- **Mobile device** with Expo Go app ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

## Quick Setup

### 1. Installation
```bash
# Navigate to the project directory
cd /Users/boubakerchieb/Documents/Projets/ReactNative/MuslimApp

# Install dependencies (already done)
npm install

# Fix dependency versions for Expo SDK
npx expo install --fix
```

### 2. Asset Setup (Optional)
```bash
# Current app has placeholder assets
# For production, replace with proper Islamic-themed icons:

# Replace these files with proper PNG images:
# - assets/icon.png (1024x1024) - App icon
# - assets/splash.png (1284x2778) - Splash screen  
# - assets/adaptive-icon.png (1024x1024) - Android adaptive icon
# - assets/favicon.png (48x48) - Web favicon
```

### 3. Start Development Server
```bash
# Method 1: Use the start script
./start.sh

# Method 2: Direct npm command
npm start

# Method 3: Expo CLI
npx expo start
```

### 4. Run on Device/Simulator

#### Physical Device (Recommended)
1. Install **Expo Go** app on your phone
2. Scan the QR code displayed in terminal
3. App will load automatically

#### iOS Simulator (Mac only)
```bash
# Press 'i' in terminal, or
npx expo start --ios
```

#### Android Emulator
```bash
# Press 'a' in terminal, or
npx expo start --android
```

## Features Overview

### 🏠 Home Screen
- Live Islamic greeting and time
- Next prayer countdown
- Quick access to all features
- Beautiful Islamic design

### 🕌 Prayer Times
- Location-based accurate calculations
- Next prayer highlighting
- Multi-day support
- Refresh capability

### 🧭 Qibla Direction  
- Real-time compass
- Distance to Kaaba
- Visual direction indicator
- Calibration support

### 📖 Quran Reader
- Complete 604-page Quran
- Browse by Surahs, Juz, or Pages
- Bookmarking system
- Fullscreen reading mode
- Search functionality

### ⚙️ Settings
- Prayer notifications
- Display preferences  
- Location services
- App information

## Technical Details

### Architecture
- **React Native + Expo**: Cross-platform development
- **React Navigation**: Tab and stack navigation
- **Expo Location**: GPS for prayer times and Qibla
- **Expo Sensors**: Magnetometer for compass
- **Moment.js**: Date/time with Arabic locale

### External Data
- **Quran Images**: From [GovarJabbar/Quran-PNG](https://github.com/GovarJabbar/Quran-PNG)
- **Prayer Calculations**: Astronomical algorithms
- **Islamic Calendar**: Hijri date conversion

## Permissions Required

The app requests these permissions:

- **📍 Location**: Essential for prayer times and Qibla direction
- **🔔 Notifications**: Optional for prayer reminders  
- **💾 Storage**: Local bookmarks and settings only

## Troubleshooting

### Common Issues

1. **"Metro bundler stopped"**
   ```bash
   # Clear cache and restart
   npx expo start --clear
   ```

2. **"Network error"**
   - Ensure device and computer are on same WiFi
   - Check firewall settings
   - Restart Expo CLI

3. **"Location not working"**
   - Grant location permissions in phone settings
   - Enable location services
   - Try on physical device (not simulator)

4. **"Images not loading"**
   - Check internet connection
   - Verify GitHub repository access
   - Try refreshing the screen

### Debug Mode
```bash
# Start with debug information
npx expo start --dev-client

# Check logs
npx expo logs
```

## Development Commands

```bash
# Start development server
npm start

# Start with platform specific
npm run android  # Android
npm run ios      # iOS  
npm run web      # Web browser

# Check dependencies
npx expo doctor

# Update dependencies
npx expo install --fix

# Build for production
npx expo build
```

## Project Structure

```
MuslimApp/
├── App.js                 # Main app component
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── babel.config.js       # Babel configuration
├── assets/               # App icons and images
├── src/
│   ├── screens/          # All app screens
│   ├── components/       # Reusable components
│   ├── utils/            # Utility functions
│   └── constants/        # Theme and constants
└── README.md            # Documentation
```

## Production Deployment

### App Store Preparation
```bash
# Build for iOS
npx expo build:ios

# Build for Android
npx expo build:android

# Or use EAS Build (recommended)
npx eas build --platform all
```

### Asset Requirements
- Replace placeholder assets with high-quality Islamic designs
- Ensure proper dimensions and formats
- Test on multiple devices and screen sizes

## Contributing

This app is built for the Muslim community. Contributions welcome:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/islamic-feature`)
3. Commit changes (`git commit -am 'Add Islamic feature'`)
4. Push to branch (`git push origin feature/islamic-feature`)
5. Create Pull Request

## Support

For issues or questions:
- Check this documentation first
- Review the code comments
- Submit GitHub issues
- Contact the development team

---

**May Allah accept this effort and make it beneficial for the Muslim ummah worldwide.** 🤲

*Built with React Native, designed with Islamic values* 🕌