# Components Organization

This directory contains all React Native components organized by screen/feature for better maintainability and development experience.

## Folder Structure

```
src/components/
├── home/                 # HomeScreen components
├── prayer-times/         # PrayerTimesScreen components  
├── qibla/               # QiblaScreen components
├── quran/               # QuranScreen components
├── shared/              # Shared/common components
└── index.js             # Main exports file
```

## Screen-Based Organization

### 🏠 Home Screen (`/home`)
- **HomeHeader.js** - App header with title and subtitle
- **NextPrayerCard.js** - Shows next prayer time with countdown
- **PrayerTimesPreview.js** - Quick preview of all prayer times
- **FeatureCard.js** - Navigation cards for app features
- **IslamicQuote.js** - Display random Islamic quotes

### 🕌 Prayer Times Screen (`/prayer-times`)
- **PrayerCard.js** - Individual prayer time display card
- **LocationInfo.js** - Current location information
- **DateNavigation.js** - Date picker and navigation controls

### 🧭 Qibla Screen (`/qibla`)
- **QiblaHeader.js** - Qibla direction header with info
- **CompassRose.js** - SVG compass with direction indicators
- **CalibrationButton.js** - Compass calibration controls
- **QiblaInstructions.js** - Usage instructions card

### 📖 Quran Screen (`/quran`)
- **QuranTabButton.js** - Tab navigation buttons (Surahs/Juz/Pages)
- **SurahCard.js** - Individual surah display card
- **QuranSearchBar.js** - Search functionality for surahs
- **JuzCard.js** - Juz (chapter) display card
- **PageCard.js** - Quran page navigation card

### 🔄 Shared Components (`/shared`)
- **LoadingScreen.js** - Loading screen with Islamic styling

## Usage

Import components using the organized structure:

```javascript
// Import from main index (recommended)
import {
  HomeHeader,
  NextPrayerCard, 
  PrayerCard,
  QiblaHeader,
  LoadingScreen
} from '../components';

// Or import specific screen components
import { HomeHeader, NextPrayerCard } from '../components/home';
import { PrayerCard, DateNavigation } from '../components/prayer-times';
```

## Benefits

✅ **Better Organization** - Components grouped by functionality
✅ **Easier Navigation** - Find components related to specific screens
✅ **Improved Maintainability** - Clear separation of concerns
✅ **Scalable Structure** - Easy to add new screen-specific components
✅ **Developer Experience** - Intuitive file organization