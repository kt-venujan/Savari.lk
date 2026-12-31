# சவாரி (Savari) — Sri Lanka Bull Racing Platform

A mobile-first, trilingual (**தமிழ் / සිංහල / English**) traditional bullock cart racing (*Savari / Thirikkal*) platform focused on **Northern Province** and island-wide tracks across Sri Lanka.

## Features

- **Trilingual Support (Tamil Default):** Instant switching between **தமிழ்**, **සිංහල**, and **English** across all pages with layout-locked headers and hero sections.
- **Sri Lankan Portal Masthead:** 3-column header featuring the **சவாரி** logo, language switcher, live race search, organizer admin access, and a seamless continuous red live-race ticker.
- **Live Races & Points Table (`/races` & `/races/[id]`):** Filter races by province, status (`Live Today`, `This Weekend`, `Upcoming`), or search strictly by race name and location. Click any race to view its live **Points Table** and **Rounds / Matchups**.
- **Organizer Admin Portal (`/admin`):** Blurred modal Sign In / Sign Up for racing associations to create races, toggle live status, manage teams (`Team A`, `Team B`, etc.), update points (`+3 Win`, `+1`, `-1`), and record round winners.
- **Provincial Circuits (`/regions`):** Dedicated regional showcase featuring Northern Province, Wayamba, Western Coastal, and Southern Ruhunu tracks with authentic local photography.
- **Bull Exchange Preview (`/exchange`):** Upcoming marketplace preview and early-access buyer/seller registration form.
- **Living Heritage (`/heritage`):** Documentary showcase celebrating traditional bullock cart racing culture.
- **PWA Installable:** Includes Web App Manifest (`manifest.webmanifest`), custom `Favicon.png`, and service worker support for mobile "Add to Home Screen".
- **Smooth Loaders:** First-visit splash screen with logo and a sleek yellow top-header navigation progress bar.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Typography:** Inter, Noto Sans Tamil, Noto Sans Sinhala
- **State Persistence:** React Context + `localStorage` (ready for database/API integration)

## Pages / Routes

| Route | Description |
| --- | --- |
| `/` | Main landing page |
| `/races` | Searchable & filterable live/upcoming races |
| `/races/[id]` | Live points table & rounds for a specific race |
| `/regions` | Provincial circuits across Sri Lanka |
| `/exchange` | Bull buying & selling preview + waitlist |
| `/heritage` | Traditional Savari heritage |
| `/admin` | Organizer sign in/up & race management console |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open `http://localhost:3000` in your browser.
