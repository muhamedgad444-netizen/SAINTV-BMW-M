# SAINTV® × BMW M MOTORSPORT — AW26 Collaboration

Contemporary streetwear and motorsport fashion flagship co-created between **SAINTV®** and **BMW M Motorsport**, organized cleanly into **`frontend/`** and **`backend/`** workspaces for easy developer handover and customization.

---

## Repository Structure

```text
SAINTV-BMW-M/
├── frontend/                  # React 18 + TypeScript + Vite 6 + Tailwind CSS storefront & admin desk
│   ├── public/                # Capsule photography, limited drops, showroom & hero videos
│   ├── src/
│   │   ├── components/        # Navbar, BagDrawer, CheckoutModal, Footer
│   │   ├── context/           # Global currency, cart, wishlist & order state (AtelierContext.tsx)
│   │   ├── data/              # Single source of truth for products, bundles & branches (capsule.ts)
│   │   ├── lib/               # WebAudio engine (audioEngine.ts) & API/Supabase client (orderStore.ts)
│   │   ├── pages/             # Bosta fulfillment & order status desk (AdminPage.tsx)
│   │   ├── sections/          # HeroSection, BmwCollabSection, CapsuleSection, BranchesSection
│   │   └── types/             # Strict TypeScript interfaces (atelier.ts)
│   ├── .env.example           # Optional VITE_API_URL & Supabase variables
│   └── package.json           # @saintv/frontend
├── backend/                   # Node.js + TypeScript REST API & inventory/order engine
│   ├── src/                   # HTTP server, catalog seed, validators & persistence layer
│   ├── supabase/              # PostgreSQL / Supabase SQL migration schema with RLS policies
│   ├── .env.example           # Backend port, CORS & optional Supabase service credentials
│   └── package.json           # @saintv/backend
├── vercel.json                # Vercel build & SPA routing config pointing to frontend/
└── README.md
```

---

## Developer Handover & Customization Guide

A developer modifying this project for a client only needs to touch these well-isolated files:

1. **Edit Products, Prices (`EGP` / `USD`), Stock, Sizing & Lookbook Bundles**
   - Frontend catalog: `frontend/src/data/capsule.ts` (`CAPSULE_GARMENTS`, `LOOKBOOK_FITS`, `EGYPT_BRANCHES`, `FREE_BOSTA_THRESHOLD_EGP`)
   - Backend catalog seed: `backend/src/catalogSeed.ts`
2. **Edit Brand Colors, Fonts & Pill Button Styles**
   - Design tokens (`:root` variables `--sn2-concrete`, `--coddi-obsidian`, `--coddi-red`, `--coddi-paper`) and utility classes live in `frontend/src/index.css` and `frontend/tailwind.config.js`.
3. **Swap Hero Videos, Showroom Clips & Product Photography**
   - Replace media files inside `frontend/public/media/`, `frontend/public/capsule/`, or `frontend/public/limited/`.
   - Hero slides and video controls live in `frontend/src/sections/HeroSection.tsx`; the BMW M3 GTR collaboration showcase lives in `frontend/src/sections/BmwCollabSection.tsx`.
4. **Modify Checkout, Payment Methods or Shipping Rules**
   - Checkout form & InstaPay / Bosta COD / ValU options: `frontend/src/components/CheckoutModal.tsx`
   - Order persistence (LocalStorage + optional REST API + optional Supabase): `frontend/src/lib/orderStore.ts`

---

## Run Frontend (`frontend/`)

```bash
cd frontend
cp .env.example .env   # Optional: set VITE_API_URL or VITE_SUPABASE_URL
npm install
npm run dev
```

- **Storefront**: `http://localhost:5180`
- **Admin Desk**: `http://localhost:5180/admin`
- **Production Build**: `npm run build` (outputs to `frontend/dist/`)

---

## Run Backend (`backend/`)

Zero-framework Node.js (`node:http`) + TypeScript REST API (`@saintv/backend`). Uses **Supabase PostgreSQL** when configured, or falls back automatically to an atomic local JSON store (`backend/data/store.json`).

```bash
cd backend
cp .env.example .env   # Optional: add SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY
npm install
npm run dev
```

- **API Base URL**: `http://localhost:4000`

### API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service status, uptime, and active storage mode |
| `GET` | `/api/products` | Full AW26 capsule catalog and live stock counts |
| `GET` | `/api/products/:idOrSku` | Single product lookup by ID or SKU |
| `GET` | `/api/branches` | Flagship pickup branches and Bosta shipping rules |
| `GET` | `/api/orders` | List all drop orders |
| `GET` | `/api/orders/track/:orderNumber` | Public order tracking (`SV-M-XXXXX`) |
| `POST` | `/api/orders` | Validate stock, decrement inventory, and create order |
| `PATCH` | `/api/orders/:id/status` | Update order fulfillment status |
| `POST` | `/api/newsletter` | Early-drop email subscription |

---

## Deployment

- **Frontend (Vercel)**: Preconfigured via `vercel.json` (`npm --prefix frontend install`, `npm --prefix frontend run build`, output `frontend/dist`).
- **Database (Supabase)**: Run `backend/supabase/migrations/20261126000001_saintv_bmwm_schema.sql` in the Supabase SQL Editor.
