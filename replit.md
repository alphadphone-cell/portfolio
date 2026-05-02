# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Portfolio (`artifacts/portfolio`)

- **Brand**: AlphaD | **Full name**: Anh Duy
- **Fonts**: Space Grotesk (display) · DM Sans (body) · Fira Code (mono)
- **Theme**: Void Purple — `#050505` bg, `#8b5cf6` primary
- **Social config**: `artifacts/portfolio/src/config/socials.ts` — fill in `href` to activate each platform

## GitHub Integration

The user dismissed the Replit GitHub connector OAuth flow. To connect GitHub for commits/pushes in a future session, either:
1. Re-run `proposeIntegration("connector:ccfg_github_01K4B9XD3VRVD2F99YM91YTCAF")` and complete the OAuth flow, or
2. Ask the user for a GitHub Personal Access Token and store it as a secret (`GITHUB_TOKEN`), then use it with `git remote set-url origin https://$GITHUB_TOKEN@github.com/<repo>.git`
