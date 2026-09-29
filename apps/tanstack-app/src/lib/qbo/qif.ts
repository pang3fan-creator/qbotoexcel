import { parseAmount, type QboTransaction } from './converter'

/**
 * QIF (Quicken Interchange Format).
 *
 * A text format built out of one-letter field codes, one per line, with each record closed by
 * a caret. It predates OFX by about a decade and is still what a lot of banks and older Quicken
 * versions hand out, so files in the wild are common and their conventions are loose: dates
 * appear as `M/D/YYYY`, `M/D/YY` and `M/D'YY`, and sections are introduced by `!Type:` lines.
 *
 * Nothing here throws. A malformed file degrades to the records that could be read.
 */

/**
 * Sections whose records are transactions.
 *
 * `Invst` is deliberately absent: an investment QIF record describes a trade (`NBuy`, `Y<security>`,
 * `Q<shares>`) rather than a cash movement, so reading its `T` as a transaction amount would
 * report a trade total as money in or out. Investment sections are therefore reported the same
 * way an investment OFX statement is — as a section that was left out.
 */
const TRANSACTION_SECTIONS = new Set(['bank', 'ccard', 'cash', 'oth a', 'oth l'])

/** Sections that are not transactions and are not investments either. */
const NON_TRANSACTION_SECTIONS = new Set(['cat', 'class', 'memorized', 'prices', 'budget', 'account'])

/**
 * The fields a QIF record carries, in the order the tools write them.
 *
 * `type` is deliberately absent: QIF has no transaction-type field, and a column that would be
 * empty on every row is worse than no column. `category` is here because QIF is the one source
 * on this site that has one.
 */
export const QIF_COLUMNS = ['date', 'amount', 'name', 'memo', 'category', 'transactionId', 'account'] as const

export type QifColumn = (typeof QIF_COLUMNS)[number]

export interface QifParseResult {
  transactions: QboTransaction[]
  /** The file carried an investment section, whose records were left out. */
  investment: boolean
}

/**
 * A QIF date as `YYYY-MM-DD`.
 *
 * QIF has no way to say whether `3/4/2026` is March 4th or April 3rd, and a slash is what
 * Quicken itself writes, so a slash date is read American. The one case that is not a guess is a
 * number above 12, which cannot be a month, so it is read as the day.
 *
 * A dot is not a Quicken separator: it is what a European export uses, where the order is the
 * other way round. A dotted date is therefore read only when one of its first two numbers cannot
 * be a month, and handed back unread when neither can — a wrong date written into a QIF is worse
 * than a row the user is told about.
 *
 * Months written by *name* are read whichever side they are on (`Mar 4, 2026`, `4-Mar-2026`),
 * because a name cannot be ambiguous the way two small numbers are. An ISO timestamp
 * (`2026-09-28T00:00:00`) and an appended clock time are both read for their date.
 *
 * Anything else is handed back as it was written, so that a caller can see what it could not
 * read rather than being given a date that was invented for it.
 */
export function qifDateToIso(value: string): string {
  const whole = value.trim()
  if (!whole) return ''

  const iso = whole.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T\s]|$)/)
  if (iso) return isoDate(Number(iso[1]), Number(iso[2]), Number(iso[3])) || whole

  const named = whole.match(/^([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{2,4})(?:[T\s]+\d{1,2}:\d{2}(?::\d{2})?)?$/)
    ?? whole.match(/^(\d{1,2})(?:st|nd|rd|th)?[\s-]+([A-Za-z]{3,9})\.?,?[\s-]+(\d{2,4})(?:[T\s]+\d{1,2}:\d{2}(?::\d{2})?)?$/)
  if (named) {
    const monthFirst = Number.isNaN(Number(named[1]))
    const month = monthNumber(monthFirst ? named[1] : named[2])
    const day = Number(monthFirst ? named[2] : named[1])
    if (month) return isoDate(expandYear(named[3]), month, day) || whole
  }

  // The year may be separated by a slash, a dash or the apostrophe Quicken writes for a
  // two-digit year (`9/28'26`); an appended clock time or timestamp is dropped rather than read.
  const parts = whole.split(/[T\s]+/)[0].match(/^(\d{1,2})([/\-.'])(\d{1,2})[/\-.'](\d{2,4})$/)
  if (!parts) return whole

  const first = Number(parts[1])
  const second = Number(parts[3])
  // Two small numbers either side of a dot have no reading this can defend, so it picks none.
  if (first <= 12 && second <= 12 && parts[2] === '.') return whole

  const [month, day] = first > 12 ? [second, first] : [first, second]
  return isoDate(expandYear(parts[4]), month, day) || whole
}

const MONTH_NAMES = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

/** `Mar`, `March` or `SEP` as a month number, and zero for a name that is not a month. */
const monthNumber = (name: string) => MONTH_NAMES.indexOf(name.slice(0, 3).toLowerCase()) + 1

/** Quicken's cut for a two-digit year: `70` and up is the 1900s, below it the 2000s. */
const expandYear = (value: string) => {
  const year = Number(value)
  return value.length === 2 ? year + (year >= 70 ? 1900 : 2000) : year
}

/** `YYYY-MM-DD` for a plausible date, and `''` when the parts are not one. */
const isoDate = (year: number, month: number, day: number) =>
  year && month >= 1 && month <= 12 && day >= 1 && day <= 31
    ? `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    : ''

/** The date form Quicken writes: `M/D/YYYY`, no leading zeros. */
export function isoToQifDate(value: string): string {
  const iso = qifDateToIso(value)
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return ''
  return `${Number(match[2])}/${Number(match[3])}/${match[1]}`
}

/**
 * Read a QIF file.
 *
 * Field codes used: `D` date, `T` amount, `P` payee, `M` memo, `L` category or transfer
 * account, `N` cheque number. Split records (`S`/`E`/`$`) keep their record-level fields —
 * the splits are not expanded into rows, because QIF's splits belong to one transaction and
 * splitting them would change the row count away from the statement's.
 *
 * `T` is also a field code inside an `!Account` block, where it is the account type; the block
 * is read for its `N` only, since the account type has no column to go in.
 */
export function parseQif(source: unknown): QifParseResult {
  if (typeof source !== 'string' || !source.trim()) return { transactions: [], investment: false }

  const transactions: QboTransaction[] = []
  let section = ''
  let investment = false
  // QIF names the account on the section rather than on each record, so a name read from an
  // `!Account` block is held until the `!Type:` line it belongs to arrives.
  let account = ''
  let declaredAccount = ''
  let fields: Record<string, string> = {}

  const flush = () => {
    if (section === 'account') {
      declaredAccount = (fields.N ?? '').trim()
      // The block is consumed by reading it. `!Type:` flushes again before it opens its own
      // section, and without this the second pass would overwrite the name just read.
      section = ''
    } else if (TRANSACTION_SECTIONS.has(section)) {
      const date = qifDateToIso(fields.D ?? '')
      const amount = parseAmount(fields.T ?? '')
      // A record with neither a date nor an amount is not a transaction, whatever the section
      // says — `!Type:Bank` headers and stray carets both produce those.
      if (date || amount !== '') {
        transactions.push({
          date,
          type: '',
          amount,
          name: (fields.P ?? '').trim(),
          memo: (fields.M ?? '').trim(),
          category: (fields.L ?? '').trim(),
          transactionId: (fields.N ?? '').trim(),
          account,
        })
      }
    }
    fields = {}
  }

  for (const rawLine of source.split(/\r\n|\r|\n/)) {
    const line = rawLine.trimEnd()
    if (!line) continue

    if (line.startsWith('!')) {
      const declaration = line.slice(1)
      const colon = declaration.indexOf(':')
      const keyword = (colon < 0 ? declaration : declaration.slice(0, colon)).toLowerCase()
      const value = colon < 0 ? '' : declaration.slice(colon + 1).toLowerCase()

      if (keyword === 'type') {
        flush()
        section = value.trim()
        if (section === 'invst') investment = true
        // An `!Account` block names the section that follows it, and no later one.
        account = declaredAccount
        declaredAccount = ''
      } else if (keyword === 'account') {
        flush()
        section = 'account'
        declaredAccount = ''
      } else if (keyword === 'option' || keyword === 'clear') {
        // `!Option:AutoSwitch` and friends only steer an interactive Quicken session.
        flush()
      } else if (NON_TRANSACTION_SECTIONS.has(keyword)) {
        flush()
        section = keyword
      }
      continue
    }

    if (line.startsWith('^')) {
      flush()
      continue
    }

    const code = line[0].toUpperCase()
    // The last value wins. A repeated code is not a continuation (only `XS` records have those,
    // and `A` is the format's multi-line field), but the reference still describes a second value
    // as overwriting the first, so the record is read the way an import would read it rather than
    // the way it was written.
    fields[code] = line.slice(1)
  }

  flush()
  return { transactions, investment }
}

/** Strip anything that would break the one-field-per-line shape of the format. */
const flatten = (value: unknown) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim()

/**
 * Write transactions as a QIF file for Quicken to import.
 *
 * `!Type:Bank` throughout: the section only tells Quicken which register to offer, and a bank
 * section is the one that accepts any transaction list. Amounts keep their sign, which is the
 * convention both the format and this site's output already use — money out is negative.
 *
 * When the rows carry an account name, it is written as an `!Account` block opening each run of
 * rows that share it, because that is the only place QIF has for an account. Rows without one
 * get a plain section, so an unmapped account column produces exactly the file it would have
 * produced before accounts could be mapped at all.
 *
 * Records without a usable date, or whose amount is not a number, are dropped rather than
 * written with a field the importer would have to guess at; the caller reports how many.
 */
export function toQif(rows: QboTransaction[]): Blob {
  const lines: string[] = []
  // `null` rather than `''`, so an unmapped account column opens one plain section instead of
  // an `!Account` block with an empty name.
  let currentAccount: string | null = null

  for (const row of rows) {
    const date = isoToQifDate(row.date)
    const amount = toNumericAmount(row.amount)
    if (!date || amount === null) continue

    const account = flatten(row.account)
    if (account !== currentAccount) {
      if (account) lines.push('!Account', `N${account}`, 'TBank', '^')
      lines.push('!Type:Bank')
      currentAccount = account
    }

    lines.push(`D${date}`)
    lines.push(`T${amount.toFixed(2)}`)
    if (flatten(row.name)) lines.push(`P${flatten(row.name)}`)
    if (flatten(row.memo)) lines.push(`M${flatten(row.memo)}`)
    if (flatten(row.category)) lines.push(`L${flatten(row.category)}`)
    if (flatten(row.transactionId)) lines.push(`N${flatten(row.transactionId)}`)
    lines.push('^')
  }
  // No byte-order mark: Quicken expects the file to start at `!Type:`.
  const body = lines.length ? lines : ['!Type:Bank']
  return new Blob([`${body.join('\r\n')}\r\n`], { type: 'application/qif' })
}

/**
 * A row's amount as a number, or `null` when the cell was not a number at all.
 *
 * {@link parseAmount} hands back the original text when it cannot read it, which is the right
 * answer for a spreadsheet cell — the user sees the odd value and can fix it. It is the wrong
 * answer here: `T$1,234.56` is a line Quicken cannot read, so writing it produces a file that
 * fails to import with nothing on screen to explain why. Unreadable amounts are left out and
 * counted instead.
 * Exported alongside {@link rowSkipped} so that a preview can show the amount as the file will
 * carry it, rather than showing the cell and leaving the reader to work out the difference.
 */
export const toNumericAmount = (value: unknown): number | null => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null
  const parsed = parseAmount(String(value ?? ''))
  return typeof parsed === 'number' && Number.isFinite(parsed) ? parsed : null
}

/**
 * Whether {@link toQif} would leave this row out.
 *
 * Exported so a preview can mark the rows a conversion would drop, instead of the user finding
 * out from a count afterwards.
 */
export const rowSkipped = (row: QboTransaction) =>
  !isoToQifDate(row.date) || toNumericAmount(row.amount) === null

/** How many rows {@link toQif} would leave out, so the caller can say so instead of guessing. */
export function countSkippedRows(rows: QboTransaction[]): number {
  return rows.filter(rowSkipped).length
}

/**
 * The columns to write for a parsed QIF file.
 *
 * `account` is left out when the file names no accounts, which is the usual case: QIF's account
 * is a section header, so a file exported from a single register says nothing about it. A column
 * empty on every row is worse than no column — the same reasoning that keeps `type` out of
 * {@link QIF_COLUMNS}.
 */
export function qifHeaders(rows: readonly QboTransaction[]): Array<keyof QboTransaction> {
  const columns: Array<keyof QboTransaction> = [...QIF_COLUMNS]
  return rows.some((row) => row.account) ? columns : columns.filter((column) => column !== 'account')
}
