# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

Pixel2Tech agency website (pixel2tech.com). TanStack Start (file-based routes), React 19,
Tailwind CSS v4, Vite 8, Nitro 3. Hosted on a Google Cloud VM; data lives in PostgreSQL on that VM
(Prisma ORM). Source of truth is GitHub: `AsadDev42/PIXEL2TECH`, branch `main`.

## Commands

- Install: `bun install` (lockfile is `bun.lock`; do not commit a regenerated `package-lock.json`)
- Dev server: `npm run dev` (http://localhost:5173)
- Production build: `npm run build` (standalone Node server in `.output/`, run with
  `node .output/server/index.mjs`)
- Type check: `npm run typecheck`
- Lint: `npm run lint`
- Booking tests: `npm test` (mocked external requests)
- Combined validation: `npm run check`
- Format: `npm run format` (Prettier: 100 columns, double quotes, trailing commas)

## Deployment

Production is a Google Cloud VM (GCE), not Prisma Compute. Every push to `main` goes live: the VM
checks `main` every 5 minutes, builds it (`npm run build` with `NITRO_PRESET=node-server`), applies
migrations from `deploy/prisma/migrations`, health-checks the new build and only then switches to
it. If the build or health check fails, the VM keeps serving the previous version and rolls back by
itself. There is no staging: `main` is production, so keep `main` building. Do not force-push or
rewrite published history.

- The database is PostgreSQL on the VM. `deploy/prisma/` (contract, migrations, `service.ts`) is
  still the app's data layer; do not delete or restructure it.
- Secrets and env vars (Resend, Google Calendar, database URL) live in `/etc/pixel2tech/web.env` on
  the VM. Never commit them. If a change needs a new variable, ask the maintainer to add it before
  pushing the change that depends on it.
- The `prisma-deploy` GitHub workflow is disabled on purpose. Do not re-enable it, run
  `prisma deploy`, or create anything in Prisma Cloud.
- Videos stay on the existing GitHub release / jsDelivr pattern (`src/lib/portfolio-video-host.json`).
  The build strips them from the server output, so 500s on `/media/*.mp4` are expected.

Details are in `DEPLOY.md`.

## Documentation

- `docs/README.md` indexes current operational guides and historical notes.
- `docs/architecture.md` maps features to source files and explains server boundaries.
- `scripts/README.md` lists commands, prerequisites and scripts with external side effects.
- Generated previews and reports are ignored; CI regenerates previews before deployment.

## Layout

- `src/routes/` - file-based routes. `src/routeTree.gen.ts` is generated; never edit it by hand.
- `src/routes/__root.tsx` - document shell, global head tags, 404 and error pages.
- `src/server.ts` - server entry (wired via `tanstackStart({ server: { entry: "server" } })` in
  `vite.config.ts`); wraps SSR with an HTML error page.
- `src/components/` - UI; `src/components/ui/` holds shadcn/ui components (see `components.json`).
- `src/lib/` - site config, content, analytics, server functions.
- `deploy/prisma/` - Prisma Compute deployment config (separate package with its own
  `node_modules`).

## Conventions

- Use the `@/` alias for imports from `src`.
- Server-only code goes in `*.server.ts` files or under a `server/` folder. The build fails if
  such code is imported from the client. Do not use the Next.js `server-only` package.
- Secrets are read from `process.env` on the server only. Only `VITE_*` variables reach the
  browser, so never put secrets in them, and never hard-code secrets or API keys.
- Spacing utilities must follow the approved 8px scale; the custom ESLint rule in
  `eslint-rules/no-unapproved-spacing.js` enforces this.
- Keep the existing visual design. Do not invent facts (clients, numbers, awards) in site copy.
- Do not add a second copy of a Vite plugin that `vite.config.ts` already registers.
