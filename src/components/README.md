# Components

This folder contains reusable UI components for the Muslim App.

## Component Structure

### HomeHeader
- **Purpose**: Displays Islamic greeting, dates (Arabic & Hijri), and current time
- **Props**: `greeting`, `dateArabic`, `dateHijri`, `currentTime`
- **Features**: Gradient background, responsive text, live time display

### NextPrayerCard  
- **Purpose**: Shows the next upcoming prayer with countdown
- **Props**: `nextPrayer` (object with name, time, timeLeft)
- **Features**: Prayer name in Arabic, countdown timer, Islamic styling

### PrayerTimesPreview
- **Purpose**: Quick overview of all daily prayer times
- **Props**: `prayerTimes` (object), `onViewAll` (function)
- **Features**: Grid layout, "View All" button, Arabic prayer names

### FeatureCard
- **Purpose**: Navigation cards for main app features
- **Props**: `icon`, `title`, `description`, `onPress`, `gradient`
- **Features**: Icon display, gradient backgrounds, touchable

### IslamicQuote
- **Purpose**: Displays Quranic verses or Islamic quotes
- **Props**: `quote`, `source`
- **Features**: Beautiful typography, gradient background, centered layout

## Usage

```javascript
import { 
  HomeHeader,
  NextPrayerCard,
  PrayerTimesPreview,
  FeatureCard,
  IslamicQuote 
} from '../components';
```

## Styling

Each component has its own StyleSheet that follows the app's design system using:
- `colors` from theme constants
- `spacing` for consistent margins/padding  
- `borderRadius` for rounded corners
- `shadows` for depth effects