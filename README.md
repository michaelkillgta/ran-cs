# R&A Associates

Public website for R&A Associates, a Hyderabad firm (est. 1996) that provides corporate secretarial and legal services. The app is Next.js 16 (App Router) with React 19, TypeScript, and Tailwind CSS 4. Pages are in `src/app`.

| Path | Page |
| --- | --- |
| `/` | Home |
| `/what-we-do` | Practice areas |
| `/who-we-are` | Firm, team, and values |
| `/knowledge` | Briefs and newsletters |
| `/contact` | Consultation form |

`src/routes` is a leftover TanStack Start tree from the original template. `next build` does not serve it.

## Requirements

- Node.js 20.9 or newer (this repo is developed on Node 22)
- Bun 1.4, which installs from `bun.lock`

No environment variables are required to install, develop, or build.

## Install

```bash
bun install
```

## Run

```bash
bun run dev
```

The dev server is at http://localhost:3000.

## Lint and build

```bash
bun run lint
bun run build
bun run start
```

`lint` runs ESLint (warnings do not fail the command). `build` creates a production Next.js build. `start` serves that build.

| Script | What it runs |
| --- | --- |
| `dev` | `next dev` |
| `build` | `next build` |
| `start` | `next start` |
| `lint` | `eslint .` |
| `format` | `prettier --write .` |
