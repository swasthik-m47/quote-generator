# Daily Wisdom — Random Quote Generator

A polished React quote generator with category filtering, favorites, history navigation, and clipboard sharing.

## Project Structure

```
quote-generator/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx               # Entry point
    ├── App.jsx                # Root component
    ├── data/
    │   └── quotes.js          # 20 quotes + category list
    ├── hooks/
    │   └── useQuote.js        # All quote logic (state, navigation, favorites)
    ├── components/
    │   ├── QuoteCard.jsx      # Displays current quote with animation
    │   ├── Controls.jsx       # New / Back / Forward / Favorite / Share buttons
    │   ├── CategoryFilter.jsx # Filter pills by category
    │   ├── FavoritesList.jsx  # Collapsible saved quotes panel
    │   └── Toast.jsx          # Clipboard copy notification
    └── styles/
        ├── global.css         # CSS variables, body, reset
        ├── App.module.css
        ├── QuoteCard.module.css
        ├── Controls.module.css
        ├── CategoryFilter.module.css
        ├── FavoritesList.module.css
        └── Toast.module.css
```

## Getting Started

```bash
npm install
npm run dev
```

## Features

- 🎲 **Random quotes** from 20 curated entries across 10 categories  
- 🗂 **Category filter** — narrow down quotes by topic  
- ← → **History navigation** — step back and forward through viewed quotes  
- ♥ **Favorites** — save quotes and view them in a collapsible panel  
- ⎘ **Copy to clipboard** — share any quote instantly  
- ✨ **Smooth animations** — fade transitions on every quote change  
