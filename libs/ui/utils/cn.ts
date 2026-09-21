// shadcn's official `cn` package (drop-in replacement for clsx + tailwind-merge).
// Re-exported here so the rest of the monorepo keeps importing
// `@libs/ui/utils/cn` while freshly added registry components import `cn`
// directly — a single implementation either way.
export { cn } from 'cn'
