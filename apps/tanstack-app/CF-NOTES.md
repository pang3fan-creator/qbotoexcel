# TanStack Start — Cloudflare Workers Notes

Known pitfalls and constraints when running TanStack Start on Cloudflare Workers.

## Verification commands

| Command | What it checks |
|---------|---------------|
| `pnpm dev:cf` | Local dev with `@cloudflare/vite-plugin` (workerd SSR) |
| `pnpm preview:cf` | Full build + `wrangler dev` (closest to production) |
| `pnpm build` | Production build (CF_DEPLOY=1 enabled by default) |

`pnpm dev` automatically applies any pending migrations to the local D1 database
configured by `wrangler.jsonc` before starting Vite. This only changes Wrangler's
local persistence state; it never runs against the remote D1 database. To run the
step manually, use `pnpm run db:migrate:local` from `apps/tanstack-app`.

## Zone settings (Cloudflare dashboard — not in `wrangler.jsonc`)

These are **per-zone** settings. They are not versioned with the Worker, so a new domain
or a rebuilt zone silently loses them. Cloudflare serves both HTTP and HTTPS by default
and returns the full page over plain HTTP — the Worker is never asked to redirect.

| Setting | Location | Required value |
|---------|----------|----------------|
| Always Use HTTPS | SSL/TLS → Edge Certificates | **On** |
| HSTS | SSL/TLS → Edge Certificates | On, `max-age=15552000` (6 months) |
| Include subDomains | SSL/TLS → Edge Certificates → HSTS | Only if **every** subdomain serves HTTPS |
| Preload | SSL/TLS → Edge Certificates → HSTS | **Off** unless committed long-term |
| No-Sniff header | SSL/TLS → Edge Certificates → HSTS | Optional (`X-Content-Type-Options: nosniff`) |

**HSTS is cached by the browser, not by the server.** Once a browser sees the header it
forces HTTPS for the whole `max-age`, even if the setting is later turned off. Start at
6 months; raising it to 12 months later is safe, lowering it early is not. Enabling
Preload requires `max-age >= 12 months` + `includeSubDomains` and removal takes months.

Verify after any domain/zone change:

```bash
curl -sI http://qbotoexcel.com/ | grep -iE '^HTTP|^location'
# HTTP/1.1 301 Moved Permanently
# Location: https://qbotoexcel.com/

curl -sI https://qbotoexcel.com/ | grep -i 'strict-transport-security'
# strict-transport-security: max-age=15552000; includeSubDomains
```

Also check one deep link (`http://qbotoexcel.com/pricing`) — the redirect must preserve
the path. `wrangler dev` serves plain HTTP on `localhost`, so never implement this
redirect in application code; it would break local development.

## Known pitfalls

### 1. Duplicate React instances → "Invalid hook call"

**Symptom:** `TypeError: Cannot read properties of null (reading 'useContext')` during SSR.

**Root cause:** Vite's SSR dependency scanner fails, so dependencies are discovered on-demand
and React ends up in multiple chunks. Each chunk has its own `ReactSharedInternals`, so hooks
registered by `react-dom/server` are invisible to components loaded from other chunks.

**Common triggers:**
- Importing a module that doesn't exist (e.g., `vinxi/http` — removed in TanStack Start 1.x).
  This crashes the entire dep scan: `Failed to run dependency scan. Skipping dependency pre-bundling.`
- `vite-tsconfig-paths` v6 has a bug where it doesn't follow path aliases during the dep scan
  ([workers-sdk#11825](https://github.com/cloudflare/workers-sdk/issues/11825)).
  **Fix:** Pin `vite-tsconfig-paths` to v5.1.4.

### 2. `require is not defined`

**Symptom:** Runtime error in Workers/workerd because `require()` is CJS-only.

**Rule:** Never use `require()` in any code reachable from the TanStack app.
Use `await import()` for dynamic imports or static `import` for everything else.

### 3. Accessing Cloudflare bindings (D1, KV, R2, etc.)

**Correct way (TanStack Start ≥ 1.x without Vinxi):**
```ts
import { env } from 'cloudflare:workers'
const db = env.DB  // D1 binding
```

**Wrong way (legacy — will crash dependency scan):**
```ts
import { getEvent } from 'vinxi/http'  // ❌ vinxi is removed
```

`cloudflare:workers` is a virtual module handled by `@cloudflare/vite-plugin` in dev
and by the workerd runtime in production. It does not need installation.

### 4. Native Node.js modules

Packages like `better-sqlite3` and `pg` contain native C++ addons that cannot run in Workers.
They must be tree-shaken out of the CF build. The current architecture uses `getDialect()`
guards so that only the D1 code path is included when `DB_DIALECT=d1`.

Do **not** add these to `ssr.external` — it conflicts with `@cloudflare/vite-plugin`'s
bundling strategy and causes build failures.

### 5. Plugin order in vite.config.ts

`cloudflare()` must be the **first** plugin in the `plugins` array.

### 6. Runtime vs database dialect

**Do not use `DB_DIALECT` as a proxy for Workers runtime.**

| Concern | Use |
|---------|-----|
| R2 binding uploads, `cloudflare:workers` imports | `isWorkersRuntime` from `@libs/database` |
| D1 batch writes instead of Drizzle transactions | `isD1Dialect()` from `@libs/database` |

Supported storage providers by runtime:

| Runtime | Upload providers |
|---------|------------------|
| Cloudflare Workers (`isWorkersRuntime`) | Native R2 binding only (`provider=r2`) |
| Node / local dev | `oss`, `s3`, `r2` (S3 API), `cos` via `createStorageProvider()` |

Workers uploads require:

1. `r2_buckets` binding (`R2_BUCKET`) in `wrangler.jsonc`
2. A real HTTPS custom domain in `R2_PUBLIC_URL` (`.dev.vars` locally, Wrangler vars/secrets in deploy). Placeholder `example.com` URLs are rejected before upload.

### 7. D1 transactions and credit ledger writes

Drizzle's `db.transaction()` emits `BEGIN` / `SAVEPOINT` statements that the D1 Workers binding rejects. For atomic balance + ledger writes, use `runD1Batch()` from `@libs/database` when `isD1Dialect()` is true.

`consumeCredits()` uses a conditional `INSERT ... WHERE changes() > 0` so ledger rows are only written when the balance update succeeds.

### 8. `pnpm dev` crashes ~1 minute after start: `connect ETIMEDOUT <random IP>:443` (DNS-poisoned networks, e.g. mainland China)

**Symptom:** The dev server starts fine, then exits ~60–90s later with
`Error: connect ETIMEDOUT <ip>:443` from an unhandled WebSocket error. The IP varies
between runs and typically belongs to Facebook/Twitter/Dropbox ranges — the signature
of DNS poisoning, not a real outage.

**Root cause:** Declaring the `"ai"` binding in `wrangler.jsonc` makes wrangler create a
**remote binding (edge-preview)** session at startup — Workers AI cannot be simulated
locally, so wrangler proxies AI calls to Cloudflare's real infrastructure. The transport
is a **WebSocket to `*.<your-account-subdomain>.workers.dev`**. On networks where
`*.workers.dev` is DNS-poisoned (all direct connections from mainland China), the
hostname resolves to a fake IP, the connection times out, and wrangler's unhandled
`error` event kills the whole process.

- Not related to `observability.enabled` — verified crashing with it both on and off.
- Crashes at startup even if no AI request is ever made.
- `api.cloudflare.com` and `gateway.ai.cloudflare.com` are **not** poisoned; only
  `*.workers.dev` is. The poisoning is DNS-only (no SNI/IP block), so connecting to the
  real IP works.

**Confirm you are hitting this:**

```bash
dig +short tail.developers.workers.dev
# Poisoned if you see 31.13.x.x / 98.159.x.x / 104.244.x.x / 157.240.x.x etc.
# Real answers are Cloudflare ranges (104.21.x.x, 172.67.x.x).
```

`WRANGLER_LOG=debug pnpm dev` shows `Starting remote preview...` right before the
WebSocket error.

**Workarounds (in order of preference):**

1. **Proxy with TUN / enhanced mode** (least friction). Gotcha: if the OS DNS server is
   the router (e.g. `192.168.x.x`), DNS queries travel as LAN traffic and bypass the
   TUN interface, so they still get poisoned. Point the OS DNS at a public resolver
   (e.g. `223.5.5.5`, `1.1.1.1`) so queries enter the tunnel and get hijacked by the
   proxy's fake-IP DNS.
2. **`/etc/hosts` fallback**: resolve the real IP via DoH (e.g.
   `curl 'https://1.1.1.1/dns-query?name=tail.developers.workers.dev&type=A' -H 'accept: application/dns-json'`)
   and pin it in `/etc/hosts`. Poisoning targets the name, not the IP. Caveat: CDN IPs
   change and the subdomain is account-specific — temporary measure only.
3. **Frontend-only work that never touches AI**: comment out the `"ai"` binding in
   `wrangler.jsonc`. With no AI binding there is no edge-preview, nothing leaves the
   machine, and the dev server is fully offline-capable (AI pages will error, everything
   else works).

**Notes:**

- The crash comes from an unhandled WebSocket error inside wrangler itself; application
  code cannot catch it — it can only be avoided at the network layer.
- Browsers are unaffected because they honor the macOS system proxy; CLI processes
  (wrangler, Node, curl) do not, which is why `workers.dev` sites can load in a browser
  while `wrangler dev` crashes on the same machine.
- Production (deployed on Cloudflare) is unaffected — this is a local-dev-only issue.

### 9. `wrangler deploy` times out calling `api.cloudflare.com` while curl works

**Symptom:** `pnpm deploy:cf` fails after ~10s with
`The request to Cloudflare's API timed out.` or `fetch failed`. Retrying does not help.
`curl` to the same URL succeeds instantly, so the network looks fine.

**Root cause:** Node's TLS 1.3 ClientHello is larger than curl's (Node 24 / OpenSSL 3.5
offer a post-quantum key share). On paths with a reduced MTU and broken PMTUD (e.g. a
VPN/TUN interface with `mtu 1380`), the TCP connection succeeds but the TLS handshake
packets are silently dropped and wrangler's 10s API timeout fires.

**Confirm you are hitting this:**

```bash
# curl succeeds...
curl -s -o /dev/null -w '%{http_code}\n' --max-time 15 https://api.cloudflare.com/client/v4/
# ...but Node stalls at the TLS handshake (UND_ERR_CONNECT_TIMEOUT after ~10s)
node -e "fetch('https://api.cloudflare.com/client/v4/').catch(e=>console.log(e.cause?.code))"
# ...and forcing TLS 1.2 makes Node succeed
NODE_OPTIONS='--tls-max-v1.2' node -e "fetch('https://api.cloudflare.com/client/v4/').then(r=>console.log(r.status))"
```

`ifconfig | grep -B1 'mtu 1380'` shows the VPN/TUN interface when one is up.

**Workaround:**

```bash
NODE_OPTIONS='--tls-max-v1.2' pnpm deploy:cf
```

Disabling the VPN or switching networks also fixes it. Local-only: Cloudflare Workers
Builds (CI) is not affected.
