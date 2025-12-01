# Project: Funding Faith (Monorepo)

## Context
This is a high-security, local-first donation platform for connecting Food Banks (Orgs) with Volunteers (Drivers).

## Workspace Structure
- **Package Manager:** pnpm (via Turborepo)
- **Apps:**
  - `apps/donor-portal`: Next.js 15+ Web App (Public facing).
  - `apps/volunteer-pwa`: Next.js 15+ Mobile PWA (Offline first).
- **Packages:**
  - `packages/db`: Drizzle ORM + PostgreSQL schemas.
  - `packages/business-logic`: Shared Zod schemas for API & Form validation.
  - `packages/ui`: Shared React components.

## Development Rules
1. **No `any` types:** Strict TypeScript is enforced.
2. **Shared Logic:** If a validation rule is used in both API and Frontend, it MUST live in `packages/business-logic`.
3. **Database:** All DB access uses Drizzle ORM imports from `@funding-faith/db`.
4. **Commands:**
   - Run dev: `pnpm dev`
   - Add dependency to specific app: `pnpm add [package] --filter=[app-name]`
