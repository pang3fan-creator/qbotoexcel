export type Dialect = 'pg' | 'd1'

export function getDialect(): Dialect {
  const d = process.env.DB_DIALECT || 'pg'
  if (d !== 'pg' && d !== 'd1') {
    throw new Error(`Unknown DB_DIALECT: ${d}. Must be 'pg' or 'd1'.`)
  }
  return d as Dialect
}

/** Returns true when the active dialect uses SQLite-compatible schemas (D1 is SQLite-based) */
export function isSqliteDialect(): boolean {
  return getDialect() === 'd1'
}

/** True when the active database driver is Cloudflare D1. */
export function isD1Dialect(): boolean {
  return getDialect() === 'd1'
}

/**
 * Convert a Date to a value suitable for raw `sql` template bindings.
 * D1 (SQLite) integer({ mode: 'timestamp' }) stores Unix seconds.
 * PG accepts Date objects natively.
 */
export function toSqlDate(d: Date): Date | number {
  return isSqliteDialect() ? Math.floor(d.getTime() / 1000) : d
}
