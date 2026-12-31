
<p align="center">
  <img src="assets/banner.png" alt="Vexnova Home — Practical AI, automation & dependable technology" width="100%" />
</p>

<h1 align="center">Vexnova Home</h1>

<p align="center">
  <strong>Engineering intelligence for a world beyond limits.</strong><br />
  The official web platform for Vexnova Labs — positioning, five-division solutions portfolio, enquiries, and authenticated client accounts.
</p>

<p align="center">
  <a href="https://vexnovalabs.vercel.app">Live Site</a> ·
  <a href="docs/project-conventions.md">Conventions</a> ·
  <a href="docs/account-setup.md">Account Setup</a> ·
  <a href="PRODUCT_PREVIEWS.md">Archived Previews</a>
</p>

---

## Overview

`Vexnova-home` powers [vexnovalabs.vercel.app](https://vexnovalabs.vercel.app):

- Company positioning, mission, and vision for Kenya and beyond.
- Five-division solutions portfolio spanning software engineering, AI automation, cybersecurity, R&D, and advisory.
- Direct project enquiry flows (WhatsApp pre-filled enquiry & email — no enquiries stored on a Vexnova server).
- Legal pages and a Supabase-backed `/account` profile page with owner-only row-level security.

## Tech Stack

- **Framework:** TanStack Start with React 19 & file-based routing
- **Language:** TypeScript
- **Styling & UI:** Tailwind CSS 4, Radix UI primitives, Framer Motion
- **Build & Test:** Vite, Vitest, Bun (`bun.lock`)
- **Database & Auth:** Supabase Auth + Drizzle ORM (`drizzle/migrations/`, `public.profiles` with RLS)

## Getting Started

Dependencies are managed with **Bun**.

```bash
bun install
bun run dev
```

The dev server starts at `http://localhost:8080`.

### Available Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start the local development server |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the production build locally |
| `bun run test` | Run the Vitest suite once |
| `bun run lint` | Lint the codebase |
| `bun run audit:performance` | Run the configured Lighthouse performance audit |

## Accounts & Environment Setup

The `/account` route supports **Google OAuth** and **passwordless email sign-in links**. Signed-in users can update their own display name only.

Migrations in `drizzle/migrations/` create `public.profiles`, enable owner-only row-level security, and scope authenticated access to `user_id` and `display_name` (SELECT/INSERT) and `display_name` (UPDATE).

Configure these public variables locally in `.env.local` and in Vercel:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

> Never expose a service-role key in browser environment variables. See [`docs/account-setup.md`](./docs/account-setup.md) for redirect URLs, Google OAuth, and SMTP setup. Without these variables, `/account` displays an explicit unavailable state.

## Enquiries & Archived Previews

- **Hire Us:** Opens a prepared WhatsApp enquiry or direct email link; submissions are not stored server-side by the site.
- **Archived Previews:** Two older interactive demonstrations remain under `public/previews/` for reference only and are not presented as active products. See [`PRODUCT_PREVIEWS.md`](./PRODUCT_PREVIEWS.md).

## Project Structure

```text
src/components/      Homepage sections and reusable UI components
src/routes/          TanStack Start file-based routes
src/lib/             Shared helpers, Supabase client, and SEO metadata
src/assets/media/    Image and video assets
public/previews/     Archived static product demonstrations
drizzle/             Database schema and migrations
docs/                Contributor conventions and setup documentation
```

Further contributor guidance lives in [`docs/project-conventions.md`](./docs/project-conventions.md).

---

## AI Agent Workflow

Every AI assistant, coding agent, subagent, or automation working in this repository must follow [`AGENTS.md`](./AGENTS.md) before substantive work and apply the relevant skills from the [Vexnova Labs Skills Archive](https://github.com/exroeno-code/Vexnovalabs-A-Skills).

---

<p align="center">
  <strong>Vexnova Labs</strong> · <a href="https://vexnovalabs.vercel.app">vexnovalabs.vercel.app</a><br />
  <em>Engineering intelligence for a world beyond limits.</em>
</p>
