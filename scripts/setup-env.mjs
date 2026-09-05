import { existsSync, copyFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Script is in scripts/ directory, so root is one level up
const rootDir = join(__dirname, '..');
const devVarsPath = join(rootDir, 'apps/tanstack-app/.dev.vars');
const devVarsExamplePath = join(rootDir, 'apps/tanstack-app/.dev.vars.example');

// Only create .dev.vars if it doesn't exist and the example exists.
// This is safe for CI because:
// 1. CI doesn't have .dev.vars (it's in .gitignore)
// 2. The example contains placeholder values sufficient for type generation
if (!existsSync(devVarsPath) && existsSync(devVarsExamplePath)) {
  copyFileSync(devVarsExamplePath, devVarsPath);
  console.log('✓ Created apps/tanstack-app/.dev.vars from .dev.vars.example');
}
