# Deployment Overview

This project deploys exclusively to **Cloudflare Workers**.

## Architecture

```
┌─────────────────────────────────────┐
│        Cloudflare Workers           │
│  ┌───────────────────────────────┐  │
│  │   TanStack Start Application  │  │
│  └───────────────────────────────┘  │
│         │          │          │     │
│    ┌────┴───┐ ┌────┴───┐ ┌───┴──┐  │
│    │   D1   │ │   R2   │ │Hyper-│  │
│    │(SQLite)│ │(Storage)│ │drive │  │
│    └────────┘ └────────┘ └──────┘  │
└─────────────────────────────────────┘
```

## Quick Deploy

```bash
pnpm deploy:cf
```

## Full Guide

See [cloudflare-workers.md](./cloudflare-workers.md) for:
- Wrangler configuration
- D1 database setup
- Hyperdrive (PostgreSQL) setup
- R2 storage configuration
- Secret management
- CI/CD examples
