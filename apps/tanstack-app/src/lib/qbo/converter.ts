export interface QboTransaction {
  date: string
  type: string
  amount: number | string
  name: string
  memo: string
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

const decodeEntities = (value: string) => value
  .replace(/&amp;/gi, '&')
  .replace(/&lt;/gi, '<')
  .replace(/&gt;/gi, '>')
  .replace(/&quot;/gi, '"')
  .replace(/&#39;|&apos;/gi, "'")
  .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))

/**
 * Split a statement into one string per `<STMTTRN>` record.
 *
 * Deliberately a single pass. The straightforward version — for every transaction, search
 * the rest of the source for its closing tag — is quadratic, and a 50k-row statement spent
 * ten seconds in it inside the browser tab. Every index here only ever moves forward, so
 * the cost stays linear in the size of the file.
 */
function extractTransactionBlocks(source: string): string[] {
  const openPattern = /<STMTTRN\b[^>]*>/gi
  const closePattern = /<\/STMTTRN>/gi
  const starts: number[] = []
  for (let match = openPattern.exec(source); match; match = openPattern.exec(source)) {
    starts.push(match.index)
  }
  if (!starts.length) return []

  const blocks: string[] = []
  let close = closePattern.exec(source)
  for (let index = 0; index < starts.length; index++) {
    const start = starts[index]
    const nextStart = starts[index + 1] ?? -1
    while (close && close.index < start) close = closePattern.exec(source)
    if (close && (nextStart < 0 || close.index < nextStart)) {
      blocks.push(source.slice(start, close.index + close[0].length))
      close = closePattern.exec(source)
    } else {
      blocks.push(source.slice(start, nextStart < 0 ? source.length : nextStart))
    }
  }
  return blocks
}

function parseAmount(value: string): number | string {
  const normalized = value.trim().replace(/^['"]+|['"]+$/g, '').replace(/,/g, '')
  const amount = Number(normalized)
  return Number.isFinite(amount) ? amount : value.trim()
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
 * Known limitation: OFX 1.x `ENCODING:UNICODE` (UTF-16) files are not handled
 * and would be read as single-byte text. A non-standard `CHARSET:UNICODE` is
 * left unmapped on purpose so it falls through to the sniffing fallback.
 */
export function decodeStatementBuffer(buffer: ArrayBuffer): string {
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

function charsetLabel(raw: string | undefined): string | undefined {
  if (!raw) return undefined
  const value = raw.trim().toLowerCase()
  if (!value || value === 'none') return undefined
  if (value === '1252' || value === 'cp1252' || value === 'windows-1252') return 'windows-1252'
  if (value === 'utf-8' || value === 'utf8') return 'utf-8'
  if (value === 'usascii' || value === 'ascii') return 'windows-1252'
  return value
}

/** Parse an OFX-family statement file (QBO, QFX or OFX) into transactions. */
export function parseStatementFile(source: unknown): QboTransaction[] {
  if (typeof source !== 'string') return []
  const blocks = extractTransactionBlocks(source)
  const account = decodeEntities(field(source, 'ACCTID'))
  return blocks.map((block) => ({
    date: normalizeDate(decodeEntities(field(block, 'DTPOSTED'))),
    type: decodeEntities(field(block, 'TRNTYPE')),
    amount: parseAmount(decodeEntities(field(block, 'TRNAMT'))),
    name: decodeEntities(field(block, 'NAME') || field(block, 'PAYEE')),
    memo: decodeEntities(field(block, 'MEMO')),
    transactionId: decodeEntities(field(block, 'FITID') || field(block, 'CHECKNUM')),
    account,
  }))
}

/** Alias of {@link parseStatementFile}, kept for existing call sites. */
export const parseQbo = parseStatementFile

const headers: Array<keyof QboTransaction> = ['date', 'type', 'amount', 'name', 'memo', 'transactionId', 'account']

function cell(value: unknown): string {
  const text = String(value ?? '')
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function toCsv(transactions: QboTransaction[]): Blob {
  const rows = [headers.join(','), ...transactions.map((tx) => headers.map((key) => cell(tx[key])).join(','))]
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

export function toXlsx(transactions: QboTransaction[]): Blob {
  const rows = [headers, ...transactions.map((tx) => headers.map((key) => tx[key]))]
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
