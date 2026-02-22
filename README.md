# Local — Local Services Marketplace

Production-oriented full-stack marketplace app with React + Vite + Tailwind frontend and Node + Express + Socket.io backend. Uses JSON flat-file persistence for local development.

## Stack
- React (Vite), Tailwind CSS, Framer Motion, Recharts
- Node.js, Express, Socket.io, JWT auth with refresh tokens
- Local JSON database mock (`server/src/data/db.json`)

## Features Included
- Dark mode by default + light mode toggle
- Multi-page marketplace UX:
  - Landing page
  - Babysitting / Tutoring / Personal Training service templates
  - Local marketplace with product modal
  - Provider dashboard with earnings chart
  - User dashboard
  - Messaging UI
  - Unified search page
  - Auth page scaffold
  - Admin page + 404 page
- Backend APIs:
  - Auth (`/api/auth/signup`, `/api/auth/login`, `/api/auth/refresh`)
  - Listings CRUD-lite (`/api/listings`)
  - Bookings with mock email notifications (`/api/bookings`)
  - Messages (`/api/messages`)
  - Dashboard summaries (`/api/dashboard/provider`, `/api/dashboard/user`)
- Socket.io events for chat and booking requests
- SEO basics (meta + OG tags), responsive glassmorphism UI, toasts, custom scrollbar

## Run
```bash
npm install
npm run dev
```
Client: `http://localhost:5173`
API: `http://localhost:4000`

## Test / Build
```bash
npm run test
npm run lint
npm run build
```
