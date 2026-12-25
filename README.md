# My Digital Universe — Abhishek Mutthalkar

A full-stack personal portfolio and CMS for **Abhishek Mutthalkar** (Full Stack Developer & Data Analyst), built with React, TypeScript, Tailwind CSS, Framer Motion, Three.js, Recharts, Node.js, Express, Prisma ORM, and Neon Serverless PostgreSQL.

## Architecture

- **`frontend/`** — React + Vite + TypeScript + Tailwind CSS + Framer Motion + Three.js + Recharts (Deploy on **Vercel**)
- **`backend/`** — Node.js + Express + TypeScript + Prisma ORM + Zod + bcryptjs + JWT (Deploy on **Render**)
- **Database** — **Neon Serverless PostgreSQL**

## Key Principles

- **Zero fabricated content**: Only verified information provided by Abhishek Mutthalkar is seeded. No fake proficiency percentages, mock emails, fake work experience, or invented project URLs.
- **No mock data fallback**: All portfolio sections load directly from the Express REST API backed by PostgreSQL.
- **Protected Admin Dashboard (`/admin`)**: Full CRUD for Profile, Resume PDF, Projects, Skills, Experience/Simulations, Education, Certifications, and Contact Messages.
- **Live GitHub REST API**: Set your GitHub username in the Admin Dashboard (or `GITHUB_USERNAME` env var) to power live repository language analytics in World 02.

## Local Development Setup

### 1. Configure Environment Variables

Copy both example files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

In `backend/.env`, set:

- `DATABASE_URL` and `DIRECT_URL` (your Neon PostgreSQL connection strings)
- `JWT_SECRET` (strong random string, at least 32 characters)
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` (used by `prisma/seed.ts` to create your admin login)
- `CORS_ORIGIN=http://localhost:5173`

### 2. Install Dependencies

```bash
npm --prefix backend installbol
------
```

### 3. Push Database Schema & Seed Verified Data

```bash
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
```

### 4. Start Backend & Frontend

In separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

- Portfolio frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- Admin console: `http://localhost:5173/admin`

## Deployment

### Database — Neon

1. Create a free Neon PostgreSQL project.
2. Copy the pooled connection string to `DATABASE_URL` and the direct connection string to `DIRECT_URL`.

### Backend — Render

1. Connect this repository on Render (uses `render.yaml` with `rootDir: backend`).
2. Add environment variables: `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `CORS_ORIGIN` (your Vercel URL), and optional `GITHUB_USERNAME`.
3. Run `npm run prisma:push && npm run prisma:seed` once against your Neon database to initialize tables and your admin account.

### Frontend — Vercel

1. Import this repository on Vercel with **Root Directory** set to `frontend`.
2. Add environment variable: `VITE_API_BASE_URL` pointing to your Render backend URL (e.g. `https://my-digital-universe-api.onrender.com`).
3. Deploy (`vercel.json` handles SPA routing for `/admin` and `/admin/dashboard`).

> **Note on file uploads in production:** Render's local disk is ephemeral. For permanent avatar/resume/screenshot hosting on free tiers, paste a hosted URL (e.g., Google Drive direct link, Cloudinary, or Vercel Blob) into the Admin Dashboard fields.
