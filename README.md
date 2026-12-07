# WebMakers (`webmakers.com`)

Full-stack web platform for **WebMakers Digital Studio** — combining a high-conversion public agency website, an interactive 6-step project discovery planner, and a PostgreSQL-backed admin dashboard.

---

## Key Features

- **Public Marketing & Conversion Funnel (`/`)**: Responsive landing experience showcasing 20+ industry website categories, tiered packages (`KSh 15,000` to `KSh 100,000+`), 22 business growth add-ons, delivery timelines, client testimonials, and a floating WhatsApp quick-chat widget.
- **Services Catalog (`/services`)**: Deep-dive breakdown across 12 service pillars including web creation, custom business software, AI automation, e-commerce (M-Pesa & card payments), SEO, hosting, and cybersecurity.
- **Interactive Project Planner (`/describe-your-idea`)**: Guided 6-step discovery brief (*Business → Website Type → Features → Design → Budget → Vision*) that captures client requirements and submits directly to the admin pipeline.
- **Direct Contact & Inquiry Flow (`/contact`)**: Streamlined inquiry form with budget-to-package mapping and transactional lead + message persistence.
- **Admin Console (`/admin`)**: Role-based back-office dashboard for managing leads, follow-up notes, contact messages (with CSV export), service categories, pricing packages, content sections, media library metadata, and activity logs.

---

## Tech Stack

- **Frontend & SSR**: [TanStack Start](https://tanstack.com/start) (`@tanstack/react-start`, `@tanstack/react-router`, `@tanstack/react-query`), React 19, TypeScript, Vite 7
- **Styling & UI**: Tailwind CSS v4, Radix UI / shadcn primitives, Lucide Icons, Recharts, Sonner
- **Backend API**: Node.js, Express 5, Zod request validation, Helmet, CORS, Express Rate Limit
- **Database & Auth**: PostgreSQL 16 (`pg`), `bcryptjs` password hashing, HTTP-only JWT session cookies (`jsonwebtoken`)
- **Deployment**: Vercel (`vercel.json` via Nitro) / Cloudflare Workers (`wrangler.jsonc`) for the frontend, Docker Compose for local PostgreSQL

---

## Project Structure

```text
webmakers.com/
├── backend/
│   ├── migrations/       # SQL schema & enum migrations (001_init.sql)
│   ├── scripts/          # Docker DB helper, migration runner, and seed script
│   └── src/              # Express API server, auth middleware, DB pool, row mappers
├── public/               # Static assets (robots.txt, sitemap.xml)
├── src/
│   ├── admin/            # Admin API client, fallback fixtures, tables, and charts
│   ├── assets/           # Local showcase images
│   ├── components/
│   │   ├── site/         # Public website sections (Hero, Categories, Packages, Addons, etc.)
│   │   └── ui/           # Reusable UI primitives
│   ├── lib/              # Utilities and custom SSR error page handlers
│   └── routes/           # File-based TanStack Router routes (/, /services, /contact, /describe-your-idea, /admin)
├── docker-compose.yml    # Local PostgreSQL 16 container (host port 5433 -> 5432)
└── vite.config.ts        # Vite + TanStack Start + Nitro configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+ and **npm**
- **Docker** (for automatic local PostgreSQL startup) or an existing PostgreSQL 16 instance

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Backend Environment

Copy `backend/.env.example` to `backend/.env` and update the values:

```bash
cp backend/.env.example backend/.env
```

```env
NODE_ENV=development
PORT=4000
FRONTEND_ORIGIN=http://localhost:8080,http://localhost:8081,http://localhost:8082
DATABASE_URL=postgres://postgres:postgres@localhost:5433/webmakers
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace-with-your-admin-password
```

*(Optional)* Set `VITE_API_URL` in a root `.env` file if your backend runs somewhere other than `http://localhost:4000`.

### 3. Run in Development

```bash
npm run dev
```

This single command starts the local PostgreSQL Docker container (if needed), runs SQL migrations, seeds initial admin & catalog data, and launches both the Vite frontend and Express API concurrently.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Docker Postgres, run migrations + seed, and launch frontend & backend |
| `npm run dev:no-db` | Run migrations + seed against an existing Postgres DB and start frontend & backend |
| `npm run frontend:dev` | Start only the Vite / TanStack Start dev server |
| `npm run backend:dev` | Start only the Express API server in watch mode (`http://localhost:4000`) |
| `npm run db:up` / `npm run db:down` | Start or stop the `webmakers-postgres-dev` Docker container |
| `npm run db:setup` | Run `db:migrate` followed by `db:seed` |
| `npm run build` | Production build via Vite |
| `npm run lint` | Lint TypeScript/React source files with ESLint |
| `npm run format` | Format repository files with Prettier |
