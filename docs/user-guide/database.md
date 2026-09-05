# Database Configuration

TinyShip supports two database options, both compatible with Cloudflare Workers:

| Option | `DB_DIALECT` | Use Case |
|--------|-------------|----------|
| **PostgreSQL** | `pg` | Production-ready, via Cloudflare Hyperdrive |
| **Cloudflare D1** | `d1` | Native edge SQLite, zero-config |

## PostgreSQL + Hyperdrive

The recommended option for production. Hyperdrive provides connection pooling and caching for PostgreSQL connections from Workers.

### Local Development

```env
DB_DIALECT="pg"
DATABASE_URL="postgresql://user:pass@localhost:5432/tinyship"
```

In `wrangler.jsonc`, the Hyperdrive binding has a `localConnectionString` for local dev:

```jsonc
"hyperdrive": [{
  "binding": "HYPERDRIVE",
  "id": "<your-hyperdrive-id>",
  "localConnectionString": "postgresql://user:pass@localhost:5432/tinyship"
}]
```

### Production Setup

```bash
# Create a Hyperdrive config pointing to your production PG
npx wrangler hyperdrive create tinyship-db \
  --connection-string="postgresql://user:pass@your-pg-host:5432/tinyship"

# Note the returned ID and update wrangler.jsonc
```

### Commands

```bash
pnpm db:check       # Test connection
pnpm db:push        # Push schema (dev)
pnpm db:generate    # Generate migration files
pnpm db:migrate     # Apply migrations (production)
pnpm db:seed        # Seed test data
pnpm db:studio      # Open Drizzle Studio
```

## Cloudflare D1

Native SQLite database running at the edge. Great for simpler apps or when you want zero external dependencies.

### Setup

```bash
# Create D1 database
npx wrangler d1 create tinyship-db

# Note the database_id and update wrangler.jsonc
```

In `wrangler.jsonc`:

```jsonc
"vars": {
  "DB_DIALECT": "d1"
},
"d1_databases": [{
  "binding": "DB",
  "database_name": "tinyship-db",
  "database_id": "<your-d1-database-id>",
  "migrations_dir": "../../libs/database/drizzle-sqlite"
}]
```

### Migrations

```bash
# Generate migration from schema changes
pnpm db:generate:d1

# Apply locally
npx wrangler d1 migrations apply tinyship-db --local

# Apply to production
npx wrangler d1 migrations apply tinyship-db --remote
```

## Schema Structure

The project maintains two schema sets:

- `libs/database/schema/pg/` — PostgreSQL tables
- `libs/database/schema/sqlite/` — SQLite/D1 tables

Both share the same logical structure. Proxy files in `libs/database/schema/` auto-select the correct set based on `DB_DIALECT`.

### Type Differences

| PostgreSQL | D1 (SQLite) |
|-----------|-------------|
| `pgTable(...)` | `sqliteTable(...)` |
| `timestamp('col')` | `integer('col', { mode: 'timestamp' })` |
| `boolean('col')` | `integer('col', { mode: 'boolean' })` |
| `jsonb('col')` | `text('col', { mode: 'json' })` |

## Switching Dialects

1. Change `DB_DIALECT` in `wrangler.jsonc` vars (or `.env` for scripts)
2. Ensure the target database has the schema applied
3. Restart the dev server

> Note: PG and D1 are separate databases. Data does not sync between them.
