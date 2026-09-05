/**
 * Slimmed-down Shiki re-export for Cloudflare Workers bundle size.
 *
 * @streamdown/code imports { bundledLanguages, bundledLanguagesInfo, createHighlighter }
 * from 'shiki'. We alias the bare 'shiki' import to this file so only ~28 common
 * languages are included instead of 200+. Sub-path imports like 'shiki/engine/javascript'
 * still resolve normally because the Vite alias uses regex /^shiki$/.
 *
 * This is NOT a patch — it's a standard Vite resolve.alias configuration.
 */

import { createBundledHighlighter } from '@shikijs/core'
import { createJavaScriptRegexEngine } from '@shikijs/engine-javascript'

export { createJavaScriptRegexEngine } from '@shikijs/engine-javascript'

// Themes used by @streamdown/code (default: github-light + github-dark)
const bundledThemes: Record<string, () => Promise<any>> = {
  'github-light': () => import('@shikijs/themes/github-light'),
  'github-dark': () => import('@shikijs/themes/github-dark'),
}

// Common web-dev languages for AI chat code highlighting
const bundledLanguages: Record<string, () => Promise<any>> = {
  javascript: () => import('@shikijs/langs/javascript'),
  typescript: () => import('@shikijs/langs/typescript'),
  tsx: () => import('@shikijs/langs/tsx'),
  jsx: () => import('@shikijs/langs/jsx'),
  python: () => import('@shikijs/langs/python'),
  ruby: () => import('@shikijs/langs/ruby'),
  go: () => import('@shikijs/langs/go'),
  rust: () => import('@shikijs/langs/rust'),
  java: () => import('@shikijs/langs/java'),
  kotlin: () => import('@shikijs/langs/kotlin'),
  swift: () => import('@shikijs/langs/swift'),
  html: () => import('@shikijs/langs/html'),
  css: () => import('@shikijs/langs/css'),
  scss: () => import('@shikijs/langs/scss'),
  json: () => import('@shikijs/langs/json'),
  yaml: () => import('@shikijs/langs/yaml'),
  toml: () => import('@shikijs/langs/toml'),
  bash: () => import('@shikijs/langs/bash'),
  sql: () => import('@shikijs/langs/sql'),
  graphql: () => import('@shikijs/langs/graphql'),
  markdown: () => import('@shikijs/langs/markdown'),
  diff: () => import('@shikijs/langs/diff'),
  c: () => import('@shikijs/langs/c'),
  cpp: () => import('@shikijs/langs/cpp'),
  csharp: () => import('@shikijs/langs/csharp'),
  docker: () => import('@shikijs/langs/docker'),
  nginx: () => import('@shikijs/langs/nginx'),
  php: () => import('@shikijs/langs/php'),
}

// Metadata for @streamdown/code's alias resolution
const bundledLanguagesInfo = [
  { id: 'javascript', name: 'JavaScript', aliases: ['js'] },
  { id: 'typescript', name: 'TypeScript', aliases: ['ts'] },
  { id: 'tsx', name: 'TSX', aliases: [] },
  { id: 'jsx', name: 'JSX', aliases: [] },
  { id: 'python', name: 'Python', aliases: ['py'] },
  { id: 'ruby', name: 'Ruby', aliases: ['rb'] },
  { id: 'go', name: 'Go', aliases: ['golang'] },
  { id: 'rust', name: 'Rust', aliases: ['rs'] },
  { id: 'java', name: 'Java', aliases: [] },
  { id: 'kotlin', name: 'Kotlin', aliases: ['kt'] },
  { id: 'swift', name: 'Swift', aliases: [] },
  { id: 'html', name: 'HTML', aliases: ['htm'] },
  { id: 'css', name: 'CSS', aliases: [] },
  { id: 'scss', name: 'SCSS', aliases: [] },
  { id: 'json', name: 'JSON', aliases: [] },
  { id: 'yaml', name: 'YAML', aliases: ['yml'] },
  { id: 'toml', name: 'TOML', aliases: [] },
  { id: 'bash', name: 'Bash', aliases: ['sh', 'shell', 'zsh'] },
  { id: 'sql', name: 'SQL', aliases: [] },
  { id: 'graphql', name: 'GraphQL', aliases: ['gql'] },
  { id: 'markdown', name: 'Markdown', aliases: ['md'] },
  { id: 'diff', name: 'Diff', aliases: [] },
  { id: 'c', name: 'C', aliases: [] },
  { id: 'cpp', name: 'C++', aliases: ['c++'] },
  { id: 'csharp', name: 'C#', aliases: ['c#', 'cs'] },
  { id: 'docker', name: 'Dockerfile', aliases: ['dockerfile'] },
  { id: 'nginx', name: 'Nginx', aliases: [] },
  { id: 'php', name: 'PHP', aliases: [] },
]

// Build createHighlighter using core's createBundledHighlighter
const createHighlighter = /* @__PURE__ */ createBundledHighlighter({
  langs: bundledLanguages,
  themes: bundledThemes,
  engine: () => createJavaScriptRegexEngine(),
})

export { bundledLanguages, bundledLanguagesInfo, bundledThemes, createHighlighter }
