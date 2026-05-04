# 🚖 Cab Compare – Smart Fare Insights

> Compare Uber, Ola & Rapido fares instantly. Know when to book, when to wait.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# Open http://localhost:3000
```

---

## 🏗 Project Structure

```
cab-compare/
├── app/
│   ├── api/
│   │   └── fares/
│   │       └── route.ts        # Fare computation API
│   ├── globals.css             # Tailwind + custom styles
│   ├── layout.tsx              # Root layout with fonts
│   └── page.tsx                # Main page
├── components/
│   ├── Header.tsx              # App header
│   ├── SearchPanel.tsx         # Pickup/drop inputs
│   ├── ResultsPanel.tsx        # Results orchestrator
│   ├── BestRideBanner.tsx      # Hero recommendation card
│   ├── PredictionCard.tsx      # Book Now / Wait card
│   ├── RideCard.tsx            # Individual ride option
│   ├── TripMeta.tsx            # Route info
│   └── SkeletonPanel.tsx       # Loading skeletons
├── lib/
│   ├── fareEngine.ts           # Core pricing logic
│   └── store.ts                # Zustand state
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── vercel.json
```

---

## 🚀 Deploy to Vercel

### Method 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Method 2: GitHub + Vercel Dashboard
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo → Deploy
4. No env vars needed — works out of the box

---

## 🧮 Fare Calculation Logic

```
Fare = (Base + Distance × RatePerKm × RideMultiplier) × SurgeFactor

Providers:
  Uber:   Base ₹50, Rate ₹12/km
  Ola:    Base ₹40, Rate ₹11/km
  Rapido: Base ₹30, Rate ₹9/km

Surge: 1.0×–2.0× (randomized, live-updating)
```

---

## 🎨 Tech Stack

| Layer      | Tech                     |
|------------|--------------------------|
| Framework  | Next.js 14 (App Router)  |
| Styling    | Tailwind CSS             |
| Animation  | Framer Motion            |
| State      | Zustand                  |
| Fonts      | DM Sans + Playfair Display |
| Deployment | Vercel                   |

---

## 📱 Features

- ✅ Real-time fare comparison across 3 platforms
- ✅ Smart recommendation engine (price + ETA + rating)
- ✅ Book Now vs Wait prediction with confidence %
- ✅ Live price refresh every 15 seconds
- ✅ One-tap booking (deep links to provider apps)
- ✅ Surge detection & alerts
- ✅ Skeleton loading UI
- ✅ Mobile-first responsive design
- ✅ Apple-level UI aesthetics

---

Built with ♥ — production-ready, Vercel-deployable, investor-worthy.
