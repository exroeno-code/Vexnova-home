# Vexnova Labs

Marketing site for VEXNOVA LABS: company information, services and their availability, product demonstrations, a mission and vision page, legal pages, direct WhatsApp enquiries, and a Supabase-backed account/profile page.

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

## Enquiries and previews

The contact form prepares a service-specific message and opens WhatsApp; it does not store or submit enquiries to a Vexnova server. Visitors can also use the direct WhatsApp and email links.

The Blendy and HAVEN routes are interactive demonstrations, not live customer services. Hotel management is shown as a proposed offering and intentionally has no product demo yet. See [PRODUCT_PREVIEWS.md](PRODUCT_PREVIEWS.md).

## Project layout

- `src/components`: homepage sections and reusable UI
- `src/routes`: file-based routes
- `src/lib`: shared helpers, Supabase client and SEO metadata
- `src/assets/media`: photo and video references
- `public/previews`: static product demonstrations
- `drizzle/migrations`: database migrations
- `docs`: contributor and setup notes

More notes for contributors are in [docs/project-conventions.md](docs/project-conventions.md).
