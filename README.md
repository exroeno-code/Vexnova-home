# Vexnova Labs

Marketing site for Vexnova Labs: product showcases, services, a mission and vision page, legal pages and a contact section with a direct WhatsApp enquiry link.

Live site: https://vexnovalabs.vercel.app

## Stack

- [TanStack Start](https://tanstack.com/start) with React 19 and file-based routing
- TypeScript
- Tailwind CSS 4 with Radix UI primitives (shadcn/ui conventions, see `components.json`)
- Framer Motion for animation
- Vite, with Vitest for tests
- Supabase and Drizzle configuration for backend integrations

## Getting started

Dependencies are managed with [Bun](https://bun.sh) (see `bun.lock`).

```sh
bun install
bun run dev
```

The dev server runs on http://localhost:8080.

## Scripts

| Command              | What it does                 |
| -------------------- | ---------------------------- |
| `bun run dev`        | Start the dev server         |
| `bun run build`      | Production build             |
| `bun run preview`    | Preview the production build |
| `bun run test`       | Run the test suite once      |
| `bun run test:watch` | Run tests in watch mode      |
| `bun run lint`       | Lint with ESLint             |
| `bun run format`     | Format with Prettier         |

## Project layout

- `src/components`: page sections; `Home.tsx` composes the single-page home
- `src/routes`: file-based routes that wrap the page components
- `src/lib`: shared helpers, including media lookup and SEO
- `src/assets/media`: photo and video references (served from a CDN)
- `public/previews`: static demo sites embedded on the product cards, see [PRODUCT_PREVIEWS.md](PRODUCT_PREVIEWS.md)
- `supabase`, `drizzle`: backend configuration and migrations

More notes for contributors are in [docs/project-conventions.md](docs/project-conventions.md).
