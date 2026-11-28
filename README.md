# SAINTV® × BMW M MOTORSPORT — AW26 Capsule Storefront

<p align="left">
  <img src="https://img.shields.io/badge/React-18.3-020303?style=flat-square&logo=react&logoColor=61DAFB" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-020303?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6.0-020303?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-020303?style=flat-square&logo=tailwindcss&logoColor=06B6D4" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Supabase-Optional_Sync-020303?style=flat-square&logo=supabase&logoColor=3ECF8E" alt="Supabase" />
  <img src="https://img.shields.io/badge/Vercel-Ready-020303?style=flat-square&logo=vercel&logoColor=white" alt="Vercel Ready" />
</p>

Contemporary streetwear and motorsport fashion flagship co-created between **SAINTV®** and **BMW M Motorsport**. Built with the architectural `#e0e0e0` matte concrete and `#020303` obsidian design language of `SAINTV-ATELIER`, paired with localized Egyptian drop logistics, dual-currency pricing, and an integrated fulfillment desk.

---

## Key Features

### Storefront & Editorial Experience (`/`)
- **Motorsport Editorial Hero & Collab Showroom**: High-framerate campaign video hero, tactile Web Audio sound engine, and an interactive **BMW M3 GTR / M4 CSL** collaboration showcase with limited-edition drop highlights.
- **10-Piece AW26 Capsule Collection**:
  - Outerwear & Calfskin Leather
  - 540gsm Giza-86 Hoodies & Zip-Ups
  - 320gsm Boxy Graphic Tees & Jacquard Knitwear
  - Wide-Leg Paddock Cargos & Open-Hem Sweatpants
- **Split PDP Inspector & CM Boxy Size Guide**: Studio photography, campaign lookbook frames, full centimeter measurement chart, `XS–XL` live stock matrix, 5-segment fit meter, and 1-click **"Complete The Fit"** outfit bundling.
- **Live `LE EGP ⇄ $ USD` Currency Engine**: Instant storefront-wide toggle between Egyptian Pounds (`LE ... EGP` with compare-at drop pricing) and US Dollars (`$ ... USD`).
- **Egyptian Retail & Courier Logistics**:
  - Slide-out shopping bag with a dynamic complimentary **Bosta 24–48h Express** shipping progress bar and cross-sell recommendations.
  - Free flagship in-store pickup in **New Cairo (The Yard / District 5)** and **Sheikh Zayed (Arkan Plaza)**.
  - Checkout supporting **InstaPay**, **Cash on Delivery (COD)**, and **ValU / Card**.

### Fulfillment & Bosta Dispatch Desk (`/admin`)
- Live dashboard tracking active SKUs, remaining unit inventory, total drop orders, and gross revenue in EGP/USD.
- Queue management to advance customer orders across fulfillment stages:
  `Confirmed · Preparing Drop` → `Handed to Bosta Courier` → `Delivered / Picked Up`.

### Companion REST API & Persistence (`backend/`)
- Lightweight zero-framework Node.js + TypeScript HTTP server (`@saintv/backend`) for catalog queries, inventory-checked order creation, public order tracking (`SV-M-XXXXX`), branch configuration, and early-drop newsletter signups.
- **Hybrid Persistence**: Syncs automatically with **Supabase Postgres** when credentials are provided, or falls back seamlessly to a local atomic JSON store (`backend/data/store.json`) and browser `localStorage` for zero-config local runs.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript 5.6, Vite 6, React Router v6 |
| **Styling & Motion** | Tailwind CSS 3.4, Framer Motion 11, Lucide Icons |
| **Audio** | Custom Web Audio API procedural sound engine (`src/lib/audioEngine.ts`) |
| **Backend API** | Node.js (`node:http`), TypeScript (`@saintv/backend`) |
| **Database** | Supabase (`@supabase/supabase-js`) + SQL migrations + local fallback store |
| **Deployment** | Vercel SPA configuration (`vercel.json`) |

---

## Project Structure

```text
SAINTV-BMW-M/
├── backend/                        # Standalone Node.js + TypeScript REST API
│   ├── src/
│   │   ├── catalogSeed.ts          # Initial AW26 capsule & branch seed data
│   │   ├── repository.ts           # Supabase + atomic JSON persistence layer
│   │   ├── server.ts               # HTTP router & static SPA fallback server
│   │   ├── types.ts                # Shared backend domain types
│   │   └── validators.ts           # Request payload & status validation
│   ├── supabase/migrations/        # Backend SQL schema for SAINTV x BMW M
│   ├── .env.example                # Backend environment template
│   └── package.json
├── public/                         # Static showroom, capsule, limited & video assets
├── src/
│   ├── components/                 # Navbar, GarageDrawer (Bag), CheckoutModal, Footer
│   ├── context/AtelierContext.tsx  # Global cart, currency, toast & order state
│   ├── data/capsule.ts             # AW26 garment specs, sizing charts & bundles
│   ├── lib/                        # Web Audio engine & Supabase/localStorage sync
│   ├── pages/AdminPage.tsx         # /admin Bosta Dispatch & Fulfillment Desk
│   ├── sections/                   # Hero, BmwCollab, Capsule & Branches sections
│   ├── types/atelier.ts            # Storefront TypeScript interfaces
│   ├── App.tsx                     # Routes & mobile quick-bag overlays
│   └── main.tsx
├── supabase/migrations/            # Root Supabase schema migrations
├── vercel.json                     # Vercel build & SPA rewrite rules
└── vite.config.ts                  # Vite bundler & chunk splitting config
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 18.x`
- **npm** `>= 9.x`

### 1. Clone the Repository

```bash
git clone https://github.com/muhamedgad444-netizen/SAINTV-BMW-M.git
cd SAINTV-BMW-M
```

### 2. Install & Run the Storefront

```bash
npm install
npm run dev
```

The storefront starts at **`http://localhost:5180`** (and the fulfillment desk at **`http://localhost:5180/admin`**).

### 3. Run the Optional Backend API

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The API server runs at **`http://localhost:4000`**.

---

## Environment Variables

Both the storefront and backend work out of the box without cloud keys using local storage fallbacks. To enable **Supabase** cloud persistence:

### Frontend (`.env` in project root)

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-or-publishable-key
```

### Backend (`backend/.env`)

```env
PORT=4000
CORS_ORIGIN=http://localhost:5180
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Apply the SQL schemas in `supabase/migrations/` and `backend/supabase/migrations/` to initialize your Postgres tables.

---

## Backend API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check, uptime, and active storage mode |
| `GET` | `/api/products` | List all AW26 capsule garments and live stock counts |
| `GET` | `/api/products/:idOrSku` | Fetch a single garment by ID or SKU |
| `GET` | `/api/branches` | Retrieve flagship pickup branches and shipping thresholds |
| `GET` | `/api/orders` | List all customer drop orders |
| `GET` | `/api/orders/track/:orderNumber` | Public order lookup by tracking code (`SV-M-XXXXX`) |
| `POST` | `/api/orders` | Validate stock, decrement inventory, and create a new order |
| `PATCH` | `/api/orders/:id/status` | Advance an order's fulfillment/courier status |
| `POST` | `/api/newsletter` | Register an email for early drop notifications |

---

## Scripts

### Root Storefront
- `npm run dev` — Start the Vite dev server on port `5180`
- `npm run build` — Type-check (`tsc --noEmit`) and build production bundle into `dist/`
- `npm run preview` — Preview the production build on port `4173`

### Backend (`backend/`)
- `npm run dev` — Compile TypeScript and start the API server on port `4000`
- `npm run build` — Compile TypeScript to `backend/dist/`
- `npm start` — Run compiled server (`node dist/server.js`)
- `npm run typecheck` — Type-check backend sources without emitting files

---

## Deployment

This repository includes a preconfigured `vercel.json` for zero-config SPA deployment on **Vercel**:

1. Import [`muhamedgad444-netizen/SAINTV-BMW-M`](https://github.com/muhamedgad444-netizen/SAINTV-BMW-M) into Vercel.
2. Keep the default build command (`npm run build`) and output directory (`dist`).
3. *(Optional)* Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Project Settings → Environment Variables.
