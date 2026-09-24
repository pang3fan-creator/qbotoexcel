/**
 * The webfont the first block is rendered in.
 *
 * Imported through Vite so the URL keeps its content hash. `__root.tsx` preloads it:
 * the `@font-face` in `styles.css` only makes the font discoverable once the stylesheet
 * has been parsed, which puts it behind the script tags — and now that the entrance no
 * longer waits for hydration, a late swap is what would decide the largest contentful
 * paint instead.
 *
 * A path rather than a package specifier: `geist`'s `exports` map only exposes `./font*`,
 * so this reaches the file the same way `styles.css` already does.
 */
import geistSansUrl from '../../../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2?url'

export const aboveTheFoldFontUrl = geistSansUrl
