import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

import { getDialect } from './shared/dialect';

/**
 * Check database connection (PG only; D1 is only accessible inside Workers runtime)
 */
async function checkConnection() {
  const dialect = getDialect();

  if (dialect === 'd1') {
    console.log("ℹ️  D1 connections cannot be verified outside the Workers runtime.");
    console.log("   Use `pnpm preview:cf` to test D1 connectivity.");
    return true;
  }

  // PostgreSQL
  try {
    console.log("Connecting to database...");
    const { pool } = await import('./client');
    await pool!.query("SELECT 1");
    console.log("✅ Database connection successful");
    await pool!.end();
    return true;
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    return false;
  }
}

if (require.main === module) {
  checkConnection()
    .then(connected => {
      if (!connected) {
        process.exit(1);
      }
    })
    .catch(error => {
      console.error("Error:", error);
      process.exit(1);
    });
}

export { checkConnection };
