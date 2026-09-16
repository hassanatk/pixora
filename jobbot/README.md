# JobBot

Team job discovery and application-tracking platform.

## Phase 1 — Complete

Public landing page, auth UI shells, routing, and responsive layout.

## Getting Started

```bash
cd jobbot
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router
- Lucide React icons

## Project Structure

```
src/
├── components/
│   ├── common/       # Reusable UI (Button, Input, …)
│   └── layout/       # Navbar, Footer, PageContainer
├── pages/            # Route-level pages
├── services/         # API & data layer (Phase 5+)
├── context/          # React context (Phase 2+)
├── hooks/            # Custom hooks (Phase 2+)
└── utils/            # Helper functions
```

## Next Steps

- **Phase 2:** Supabase auth, protected routes
- **Phase 3:** Dashboard layout & sidebar
- **Phase 4:** Jobs page with mock data
