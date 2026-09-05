/**
 * Database Configuration
 * Supports: PostgreSQL (via Hyperdrive) and Cloudflare D1
 */
import { getEnv, requireEnvForService } from './utils';

export type DatabaseDialect = 'pg' | 'd1';

const DEFAULT_PG_URL = 'postgresql://username:password@localhost:5432/database_name';

function parseDialect(): DatabaseDialect {
  const value = getEnv('DB_DIALECT') ?? 'pg';
  if (value !== 'pg' && value !== 'd1') {
    throw new Error(`Invalid DB_DIALECT: ${value}. Expected "pg" or "d1".`);
  }
  return value;
}

export const databaseConfig = {
  /**
   * Active database dialect.
   */
  get dialect(): DatabaseDialect {
    return parseDialect();
  },

  /**
   * Whether the current dialect uses SQLite-compatible schemas (D1 is SQLite under the hood).
   */
  get usesSqlite(): boolean {
    return this.dialect === 'd1';
  },

  /**
   * PostgreSQL connection string.
   * Required only when dialect is `pg`.
   */
  get pgUrl(): string | undefined {
    if (this.dialect !== 'pg') return undefined;
    return requireEnvForService('DATABASE_URL', 'Database', DEFAULT_PG_URL);
  },

  /**
   * Cloudflare D1 binding name.
   */
  get d1BindingName(): string {
    return getEnv('D1_BINDING_NAME') || 'DB';
  },

  /**
   * Database endpoint accessor.
   * - `pg` returns DATABASE_URL
   * - `d1` returns binding name
   */
  get url() {
    if (this.dialect === 'pg') {
      return requireEnvForService('DATABASE_URL', 'Database', DEFAULT_PG_URL);
    }
    return this.d1BindingName;
  },
} as const;
