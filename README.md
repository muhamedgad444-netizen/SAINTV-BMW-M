# SAINTV® × BMW M MOTORSPORT — AW26 Collaboration

Contemporary streetwear and motorsport fashion flagship co-created between **SAINTV®** and **BMW M Motorsport**, split cleanly into **`frontend/`** and **`backend/`** workspaces.

---

## Repository Structure

```text
SAINTV-BMW-M/
├── frontend/          # React 18 + TypeScript + Vite 6 + Tailwind CSS storefront & admin desk
│   ├── public/        # Capsule photography, limited drops, showroom & hero videos
│   ├── src/           # Storefront sections, cart/checkout modals, /admin desk & state
│   ├── .env.example   # Optional frontend Supabase variables
│   └── package.json   # @saintv/frontend
├── backend/           # Node.js + TypeScript REST API & inventory/order engine
│   ├── src/           # HTTP server, catalog seed, validators & persistence layer
│   ├── supabase/      # PostgreSQL / Supabase SQL migration schema
│   ├── .env.example   # Backend port, CORS & optional Supabase service credentials
│   └── package.json   # @saintv/backend
├── vercel.json        # Vercel build & SPA routing config pointing to frontend/
└── README.md
```

---

## Frontend (`frontend/`)

React 18 + TypeScript + Vite 6 + Tailwind CSS + Framer Motion storefront (`@saintv/frontend`).

### Features
- **Storefront (`/`)**: Campaign video hero, Web Audio sound engine, **BMW M3 GTR / M4 CSL** collaboration showcase, 10-piece AW26 capsule catalog, split PDP inspector with CM boxy size chart, and 1-click **"Complete The Fit"** bundling.
- **Dual Currency & Egypt Logistics**: Instant `LE EGP ⇄ $ USD` currency toggle, **Bosta 24–48h Express** free-shipping progress bar, **New Cairo** & **Sheikh Zayed** flagship branch pickup, plus **InstaPay**, **COD**, and **ValU / Card** checkout.
- **Fulfillment Desk (`/admin`)**: Live SKU/stock overview, gross revenue counter, and 1-click Bosta dispatch status progression.

### Run Frontend

```bash
cd frontend
cp .env.example .env   # Optional: add VITE_SUPABASE_URL & VITE_SUPABASE_PUBLISHABLE_KEY
npm install
npm run dev
```

- **Storefront**: `http://localhost:5180`
- **Admin Desk**: `http://localhost:5180/admin`
- **Production Build**: `npm run build` (outputs to `frontend/dist/`)

---

## Backend (`backend/`)

Zero-framework Node.js (`node:http`) + TypeScript REST API (`@saintv/backend`). Uses **Supabase PostgreSQL** when configured, or falls back automatically to an atomic local JSON store (`backend/data/store.json`). Can also serve `frontend/dist` in production.

### Run Backend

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
