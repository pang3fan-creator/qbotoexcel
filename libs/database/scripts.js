const { execSync } = require('child_process');
const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env.local') });
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

function runCommand(command, description) {
  console.log(`\n🚀 ${description}...\n`);
  try {
    execSync(command, {
      stdio: 'inherit',
      env: { ...process.env },
      cwd: process.cwd()
    });
    console.log(`\n✅ ${description} done\n`);
  } catch (error) {
    console.error(`\n❌ ${description} failed\n`);
    process.exit(1);
  }
}

const [, , command] = process.argv;

switch (command) {
  // --- PostgreSQL commands (for Hyperdrive) ---
  case 'check':
    runCommand('tsx ./libs/database/check-connection.ts', 'Check database connection');
    break;

  case 'push':
    runCommand('npx drizzle-kit push', 'Push schema to PostgreSQL');
    break;

  case 'generate':
    runCommand('npx drizzle-kit generate', 'Generate PG migration files');
    break;

  case 'migrate':
    runCommand('npx drizzle-kit migrate', 'Apply PG migrations');
    break;

  case 'seed':
    runCommand('tsx ./libs/database/seed.ts', 'Seed test data');
    break;

  case 'studio':
    runCommand('npx drizzle-kit studio', 'Start Drizzle Studio');
    break;

  // --- D1 commands (Cloudflare D1 / SQLite-compatible) ---
  case 'generate:d1':
    runCommand(
      'npx drizzle-kit generate --config=drizzle.config.d1.ts',
      'Generate D1 migration files'
    );
    break;

  case 'push:d1':
    runCommand(
      'npx drizzle-kit push --config=drizzle.config.d1.ts',
      'Push schema to local SQLite (D1 compat)'
    );
    break;

  case 'migrate:d1':
    runCommand(
      'npx drizzle-kit migrate --config=drizzle.config.d1.ts',
      'Apply D1 migrations locally'
    );
    break;

  case 'studio:d1':
    runCommand(
      'npx drizzle-kit studio --config=drizzle.config.d1.ts',
      'Start Drizzle Studio (D1/SQLite)'
    );
    break;

  case 'seed:d1':
    runCommand(
      'DB_DIALECT=d1 tsx ./libs/database/seed.ts',
      'Seed test data (D1 mode)'
    );
    break;

  default:
    console.log(`
Available commands:

  PostgreSQL (Hyperdrive):
    check    - Check database connection
    push     - Push schema to database (dev)
    generate - Generate migration files (prod)
    migrate  - Apply migrations (prod)
    seed     - Seed test data
    studio   - Start Drizzle Studio

  D1 (Cloudflare D1):
    generate:d1 - Generate D1 migration files
    push:d1     - Push schema to local SQLite
    migrate:d1  - Apply D1 migrations locally
    seed:d1     - Seed test data in D1 mode
    studio:d1   - Start Drizzle Studio (D1)
`);
    break;
}
