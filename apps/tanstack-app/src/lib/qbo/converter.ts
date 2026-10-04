export interface QboTransaction {
  date: string
  type: string
  amount: number | string
  name: string
  memo: string
  /** QIF only: OFX and QBO carry no category, so the column is absent on those pages. */
  category?: string
  transactionId: string
  account: string
}

/**
 * The two shapes a tag can appear in, compiled once per tag.
 *
 * `field()` runs seven times per transaction, so building these regexes on every call was
 * measurable on large statements.
 */
const tagPatterns = new Map<string, { closed: RegExp; sgml: RegExp }>()

function patternsFor(tag: string) {
  const cached = tagPatterns.get(tag)
  if (cached) return cached
  const compiled = {
    closed: new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'i'),
    sgml: new RegExp(`<${tag}\\b[^>]*>\\s*([^<\\r\\n]*)`, 'i'),
  }
  tagPatterns.set(tag, compiled)
  return compiled
}

const field = (source: string, tag: string) => {
  const { closed, sgml } = patternsFor(tag)
  const closedMatch = source.match(closed)
  if (closedMatch?.[1]) return closedMatch[1].replace(/<[^>]+>/g, '').trim()
  return source.match(sgml)?.[1]?.trim() ?? ''
}

/**
 * Decode the entities an OFX file can carry.
 *
 * Only the handful that appears in statement text: the predefined XML five, `&nbsp;`,
 * decimal references and hex references. Anything else is left alone rather than guessed at,
 * and an out-of-range reference is dropped instead of throwing on a malformed file.
 *
 * `&amp;` is decoded last so a doubled reference stays literal: `&amp;lt;` means the text
 * `&lt;`, not `<`. Decoding it first turned each of those into the character the file was
 * deliberately quoting.
 */
const codePoint = (value: number) =>
  Number.isFinite(value) && value >= 0 && value <= 0x10ffff ? String.fromCodePoint(value) : ''

const decodeEntities = (value: string) => value
  .replace(/&lt;/gi, '<')
  .replace(/&gt;/gi, '>')
  .replace(/&quot;/gi, '"')
  .replace(/&#39;|&apos;/gi, "'")
  .replace(/&nbsp;/gi, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => codePoint(Number.parseInt(hex, 16)))
  .replace(/&#(\d+);/g, (_, code: string) => codePoint(Number(code)))
  .replace(/&amp;/gi, '&')

interface StatementBlock {
  text: string
  account: string
}

/**
 * Split a statement into one block per `<STMTTRN>` record, each carrying the account it
 * belongs to.
 *
 * Deliberately a single pass. The straightforward version — for every transaction, search
 * the rest of the source for its closing tag — is quadratic, and a 50k-row statement spent
 * ten seconds in it inside the browser tab. Every index here only ever moves forward, so
 * the cost stays linear in the size of the file.
 *
 * The account is tracked because one file can hold several `<STMTRS>` blocks: a bank that
 * exports every account at once would otherwise label every row with the first account
 * number in the file. It is only ever taken from inside a `*ACCTFROM` aggregate, because
 * `ACCTID` also appears in transfer targets — see the note on the scan below.
 */
function extractTransactionBlocks(source: string): StatementBlock[] {
  const openPattern = /<STMTTRN\b[^>]*>/gi
  const closePattern = /<\/STMTTRN>/gi

  const starts: number[] = []
  for (let match = openPattern.exec(source); match; match = openPattern.exec(source)) {
    starts.push(match.index)
  }
  if (!starts.length) return []

  /*
   * Statement accounts only.
   *
   * `ACCTID` is not unique to a statement's own account: transfer and payment aggregates
   * carry one too (`BANKACCTTO`, `CCACCTTO`, …). Scanning every `ACCTID` therefore let a
   * transfer target's account become the account of every row after it — a silent wrong
   * value in an exported column, and a regression against the previous implementation,
   * which took the file's first `ACCTID`.
   *
   * An account is now accepted only as the first `ACCTID` inside a `*ACCTFROM` aggregate,
   * the one place a statement names its own account. The expectation is dropped at the
   * aggregate's own close tag, and at any `*ACCTTO`, so an aggregate without an `ACCTID`
   * cannot leak the next one into the wrong rows.
   *
   * The fallback for files without any `*ACCTFROM` — the single account id such a file does
   * have, which is what this converter always reported — is held to the same standard: an id
   * that sits in a transfer target is never used for it either. The prefixes stay open
   * (`*ACCTFROM` covers `LOANACCTFROM` and `BPACCTFROM`, not just bank, card and investment)
   * so a loan or bill-pay statement is tracked the same way.
   */
  const accountPattern =
    /<(?:[A-Z]*)ACCTFROM\b[^>]*>|<\/(?:[A-Z]*)ACCTFROM>|<(?:[A-Z]*)ACCTTO\b[^>]*>|<ACCTID\b[^>]*>\s*([^<\r\n]*)/gi
  const accounts: Array<{ index: number; account: string }> = []
  let firstAccountId = ''
  let wantsAccount = false
  let sawTransferAccount = false
  for (let match = accountPattern.exec(source); match; match = accountPattern.exec(source)) {
    const marker = match[0].toLowerCase()
    if (marker.startsWith('<acctid')) {
      const account = decodeEntities(match[1].trim())
      if (!firstAccountId && !sawTransferAccount) firstAccountId = account
      if (wantsAccount) {
        accounts.push({ index: match.index, account })
        wantsAccount = false
      }
      continue
    }
    if (marker.includes('acctfrom')) {
      // Opening starts the expectation and clears any transfer seen earlier in the file;
      // the close tag only stops it.
      wantsAccount = !marker.startsWith('</')
      if (wantsAccount) sawTransferAccount = false
      continue
    }
    // A transfer target: it ends any expectation, and its account id is not the statement's.
    wantsAccount = false
    sawTransferAccount = true
  }

  // A file that carries no `*ACCTFROM` at all — a bare transaction list, say — keeps
  // reporting the single account id it does have, which is what this converter always did.
  const onlyAccount = accounts[0]?.account ?? firstAccountId
  const blocks: StatementBlock[] = []
  let close = closePattern.exec(source)
  let accountCursor = 0
  let currentAccount = ''
  let insideStatement = false

  for (let index = 0; index < starts.length; index++) {
    const start = starts[index]
    const nextStart = starts[index + 1] ?? -1

    while (accountCursor < accounts.length && accounts[accountCursor].index < start) {
      currentAccount = accounts[accountCursor].account
      insideStatement = true
      accountCursor++
    }

    while (close && close.index < start) close = closePattern.exec(source)
    let text: string
    if (close && (nextStart < 0 || close.index < nextStart)) {
      text = source.slice(start, close.index + close[0].length)
      close = closePattern.exec(source)
    } else {
      text = source.slice(start, nextStart < 0 ? source.length : nextStart)
    }

    blocks.push({ text, account: insideStatement ? currentAccount : onlyAccount })
  }
  return blocks
}

/**
 * Read an amount the way the file wrote it.
 *
 * OFX says the decimal point is a dot, and American thousands separators are commas, but
 * European exports do the opposite and are common enough to matter: `1.234,56` used to be
 * read as `1.23456`, which is a wrong number rather than a missing one. So the shapes are
 * separated explicitly — plain, then American, then European — and anything that does not
 * match one of them is handed back as text. An empty amount stays empty; inventing a `0`
 * would turn "we could not read this" into "this transaction was zero".
 */
const PLAIN_AMOUNT = /^[+-]?(\d+(\.\d+)?|\.\d+)$/
const US_AMOUNT = /^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/
// Two European shapes: dotted thousands plus a comma decimal, or a comma followed by one
// or two digits — which cannot be a thousands group, so it is unambiguous, whether or not
// the integer part is grouped (`12,50` and `1234,56` are both read). A comma followed by
// three digits is left to the American rule above, `12,500` becoming 12500.
const EU_AMOUNT = /^[+-]?(\d{1,3}(\.\d{3})+(,\d+)?|\d+,\d{1,2})$/

/** Marks a value as a negative by wrapping it: `(1,234.56)`. */
const PARENTHESISED = /^\(.*\)$/
/** Currency symbols and the various spaces used to group thousands. */
const AMOUNT_DECORATION = /[$€£¥₹\u00a0\u202f]/g
/** U+2212 MINUS SIGN, which is what a pasted or PDF-sourced value carries. */
const UNICODE_MINUS = /\u2212/g
// A plain space between digit groups is a thousands separator in some European exports
// (`1 234,56`). Only a space that groups digits this way is removed, so an amount a user
// typed wrong is still handed back rather than silently read as a different number.
const SPACED_US_AMOUNT = /^[+-]?\d{1,3}(\s\d{3})+(\.\d+)?$/
const SPACED_EU_AMOUNT = /^[+-]?\d{1,3}(\s\d{3})+(,\d+)?$/

/** `12.34 DR` / `100.00 CR`: some banks write which way the money went as a suffix. */
const DEBIT_CREDIT_SUFFIX = /\s*(DR|CR)\.?$/i

/**
 * A cell's text as a number, or the text itself when it cannot be read as one.
 *
 * The decoration is common rather than exotic, and stripping it before the shape is tested is
 * what makes the test about the number rather than about the wrapping: a bank writes `$1,234.56`,
 * marks money out as `(1,234.56)`, may add `DR` or `CR` after the figure, and anything that has
 * been through a spreadsheet or a PDF may carry U+2212 instead of a hyphen.
 *
 * Returning the text on failure is deliberate, and callers depend on the difference: a spreadsheet
 * shows the odd value so the user can fix it, while `toQif` refuses to write it at all.
 */
export function parseAmount(value: string): number | string {
  const original = value.trim().replace(/^['"]+|['"]+$/g, '').trim()
  if (!original) return ''

  // The direction is sometimes spelled out rather than written as a sign. It is read first,
  // because it sits on the outside of everything else.
  const suffix = original.match(DEBIT_CREDIT_SUFFIX)
  const spelled = suffix ? original.slice(0, suffix.index ?? 0).trim() : original

  // Brackets next: the sign they carry is written nowhere else in the cell.
  const negative = PARENTHESISED.test(spelled) || suffix?.[1].toUpperCase() === 'DR'
  const raw = (PARENTHESISED.test(spelled) ? spelled.slice(1, -1) : spelled)
    .replace(AMOUNT_DECORATION, '')
    .replace(UNICODE_MINUS, '-')
    // `- 1,234.56`: the sign is sometimes written apart from the number it applies to.
    .replace(/^([+-])\s+/, '$1')
    .trim()

  const grouped = SPACED_US_AMOUNT.test(raw) || SPACED_EU_AMOUNT.test(raw) ? raw.replace(/\s/g, '') : raw

  let parsed: number
  if (PLAIN_AMOUNT.test(grouped)) parsed = Number(grouped)
  else if (US_AMOUNT.test(grouped)) parsed = Number(grouped.replace(/,/g, ''))
  else if (EU_AMOUNT.test(grouped)) parsed = Number(grouped.replace(/\./g, '').replace(',', '.'))
  else return original

  if (!Number.isFinite(parsed)) return original
  return negative ? -Math.abs(parsed) : parsed
}

function normalizeDate(value: string): string {
  const digits = value.trim().match(/^\d{8}/)?.[0] ?? ''
  if (!digits) return value.trim()
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`
}

/**
 * Decode an OFX/QBO statement file. OFX 1.x is usually SGML whose ASCII header
 * declares ENCODING/CHARSET (e.g. `CHARSET:1252` = Windows-1252); OFX 2.x is
 * XML with an encoding in the declaration. Falls back to UTF-8, then
 * Windows-1252, so a file never fails to decode.
 *
 * UTF-16 is decided from the bytes rather than from the declaration. OFX 1.x names it
 * `ENCODING:UNICODE`, and the header itself is then UTF-16 too — read as single bytes it
 * looks like `C\0H\0A\0R\0S\0E\0T`, so the label is unreadable until the bytes are.
 */
export function decodeStatementBuffer(buffer: ArrayBuffer): string {
  const utf16 = utf16Label(buffer)
  if (utf16) return new TextDecoder(utf16, { fatal: false }).decode(buffer)

  // Sniff the header with a never-throwing single-byte decode.
  const head = new TextDecoder('windows-1252').decode(buffer.slice(0, 4096))
  const xml = head.match(/<\?xml[^>]*encoding=["']([^"']+)["']/i)?.[1]
  const sgml = head.match(/^\s*CHARSET\s*:\s*(\S+)/im)?.[1]
  const declared = charsetLabel(xml ?? sgml)

  if (declared) {
    try {
      return new TextDecoder(declared, { fatal: false }).decode(buffer)
    } catch {
      // Unknown label — fall through to sniffing.
    }
  }

  // No usable declaration: accept UTF-8 when valid, else assume Windows-1252.
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer)
  } catch {
    return new TextDecoder('windows-1252', { fatal: false }).decode(buffer)
  }
}

/**
 * Which UTF-16 flavour the bytes are in, if any.
 *
 * The spec's name for UTF-16 is `ENCODING:UNICODE`, so the bytes have to answer this: the
 * header is encoded the same way as the rest of the file. A byte-order mark wins; without
 * one the signature gives the endianness, because it is ASCII with a NUL between letters.
 */
function utf16Label(buffer: ArrayBuffer): 'utf-16le' | 'utf-16be' | undefined {
  const bytes = new Uint8Array(buffer)
  if (bytes.length >= 2) {
    if (bytes[0] === 0xff && bytes[1] === 0xfe) return 'utf-16le'
    if (bytes[0] === 0xfe && bytes[1] === 0xff) return 'utf-16be'
  }
  if (bytes.length >= 4) {
    if (bytes[0] === 0x4f && bytes[1] === 0x00 && bytes[2] === 0x46 && bytes[3] === 0x00) return 'utf-16le'
    if (bytes[0] === 0x00 && bytes[1] === 0x4f && bytes[2] === 0x00 && bytes[3] === 0x46) return 'utf-16be'
  }
  return undefined
}

function charsetLabel(raw: string | undefined): string | undefined {
  if (!raw) return undefined
  const value = raw.trim().toLowerCase()
  if (!value || value === 'none') return undefined
  if (value === '1252' || value === 'cp1252' || value === 'windows-1252') return 'windows-1252'
  if (value === 'utf-8' || value === 'utf8') return 'utf-8'
  if (value === 'usascii' || value === 'ascii') return 'windows-1252'
  // UTF-16 endianness is never taken from the label: the byte check above is authoritative.
  if (value === 'utf-16' || value === 'utf16' || value === 'unicode') return undefined
  return value
}

/**
 * Parse an OFX-family statement file (QBO, QFX or OFX) into transactions.
 *
 * Missing fields degrade rather than fail: an unreadable amount keeps its text, a missing
 * date or type is left empty, and a transaction whose tags are all absent still produces a
 * row. Nothing here throws on a malformed file.
 */
export function parseStatementFile(source: unknown): QboTransaction[] {
  if (typeof source !== 'string') return []
  return extractTransactionBlocks(source).map((block) => ({
    date: normalizeDate(decodeEntities(field(block.text, 'DTPOSTED'))),
    type: decodeEntities(field(block.text, 'TRNTYPE')),
    amount: parseAmount(decodeEntities(field(block.text, 'TRNAMT'))),
    name: decodeEntities(field(block.text, 'NAME') || field(block.text, 'PAYEE')),
    memo: decodeEntities(field(block.text, 'MEMO')),
    transactionId: decodeEntities(field(block.text, 'FITID') || field(block.text, 'CHECKNUM')),
    account: block.account,
  }))
}

/**
 * The statement wrapper's header facts, which the rows themselves do not carry.
 *
 * Kept out of `parseStatementFile` on purpose: that function returns an array and its
 * 26 call-sites read it as one, so this reads the envelope separately and every field is
 * optional because every one of them is something a file can leave out. First occurrence
 * wins, matching how the row parser reads a single statement.
 */
export interface StatementMeta {
  curDef?: string
  ledgerBalance?: number
  startDate?: string
  endDate?: string
}

/** The first `<TAG>value` before the next `<`, which is the shape OFX statements actually take. */
function headerTagValue(text: string, tag: string): string | undefined {
  const match = text.match(new RegExp('<' + tag + '>([^<\\r\\n]+)'))
  return match?.[1]?.trim() || undefined
}

export function parseStatementMeta(source: string): StatementMeta | undefined {
  if (typeof source !== 'string' || !source.trim()) return undefined
  const meta: StatementMeta = {}
  const curDef = headerTagValue(source, 'CURDEF')
  if (curDef) meta.curDef = curDef
  const balance = headerTagValue(source, 'BALAMT')
  if (balance) {
    const amount = parseAmount(balance)
    if (typeof amount === 'number') meta.ledgerBalance = amount
  }
  const start = headerTagValue(source, 'DTSTART')
  if (start) {
    const date = normalizeDate(start)
    if (date) meta.startDate = date
  }
  const end = headerTagValue(source, 'DTEND')
  if (end) {
    const date = normalizeDate(end)
    if (date) meta.endDate = date
  }
  return Object.keys(meta).length ? meta : undefined
}

const INVESTMENT_MARKERS = /<INVSTMTRS\b|<INVTRANLIST\b|<INVACCTFROM\b|<BUYMF\b|<SELLMF\b|<BUYSTOCK\b|<SELLSTOCK\b|<INVBANKTRAN\b/i

/**
 * Whether this is a brokerage statement.
 *
 * Worth knowing because an investment statement keeps its trades in their own aggregates
 * (`BUYMF`, `SELLSTOCK`, …) rather than in `<STMTTRN>`, so a pure one converts to nothing
 * and a mixed one converts to only its cash transactions. The caller uses this to say so
 * instead of leaving the user with an unexplained empty result.
 */
export function isInvestmentStatement(source: unknown): boolean {
  return typeof source === 'string' && INVESTMENT_MARKERS.test(source)
}

/** Alias of {@link parseStatementFile}, kept for existing call sites. */
export const parseQbo = parseStatementFile

/**
 * The columns every statement page writes by default.
 *
 * A page whose source carries different fields passes its own list: a QIF file has a category
 * and no transaction type, and writing a column that is empty on every row helps nobody.
 */
export const DEFAULT_HEADERS: Array<keyof QboTransaction> = ['date', 'type', 'amount', 'name', 'memo', 'transactionId', 'account']

/**
 * What the first row of an exported file says, as opposed to the keys the code reads by.
 *
 * A downloaded file is read by a person before it is read by anything else, and
 * `transactionId` is not what the pages say that column is called. The keys stay what the code
 * passes around; only the file spells them out. The names are the ones the field guides use, and
 * {@link guessMapping} recognises every one of them, so a converted file can be dragged straight
 * back into the CSV to QIF tool.
 */
export const HEADER_LABELS: Record<keyof QboTransaction, string> = {
  date: 'Date',
  type: 'Type',
  amount: 'Amount',
  name: 'Name',
  memo: 'Memo',
  category: 'Category',
  transactionId: 'Transaction ID',
  account: 'Account',
}

/** The header row of an exported file, in the order the columns are written. */
const headerRow = (headers: Array<keyof QboTransaction>) => headers.map((key) => HEADER_LABELS[key] ?? key)

function cell(value: unknown): string {
  const text = String(value ?? '')
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function toCsv(transactions: QboTransaction[], headers: Array<keyof QboTransaction> = DEFAULT_HEADERS): Blob {
  const rows = [headerRow(headers).map(cell).join(','), ...transactions.map((tx) => headers.map((key) => cell(tx[key])).join(','))]
  return new Blob([`\uFEFF${rows.join('\r\n')}\r\n`], { type: 'text/csv;charset=utf-8' })
}

function xmlEscape(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff
  for (const byte of bytes) {
    crc ^= byte
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
  }
  return (crc ^ 0xffffffff) >>> 0
}

function u16(value: number) { return [value & 0xff, (value >>> 8) & 0xff] }
function u32(value: number) { return [value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff] }

function createZip(files: Array<{ name: string; data: Uint8Array }>): Blob {
  const encoder = new TextEncoder()
  const parts: Uint8Array[] = []
  const central: Uint8Array[] = []
  let offset = 0
  for (const file of files) {
    const name = encoder.encode(file.name)
    const crc = crc32(file.data)
    const local = new Uint8Array([
      0x50, 0x4b, 0x03, 0x04, ...u16(20), ...u16(0), ...u16(0), ...u16(0), ...u16(0),
      ...u32(crc), ...u32(file.data.length), ...u32(file.data.length), ...u16(name.length), ...u16(0), ...name,
    ])
    parts.push(local, file.data)
    central.push(new Uint8Array([
      0x50, 0x4b, 0x01, 0x02, ...u16(20), ...u16(20), ...u16(0), ...u16(0), ...u16(0), ...u16(0),
      ...u32(crc), ...u32(file.data.length), ...u32(file.data.length), ...u16(name.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(offset), ...name,
    ]))
    offset += local.length + file.data.length
  }
  const centralBytes = central.reduce((sum, item) => sum + item.length, 0)
  const end = new Uint8Array([0x50, 0x4b, 0x05, 0x06, ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(centralBytes), ...u32(offset), ...u16(0)])
  const all = [...parts, ...central, end]
  const combined = new Uint8Array(all.reduce((sum, item) => sum + item.length, 0))
  let cursor = 0
  for (const item of all) { combined.set(item, cursor); cursor += item.length }
  return new Blob([combined.buffer as ArrayBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
}

export function toXlsx(transactions: QboTransaction[], headers: Array<keyof QboTransaction> = DEFAULT_HEADERS): Blob {
  const rows = [headerRow(headers), ...transactions.map((tx) => headers.map((key) => tx[key]))]
  const sheetRows = rows.map((row, rowIndex) => `<row r="${rowIndex + 1}">${row.map((value, colIndex) => {
    const ref = `${String.fromCharCode(65 + colIndex)}${rowIndex + 1}`
    const isNumber = typeof value === 'number' && Number.isFinite(value)
    return isNumber ? `<c r="${ref}"><v>${value}</v></c>` : `<c r="${ref}" t="inlineStr"><is><t>${xmlEscape(value)}</t></is></c>`
  }).join('')}</row>`).join('')
  const files = [
    { name: '[Content_Types].xml', data: new TextEncoder().encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>') },
    { name: '_rels/.rels', data: new TextEncoder().encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>') },
    { name: 'xl/workbook.xml', data: new TextEncoder().encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Transactions" sheetId="1" r:id="rId1"/></sheets></workbook>') },
    { name: 'xl/_rels/workbook.xml.rels', data: new TextEncoder().encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>') },
    { name: 'xl/worksheets/sheet1.xml', data: new TextEncoder().encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${sheetRows}</sheetData></worksheet>`) },
  ]
  return createZip(files)
}
