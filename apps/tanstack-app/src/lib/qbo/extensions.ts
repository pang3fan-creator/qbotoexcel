/**
 * Which file extensions each converter page accepts.
 *
 * `.qfx` is Quicken's dialect of the same OFX format, and the parser reads it exactly like
 * an `.ofx`, so the OFX page takes both. Kept out of the components so the decision is
 * testable, and because the converter derives the input's `accept` from this same list —
 * one source, so the attribute cannot drift from the validation.
 */
export const QBO_EXTENSIONS: string[] = ['.qbo']
export const OFX_EXTENSIONS: string[] = ['.ofx', '.qfx']

/** QIF is its own plain-text format, not another dialect of OFX, so it has its own parser. */
export const QIF_EXTENSIONS: string[] = ['.qif']

/** Input for the CSV-to-QIF tool, which reads a table rather than a statement. */
export const CSV_EXTENSIONS: string[] = ['.csv']

/** Value for the file input's `accept` attribute. */
export const acceptAttribute = (extensions: string[]) => extensions.join(',')
