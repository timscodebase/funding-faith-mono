# Package: @funding-faith/db

## Tech Stack
- **ORM:** Drizzle ORM
- **Database:** PostgreSQL (Supabase)
- **Migrations:** Drizzle Kit

## Key Files
- `src/schema.ts`: Contains all table definitions (`users`, `organizations`, `expenses`).
- `drizzle.config.ts`: Configuration for migration generation.

## AI Instructions
When generating schema code:
1. Use `pgTable` for defining tables.
2. Use `uuid('id').defaultRandom().primaryKey()` for all primary keys.
3. Ensure you export specific relations using `relations()` from `drizzle-orm`.
4. **Never** hardcode connection strings; assume `process.env.DATABASE_URL` is available.
