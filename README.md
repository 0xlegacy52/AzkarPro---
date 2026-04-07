# AzkarPro - تطبيق الأذكار والأدعية التفاعلي

## Overview
AzkarPro is a comprehensive Islamic Azkar (remembrance) and Duas (supplications) web application built as a Progressive Web App. It features offline-capable local storage, beautiful Arabic RTL design with glassmorphism, and interactive counters.

## Tech Stack
- **Frontend**: React 19 + Vite
- **State Management**: Zustand with persist middleware (localStorage)
- **Routing**: React Router DOM
- **Styling**: Custom CSS with glassmorphism, RTL support, Amiri Arabic font
- **Animations**: CSS animations (pulse, slide-in, shimmer)

## Project Structure
```
src/
├── main.jsx              # Entry point
├── App.jsx               # Router setup with dark mode/font size
├── components/
│   ├── BottomNav.jsx     # Bottom tab navigation
│   └── ZikrCard.jsx      # Reusable zikr card with counter/favorite/share
├── pages/
│   ├── HomePage.jsx      # Main page with hero, quote, progress, categories
│   ├── AzkarPage.jsx     # Azkar list page (morning/evening/sleep/wakeup/prayer)
│   ├── TasbihPage.jsx    # Tasbih counter with circular button
│   ├── NamesPage.jsx     # 99 Names of Allah grid
│   ├── StatsPage.jsx     # Statistics, streak, heatmap
│   ├── SettingsPage.jsx  # Dark mode, font size
│   ├── OccasionsPage.jsx # Occasion categories grid
│   ├── OccasionDetailPage.jsx # Occasion-specific azkar
│   ├── DuasPage.jsx      # Compiled duas
│   └── FavoritesPage.jsx # User favorites
├── store/
│   └── useStore.js       # Zustand store with persist
├── data/
│   └── azkar.js          # All azkar data (morning, evening, sleep, etc.)
└── styles/
    └── index.css         # Global styles with RTL, glassmorphism, dark mode
```

## Features
- Morning/Evening/Sleep/Wakeup/Prayer azkar with tap-to-count
- Tasbih counter with circular progress ring
- 14 occasion categories (eating, travel, mosque, etc.)
- Compiled duas from Quran and Sunnah
- 99 Names of Allah with meanings
- Favorites system
- Dark mode / Light mode
- Adjustable font size
- Progress tracking with heatmap
- Streak tracking
- Share functionality
- Vibration on completion
- Auto-scroll to last position

## Running
- Dev server: `npm run dev` on port 5000
