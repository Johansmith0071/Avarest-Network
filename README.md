# Avarest Legal AI

Avarest Legal AI is a Bangla-first SaaS MVP for Bangladesh Muhorri workflows: secure accounts, AI-assisted dolil drafting, document storage, stamp-paper PDF export, and Dag/Khotian land-record search with a mock database that is ready for future API integrations.

## Project folder structure

```txt
Avarest-Network/
├── backend/              # Node.js + Express API (auth, documents, land search, activity)
├── frontend/             # Next.js + Tailwind dashboard UI
├── prisma/               # PostgreSQL schema and seed data
├── .env.example          # Required environment variables
└── package.json          # npm workspaces and root scripts
```

## Backend API

- `POST /api/auth/register` — create a user and free subscription.
- `POST /api/auth/login` — email/password login with JWT.
- `GET /api/auth/me` — current profile.
- `POST /api/documents` — generate a Bangla legal dolil from structured fields.
- `GET /api/documents` — list saved documents for the authenticated user.
- `GET /api/documents/:id/pdf` — export print-ready stamp-paper PDF.
- `GET /api/land/search?dagNumber=&khotianNumber=` — mock/API-ready land search.
- `GET /api/activity` — recent user activity history.

The AI service never invents missing facts; empty fields are marked as `[তথ্য প্রয়োজন]`. If `OPENAI_API_KEY` is absent, the system uses a deterministic compliant Bangla draft generator for local development.

## Frontend UI

- Landing page with Bangla-first positioning.
- Register/login screens.
- Dashboard with saved documents, PDF actions, plan summary, and activity history.
- 3–4 step document creation screen with live draft preview.
- Dag/Khotian search screen.

## Database schema

The PostgreSQL schema includes:

- `users`
- `documents`
- `land_records`
- `subscriptions`
- `payments`
- `activity_logs`

Prisma model names are singular (`User`, `Document`, etc.) while mapping product requirements to normalized relational tables.

## Setup instructions

1. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start PostgreSQL and set `DATABASE_URL` in `.env`.

4. Generate Prisma client and run migrations:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate -- --name init
   npx tsx prisma/seed.ts
   ```

5. Run the full stack:

   ```bash
   npm run dev
   ```

6. Open the app:

   - Frontend: `http://localhost:3000`
   - Backend health: `http://localhost:4000/health`

## Production notes

- Replace `JWT_SECRET` with a long random secret.
- Use managed PostgreSQL with daily backups.
- Store generated PDFs in S3-compatible object storage when long-term retention is needed.
- Add bKash/Nagad payment webhooks under the existing `payments` schema.
- Keep legal review in the workflow; generated content is a draft until verified by a qualified human.
