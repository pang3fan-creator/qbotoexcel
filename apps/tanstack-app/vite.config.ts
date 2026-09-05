import path from 'node:path'

const rootDir = path.resolve(__dirname, '../..')

import { defineConfig } from 'vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  envDir: rootDir,
  define: {
    'import.meta.env.VITE_STORAGE_PROVIDER': JSON.stringify(
      process.env.VITE_STORAGE_PROVIDER || 'r2',
    ),
  },
  server: {
    port: 7001,
    allowedHosts: ['test.vikingship.uk'],
  },
  plugins: [
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tailwindcss(),
    tsconfigPaths(),
    svgr({ svgrOptions: { icon: true }, include: '**/*.svg' }),
    tanstackStart(),
    viteReact(),
  ],
  environments: {
    ssr: {
      optimizeDeps: {
        include: [
          'react',
          'react-dom',
          'react-dom/server',
          'react/jsx-runtime',
          'react/jsx-dev-runtime',
          'sonner',
          'drizzle-orm',
          'drizzle-orm/node-postgres',
          'drizzle-orm/d1',
          'drizzle-orm/pg-core',
          'drizzle-orm/sqlite-core',
          'pg',
          'nanoid',
          'stripe',
          '@waffo/pancake-ts',
          'zod',
        ],
      },
    },
  },
  resolve: {
    alias: [
      // better-auth bundles a Vue client store that we don't use
      { find: 'vue', replacement: path.resolve(__dirname, 'src/lib/vue-stub.ts') },
      // @streamdown/code imports all 200+ Shiki languages; slim to ~28 common ones.
      // Regex ensures sub-paths like shiki/engine/javascript still resolve normally.
      { find: /^shiki$/, replacement: path.resolve(__dirname, 'src/lib/shiki-slim.ts') },
    ],
  },
  ssr: {
    noExternal: ['streamdown', '@streamdown/code'],
  },
})
