# AddressIntel

AddressIntel is a full-stack real-estate intelligence app. Enter a US address and get a report with valuation, rent estimate, comps, neighborhood context, risk notes, and investment underwriting metrics.

## Monorepo layout

- `backend/`: FastAPI + SQLAlchemy + Alembic
- `frontend/`: Next.js App Router + TypeScript + Tailwind + Recharts
- `docker-compose.yml`: local PostgreSQL + Redis

## Features

- Address lookup, normalization, and geocoding
- Property facts, taxes, and expense assumptions
- Comparable sales table and charting
- Rent estimate and underwriting metrics (Cap Rate, CoC, DSCR)
- Neighborhood, schools, and risk panels
- Demo mode fallback when API keys are absent
- Lookup history persisted in PostgreSQL (anonymous session supported)
- In-memory TTL cache with optional Redis backend
- Basic rate-limiting on API
- Print-friendly report export

## Demo-mode behavior

When provider keys are missing, app runs with deterministic mock data and UI banner:

> Using demo data — add API keys in .env to enable live data.

## Quick start

### 1) Infrastructure

```bash
docker compose up -d
```

### 2) Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

### 3) Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## API endpoints

- `POST /api/lookup` `{ address, session_id }`
- `GET /api/property?place_id=...`
- `GET /api/comps?lat=...&lng=...&beds=...&baths=...&sqft=...`
- `GET /api/rent?address=...`
- `GET /api/neighborhood?lat=...&lng=...`
- `POST /api/underwrite`

## Environment configuration

### Backend (`backend/.env`)

See `backend/.env.example`:
- Provider and API keys (`PROPERTY_PROVIDER`, `REALTYMOLE_API_KEY`, etc.)
- `DATABASE_URL`, `REDIS_URL`, `CACHE_TTL_SECONDS`
- `ALLOW_DEMO_DATA`, `RATE_LIMIT`, `CORS_ORIGINS`

### Frontend (`frontend/.env.local`)

See `frontend/.env.example`:
- `NEXT_PUBLIC_API_BASE_URL`

## Testing

```bash
cd backend
PYTHONPATH=. pytest
```

## Notes on provider strategy

Backend uses a provider interface (`PropertyProvider`) so data sources can be swapped without changing route handlers. `MockProvider` is always available as safe fallback. `RealtyMoleProvider` currently implements live geocoding via Nominatim and gracefully falls back to mock values for protected/paid datasets.
