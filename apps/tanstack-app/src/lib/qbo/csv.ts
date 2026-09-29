/**
 * CSV reading for the CSV-to-QIF tool.
 *
 * RFC 4180 in the parts that matter to a bank export: quoted fields, `""` as a literal quote
 * inside one, and delimiters or line breaks inside quotes. A naive `split(',')` breaks on
 * every payee containing a comma, which in a statement is common.
 *
 * The reader is a single pass over characters rather than a regex, because a field may span
 * lines and a regex cannot know whether a newline is inside a quoted field.
 */

import { parseAmount, type QboTransaction } from './converter'
import type { QifColumn } from './qif'

/**
 * The delimiter, read off the file rather than assumed.
 *
 * Excel in a comma-decimal locale writes semicolons and a paste out of a spreadsheet gives tabs,
 * so a comma-only reader turns those files into one column of nothing. Counting is done outside
 * quotes only: a payee named `Smith, John; Inc` must not outvote the separator that is really
 * there. A file with no separator at all — a single column — reads as comma, which does no harm.
 *
 * Several lines are counted rather than one, because an export often opens with a title row:
 * reading only the first line there would find no separator and fall back to commas.
 */
export function detectDelimiter(text: string): string {
  const source = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
  const lines = source.split(/\r\n|\r|\n/).filter((entry) => entry.trim() !== '').slice(0, 5)

  let best = ','
  let bestCount = 0
  for (const candidate of [',', ';', '\t', '|']) {
    const count = lines.reduce((total, line) => total + countOutsideQuotes(line, candidate), 0)
    if (count > bestCount) {
      best = candidate
      bestCount = count
    }
  }
  return best
}

function countOutsideQuotes(line: string, character: string): number {
  let count = 0
  let quoted = false
  for (const current of line) {
    if (current === '"') quoted = !quoted
    else if (current === character && !quoted) count++
  }
  return count
}

/** Split CSV text into rows of raw cells. A trailing newline does not produce a row. */
export function parseCsv(text: string, delimiter = ','): string[][] {
  // Excel writes a byte-order mark; left in place it becomes part of the first header.
  const source = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false

  for (let index = 0; index < source.length; index++) {
    const char = source[index]

    if (quoted) {
      if (char === '"') {
        if (source[index + 1] === '"') {
          cell += '"'
          index++
        } else {
          quoted = false
        }
      } else {
        cell += char
      }
      continue
    }

    if (char === '"') {
      quoted = true
    } else if (char === delimiter) {
      row.push(cell)
      cell = ''
    } else if (char === '\n' || char === '\r') {
      // CRLF counts once: skip the second half of the pair.
      if (char === '\r' && source[index + 1] === '\n') index++
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else {
      cell += char
    }
  }

  if (cell !== '' || row.length) {
    row.push(cell)
    rows.push(row)
  }
  return rows.filter((entry) => entry.some((value) => value.trim() !== ''))
}

/**
 * Which column each QIF field should read, guessed from the header row.
 *
 * Guessing only pre-selects the dropdowns — the user can change any of them — so a wrong
 * guess costs a click rather than a wrong file. `name` is matched before `memo` because
 * headers like "Description" and "Memo" both occur, and a statement's description is the
 * payee far more often than it is the note.
 */
const HEADER_HINTS: Array<{ column: QifColumn; patterns: RegExp }> = [
  { column: 'date', patterns: /^(transaction\s*)?date$|^posted|^date\b/i },
  // `debit` and `withdrawal` name the column a two-column export puts money out in, which is
  // the signed side when the other one is mapped as money in. The lookahead keeps `Debit Card`
  // out of it: that names the card, not a column of money, and guessing it as the amount would
  // put a figure from the wrong column in every row.
  { column: 'amount', patterns: /^amount$|^value$|^sum$|^total$|debit(?!\s*card)|withdrawal|money out|paid out/i },
  { column: 'name', patterns: /payee|^name$|description|merchant|counterparty|^details$/i },
  { column: 'memo', patterns: /memo|^note|narrative|^reference note/i },
  { column: 'category', patterns: /^categor/i },
  { column: 'transactionId', patterns: /^(transaction\s*)?id$|^reference$|^ref\b|check|^number$/i },
  { column: 'account', patterns: /^account/i },
]

/** `Credit`, `Deposits`, `Money In` — and deliberately not `Deposit Account`. */
const MONEY_IN_HEADER = /^(credit|credits|deposit|deposits|money\s*in|paid\s*in|cr)$/i

/**
 * The column a two-column export puts money *in*, if the headers name one.
 *
 * Anchored to the whole header, because `Deposit Account` names an account rather than a column
 * of money in. `excludeColumn` skips the column already read as the amount: a header such as
 * `Debit/Credit` matches both patterns, and a column mapped to both sides would cancel every row
 * to zero — a wrong number rather than a missing one.
 */
export function guessMoneyInColumn(headers: string[], excludeColumn?: number): number | undefined {
  const index = headers.findIndex((header, at) => at !== excludeColumn && MONEY_IN_HEADER.test(header.trim()))
  return index < 0 ? undefined : index
}

/**
 * Which of the first rows is the header.
 *
 * A bank export often opens with a title or a date range before the real header row, and taking
 * the first row as the header then finds no field name in it and leaves the whole sheet unmapped.
 * The header is therefore the highest-scoring of the first five rows, ties going to the earliest.
 *
 * Moving off the first row takes a clear margin: the row has to name three fields or more. A data
 * row can happen to carry a word or two that reads as a field name — a payee containing
 * `Description`, say — and taking one for the header would silently drop every row above it,
 * which is worse than leaving the sheet for the user to map by hand.
 */
export function findHeaderRow(rows: readonly string[][]): number {
  const namesFields = (row: string[] | undefined) => Object.keys(guessMapping(row ?? [])).length

  let best = 0
  let bestScore = namesFields(rows[0])
  for (const [index, row] of rows.slice(1, 5).entries()) {
    const score = namesFields(row)
    if (score > bestScore) {
      best = index + 1
      bestScore = score
    }
  }
  return best > 0 && bestScore >= 3 ? best : 0
}

export function guessMapping(headers: string[]): Partial<Record<QifColumn, number>> {
  const mapping: Partial<Record<QifColumn, number>> = {}
  const taken = new Set<number>()
  for (const { column, patterns } of HEADER_HINTS) {
    const index = headers.findIndex((header, at) => !taken.has(at) && patterns.test(header.trim()))
    if (index >= 0) {
      mapping[column] = index
      taken.add(index)
    }
  }
  return mapping
}

/**
 * A row's amount, from either one signed column or two columns of money out and money in.
 *
 * A single column is taken exactly as written — sign and all — because that is the common shape
 * and the file already says which way the money went. Two columns say it by *where* they put
 * the number instead, and a bank writes the value positive in either one, so each side is read
 * as a magnitude and the sign comes from the column rather than from a minus that may or may not
 * be there. A row that leaves the money-in cell empty is the usual case in such a file, not an
 * error, so an empty side counts as zero.
 *
 * Returns the text as it was written when only one column is mapped, so that an unreadable cell
 * still reaches the writer and is reported as a left-out row rather than quietly becoming zero.
 */
export function amountFor(cells: string[], outIndex?: number, inIndex?: number): string | number {
  const debit = outIndex === undefined ? undefined : (cells[outIndex] ?? '').trim()
  // Both sides pointed at one column would cancel the row to zero — a wrong number rather than a
  // missing one — so that is read as the single column it actually is.
  if (inIndex === undefined || inIndex === outIndex) return debit ?? ''

  const credit = (cells[inIndex] ?? '').trim()
  const inValue = credit ? numeric(credit) : 0
  const outValue = debit ? numeric(debit) : 0
  if (inValue === null || outValue === null) return ''
  if (inValue === 0 && outValue === 0) return ''
  return Math.abs(inValue) - Math.abs(outValue)
}

const numeric = (value: string): number | null => {
  const parsed = parseAmount(value)
  return typeof parsed === 'number' && Number.isFinite(parsed) ? parsed : null
}
