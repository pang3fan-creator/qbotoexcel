import { aboveTheFoldFontUrl } from '@/lib/fonts'

/**
 * Preloads the font the first block is drawn in.
 *
 * Without this the `@font-face` is only discovered once the stylesheet has been parsed,
 * which lands the font behind the script preloads. A swap that arrives after the first
 * paint is exactly what would hold the largest contentful paint back now that the
 * entrance no longer waits for hydration.
 *
 * A component rather than a tag inline in `__root.tsx` so that the `crossOrigin`
 * requirement can be pinned by a test: fonts are fetched in CORS mode, so a preload
 * without it does not match the real request and the font is downloaded twice.
 */
export function AboveTheFoldFontPreload() {
  return <link rel="preload" as="font" type="font/woff2" href={aboveTheFoldFontUrl} crossOrigin="anonymous" />
}
