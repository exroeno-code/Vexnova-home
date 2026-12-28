# Vexnova Labs

Marketing site for VEXNOVA LABS: company positioning, a five-division solutions portfolio, mission and vision, project enquiries, legal pages, and a Supabase-backed account/profile page.

Live site: https://vexnovalabs.vercel.app

## Stack

- [TanStack Start](https://tanstack.com/start) with React 19 and file-based routing
- TypeScript
- Tailwind CSS 4 with Radix UI primitives
- Framer Motion for animation
- Vite, with Vitest for tests
- Supabase Auth and a private, row-level-secured profile table

## Getting started

Dependencies are managed with [Bun](https://bun.sh) (see `bun.lock`).

```sh
bun install
bun run dev
```

The dev server runs on http://localhost:8080.

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the dev server |
| `bun run build` | Production build |
| `bun run preview` | Preview the production build |
| `bun run test` | Run the test suite once |
| `bun run lint` | Lint the application |
| `bun run audit:performance` | Run the configured Lighthouse performance audit |

## Accounts

The `/account` page supports Google OAuth and passwordless email sign-in links. Signed-in visitors can edit their own display name. The migrations in `drizzle/migrations/` create `public.profiles`, enable owner-only row-level security, and grant authenticated users access only to `user_id` and `display_name` for SELECT/INSERT and `display_name` for UPDATE. The table's application-owned columns and check constraint are represented in `drizzle/schema.ts`.

Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Vercel and local `.env.local`. Never expose a service-role key in a browser variable. Follow [docs/account-setup.md](docs/account-setup.md) for Supabase redirect URLs, Google OAuth and SMTP setup. Without the public variables, the account route shows an explicit unavailable state.

## Enquiries and archived previews

The Hire Us page provides direct WhatsApp and email links. WhatsApp opens a prepared service enquiry; the website does not store or submit enquiries to a Vexnova server.

Two older interactive demonstrations remain in `public/previews/` as archived examples. They are not featured as current products or services. See [PRODUCT_PREVIEWS.md](PRODUCT_PREVIEWS.md).

## Project layout

- `src/components`: homepage sections and reusable UI
- `src/routes`: file-based routes
- `src/lib`: shared helpers, Supabase client and SEO metadata
- `src/assets/media`: photo and video references
- `public/previews`: static product demonstrations
- `drizzle/migrations`: database migrations
- `docs`: contributor and setup notes

More notes for contributors are in [docs/project-conventions.md](docs/project-conventions.md).


## AI agent workflow

Every AI assistant, coding agent, subagent, or automation working in this repository must follow [AGENTS.md](AGENTS.md) before substantive work. This includes reading and applying the relevant skills from the [VEXNOVA LABS Skills Archive](https://github.com/exroeno-code/Vexnovalabs-A-Skills) before changes or task-specific advice.
