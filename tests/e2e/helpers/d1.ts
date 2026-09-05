import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

const execFileAsync = promisify(execFile);
const rootDir = resolve(__dirname, '../../..');
const tanstackDir = resolve(rootDir, 'apps/tanstack-app');
const wranglerPath = resolve(rootDir, 'node_modules/.bin/wrangler');

export function getE2eDialect(): string {
  if (process.env.E2E_DB_DIALECT) return process.env.E2E_DB_DIALECT;
  if (process.env.DB_DIALECT) return process.env.DB_DIALECT;

  try {
    const raw = readFileSync(resolve(tanstackDir, 'wrangler.jsonc'), 'utf-8');
    const stripped = raw.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const config = JSON.parse(stripped);
    if (config.vars?.DB_DIALECT) return config.vars.DB_DIALECT;
  } catch {}

  return 'pg';
}

export function sqlString(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

export async function executeLocalD1(sql: string): Promise<void> {
  await execFileAsync(
    wranglerPath,
    ['d1', 'execute', 'tinyship-db', '--local', '--command', sql],
    { cwd: tanstackDir },
  );
}
