/*
 * toPdf — the statement as a document a person can read, print and file.
 *
 * The other writers produce files for spreadsheets and tools; this one produces a document.
 * So it lays a statement out: a grid-ruled table whose header is built only from facts the
 * file itself carries, one row per transaction listed chronologically, and a running balance
 * computed from the rows when the file states its closing balance.
 *
 * Hand-rolled the way toXlsx hand-rolls its ZIP container: every byte comes from this module,
 * which is what lets a test assert on the artifact directly. Content streams stay uncompressed
 * for the same reason — the text is readable in the bytes.
 *
 * Type is base-14 Helvetica with WinAnsiEncoding. That covers Latin-1 exactly; anything beyond
 * it is replaced with '?' and the page says so in words. A CP1252-encoded QBO cannot carry
 * anything further anyway, which was verified against real files.
 *
 * Layout rules the live tests bought the hard way (2026-10-04):
 *  - Column order never changes: a print statement's columns are the file's DEFAULT_HEADERS
 *    order, and only Name/Memo are allowed to wrap.
 *  - Atomic columns (dates, amounts, ids, account, balance) are sized by their longest single
 *    piece and are never scaled below that; a long payee takes room from the wrapping columns,
 *    never from a date.
 *  - Labels wrap like cells, and the header row is as tall as the tallest label needs.
 *
 * Nothing here may run on a server: this runs in the browser tab like every converter, and
 * the bytes must stay free of Node APIs.
 */

import { DEFAULT_HEADERS, HEADER_LABELS, type QboTransaction, type StatementMeta } from './converter'
import { toNumericAmount } from './qif'

const PAGE_W = 612
const PAGE_H = 792
const MARGIN = 54
const TITLE_SIZE = 13
const SMALL_SIZE = 9
const BODY_SIZE = 8
const LEAD = 11.5
/** Average Helvetica advance width at 8 pt — sizes columns from text length. An approximation:
 *  a column packed with wide capitals can outgrow it, which is what the visual artifact check
 *  is for; the number is never trusted to hold a page together. */
const CHAR_W = 4.45
const FOOTER_Y = 30
const TABLE_TOP = 676
/** A column never draws closer to its rule than this, on both sides. */
const CELL_PAD = 5
const BALANCE_LABEL = 'Running balance'
const GRID_GRAY = 0.8
const GRID_WIDTH = 0.6

/** The bytes the base-14 fonts can draw. Latin-1 passes; the rest degrades to '?', never warps. */
const CP1252_SPECIALS: Record<string, number> = {
  '\u20ac': 0x80, '\u201a': 0x82, '\u0192': 0x83, '\u201e': 0x84, '\u2026': 0x85,
  '\u0086': 0x86, '\u0087': 0x87, '\u02c6': 0x88, '\u2030': 0x89, '\u0160': 0x8a,
  '\u2039': 0x8b, '\u0152': 0x8c, '\u008d': 0x8d, '\u017d': 0x8e, '\u008f': 0x8f,
  '\u0090': 0x90, '\u2018': 0x91, '\u2019': 0x92, '\u201c': 0x93, '\u201d': 0x94,
  '\u2022': 0x95, '\u2013': 0x96, '\u2014': 0x97, '\u02dc': 0x98, '\u2122': 0x99,
  '\u0161': 0x9a, '\u203a': 0x9b, '\u0153': 0x9c, '\u009d': 0x9d, '\u017e': 0x9e,
  '\u0178': 0x9f,
}

/**
 * Both halves of showing text inside a PDF content stream: escape the literal-string
 * delimiters (`\`, `(`, `)`) and then map every character to the byte WinAnsi will draw,
 * returned as a string of chars ≤ 0xFF that latin1() turns into bytes.
 */
function pdfString(text: string): string {
  let out = ''
  for (const ch of text) {
    if (ch === '\\' || ch === '(' || ch === ')') out += '\\' + ch
    else if (ch === '\t' || ch === '\n' || ch === '\r' || ch.codePointAt(0)! < 0x20) out += ' '
    else if (CP1252_SPECIALS[ch] != null) out += String.fromCharCode(CP1252_SPECIALS[ch])
    else if (ch.codePointAt(0)! <= 0xff) out += ch
    else out += '?'
  }
  return out
}

/** Bytes of a PDF structural string — every character in it came from pdfString or ASCII here. */
function latin1(text: string): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(text.length)
  for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i) & 0xff
  return bytes
}

const round2 = (n: number): number => Math.round(n * 100) / 100

const money = (n: number): string => (n < 0 ? '-' : '') + Math.abs(n).toFixed(2)

interface LayoutColumn {
  key: keyof QboTransaction | 'balance'
  label: string
  width: number
  x: number
}

const valueOf = (row: QboTransaction, key: keyof QboTransaction): string => {
  const value = row[key]
  return value == null ? '' : String(value)
}

/** Greedy wrap on spaces, hard-breaking any single word wider than its column. The epsilon
 *  keeps a boundary case on the right side of the floor: a column sized by a 13-character
 *  token lands on per = 12.999999999998, and without the epsilon the token wraps raw. */
function wrap(text: string, width: number): string[] {
  const per = Math.max(1, Math.floor((width - CELL_PAD * 2) / CHAR_W + 1e-4))
  if (text.length <= per) return [text]
  const out: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (word.length > per) {
      if (line) { out.push(line); line = '' }
      for (let k = 0; k < word.length; k += per) out.push(word.slice(k, k + per))
      continue
    }
    if (!line) line = word
    else if (line.length + 1 + word.length <= per) line += ' ' + word
    else { out.push(line); line = word }
  }
  if (line) out.push(line)
  return out.length ? out : ['']
}

/** The widest single word — the width a column that cannot wrap has to be. */
const longestWord = (text: string): number => Math.max(1, ...text.split(' ').map((tok) => tok.length))

export function toPdf(
  transactions: QboTransaction[],
  headers: Array<keyof QboTransaction> = DEFAULT_HEADERS,
  meta?: StatementMeta,
): Blob {
  // Chronological: a running balance only means something oldest first. Stable on ties, and a
  // row without a date (a rare degenerate) leads the list rather than inventing one.
  const ordered = transactions
    .map((row, index) => ({ row, index }))
    .sort((a, b) => (a.row.date < b.row.date ? -1 : a.row.date > b.row.date ? 1 : a.index - b.index))
    .map(({ row }) => row)

  // The balance chain: opening = closing minus every numeric amount, then running down the
  // rows. A row whose amount is not a number blanks the chain from there on — a printed
  // statement must not show balances that silently skip lines they cannot account for.
  const amounts = ordered.map((row) => toNumericAmount(row.amount))
  const hasBalance = meta?.ledgerBalance != null && amounts.some((a) => a != null)
  const closing = hasBalance ? (meta.ledgerBalance as number) : null
  const opening = hasBalance
    ? round2(closing! - amounts.reduce<number>((acc, a) => acc + (a ?? 0), 0))
    : null
  let prev: number | null = opening
  const balances = ordered.map((_, i) => {
    const current = amounts[i] ?? null
    const value = prev === null || current === null ? null : round2(prev + current)
    prev = value
    return value
  })

  // Columns keep the file's own order — date, type, amount, name, memo, id, account, balance.
  // Account drops when no row names one; the balance column appears only when the wrapper
  // stated a balance for the chain to hang from.
  const showAccount = ordered.some((row) => row.account)
  const keys = headers.filter((key) => key !== 'account' || showAccount)
  const columns: LayoutColumn[] = keys.map((key) => ({ key, label: HEADER_LABELS[key] ?? String(key), width: 0, x: 0 }))
  if (hasBalance) columns.push({ key: 'balance', label: BALANCE_LABEL, width: 0, x: 0 })

  // Widths: atomic columns need their widest word, whole, unscaled — measured once across
  // the label's tokens and the cells' tokens, with one pad pair added. Name and memo are
  // the flexible pair: they can wrap, so they share what the atoms leave, in proportion to
  // how much text each column carries.
  const usable = PAGE_W - MARGIN * 2
  const flexKeys = new Set(['name', 'memo'])
  const flexWeights: Record<string, number> = {}
  let atomicTotal = 0
  for (const col of columns) {
    if (flexKeys.has(String(col.key))) {
      flexWeights[String(col.key)] = ordered.reduce(
        (max, row) => Math.max(max, Math.min(valueOf(row, col.key as keyof QboTransaction).length, 42)),
        col.label.length,
      )
      continue
    }
    const tokenMax = ordered.reduce((max, row, i) => {
      const text = col.key === 'balance'
        ? (balances[i] == null ? '' : money(balances[i] as number))
        : valueOf(row, col.key as keyof QboTransaction)
      return Math.max(max, longestWord(text))
    }, longestWord(col.label))
    col.width = Math.min(168, Math.max(46, tokenMax * CHAR_W + CELL_PAD * 2))
    atomicTotal += col.width
  }

  if (atomicTotal > usable) {
    // A pathological file — even the atoms cannot fit. Scale the atoms, because there is no
    // page for an unwrapped date; the flexible columns get whatever the atoms leave, floor 40.
    const scale = usable / atomicTotal
    for (const col of columns) if (!flexKeys.has(String(col.key))) col.width *= scale
    atomicTotal = usable
  }
  const remaining = Math.max(0, usable - atomicTotal)
  const weightSum = flexKeys.size ? Object.values(flexWeights).reduce((a, b) => a + b, 0) : 0
  for (const col of columns) {
    if (!flexKeys.has(String(col.key))) continue
    const weight = flexWeights[String(col.key)] ?? 0
    col.width = weightSum ? Math.max(40, (remaining * weight) / weightSum) : 40
  }
  let cursor = MARGIN
  for (const col of columns) { col.x = cursor; cursor += col.width }

  // Wrap once: labels first (they decide the header row's height), then every cell.
  const labelLines = columns.map((col) => wrap(col.label, col.width))
  const headerLines = Math.max(1, ...labelLines.map((lines) => lines.length))
  const tableRows = ordered.map((row, i) =>
    columns.map((col) => {
      const text = col.key === 'balance'
        ? (balances[i] == null ? '' : money(balances[i] as number))
        : valueOf(row, col.key as keyof QboTransaction)
      return wrap(text, col.width)
    }),
  )
  const rowHeights = tableRows.map((cells) => Math.max(1, ...cells.map((lines) => lines.length)))

  // The first data row sits under a header tall enough for its labels; every page repeats it.
  const firstBaseline = TABLE_TOP - headerLines * LEAD - 4
  const pageBlockTop = firstBaseline
  const pageBottom = MARGIN + LEAD

  // Whole wrapped rows per page: a row never splits across a page break. Header block and
  // the column labels repeat on every page.
  const pages: number[][] = [[]]
  let vCursor = pageBlockTop
  for (let i = 0; i < ordered.length; i++) {
    const height = rowHeights[i] * LEAD + 3
    if (vCursor - height < pageBottom && pages[pages.length - 1].length > 0) {
      pages.push([])
      vCursor = pageBlockTop
    }
    pages[pages.length - 1].push(i)
    vCursor -= height
  }
  const totalPages = Math.max(1, pages.length)

  // Header block: only facts the file itself carries. No account, no period, no balance —
  // no line invented to fill the space.
  const accountName = ordered.map((row) => row.account).find(Boolean)
  const period = meta?.startDate && meta?.endDate ? `${meta.startDate} to ${meta.endDate}` : ''
  const identity = [accountName ? `Account ${accountName}` : '', period ? `Period ${period}` : ''].filter(Boolean).join('   ')
  const counts = `${ordered.length} transaction${ordered.length === 1 ? '' : 's'}`
  const countLine = closing == null ? counts : `${counts}  -  Closing balance ${meta?.curDef ?? ''} ${money(closing)}`.replace(/\s+/g, ' ')

  const streamFor = (page: number): string => {
    const rowsOnPage = pages[page] ?? []
    const parts: string[] = []

    // The grid, drawn before any text so every rule sits under the words. Two strokes per
    // page: one path of horizontals (the table's top, a rule under the header, one rule under
    // every row) and one path of verticals (each column edge plus the table's right edge).
    const tableW = columns.reduce((sum, col) => sum + col.width, 0)
    const tableRight = MARGIN + tableW
    const hEdges: number[] = [TABLE_TOP + 8, TABLE_TOP - (headerLines - 1) * LEAD - 8]
    let yWalk = firstBaseline
    for (const i of rowsOnPage) {
      hEdges.push(yWalk - (rowHeights[i] - 1) * LEAD - 8)
      yWalk -= rowHeights[i] * LEAD + 3
    }
    const gridTop = TABLE_TOP + 8
    const gridBottom = hEdges[hEdges.length - 1]
    const vEdges = [MARGIN, ...columns.slice(0, -1).map((col) => col.x + col.width), tableRight]
    const hPath = hEdges
      .filter((y) => y <= gridTop && y >= Math.min(gridBottom, MARGIN))
      .map((y) => `${Math.round(MARGIN)} ${Math.round(y)} m ${Math.round(tableRight)} ${Math.round(y)} l`)
      .join('\n')
    const vPath = vEdges.map((x) => `${Math.round(x)} ${Math.round(gridTop)} m ${Math.round(x)} ${Math.round(gridBottom)} l`).join('\n')
    parts.push(`q ${GRID_GRAY} G ${GRID_WIDTH} w\n${hPath}\nS\nQ`)
    parts.push(`q ${GRID_GRAY} G ${GRID_WIDTH} w\n${vPath}\nS\nQ`)

    parts.push(`BT /F2 ${TITLE_SIZE} Tf ${MARGIN} ${PAGE_H - MARGIN - 8} Td (${pdfString('Statement')}) Tj ET`)
    for (const [offset, extra] of [identity, countLine].filter(Boolean).entries()) {
      parts.push(`BT /F1 ${SMALL_SIZE} Tf ${MARGIN} ${PAGE_H - MARGIN - 26 - offset * 14} Td (${pdfString(extra)}) Tj ET`)
    }

    // Header labels, wrapped, top line down.
    for (const [ci, lines] of labelLines.entries()) {
      for (const [li, line] of lines.entries()) {
        if (line) {
          const x = Math.round(columns[ci].x)
          const y = Math.round(TABLE_TOP - li * LEAD)
          parts.push(`BT /F2 ${BODY_SIZE} Tf ${x} ${y} Td (${pdfString(line)}) Tj ET`)
        }
      }
    }

    let y = firstBaseline
    for (const i of rowsOnPage) {
      for (const [ci, lines] of tableRows[i].entries()) {
        for (const [li, line] of lines.entries()) {
          if (line) {
            const x = Math.round(columns[ci].x)
            const ty = Math.round(y - li * LEAD)
            parts.push(`BT /F1 ${BODY_SIZE} Tf ${x} ${ty} Td (${pdfString(line)}) Tj ET`)
          }
        }
      }
      y -= rowHeights[i] * LEAD + 3
    }

    const label = `Page ${page + 1} of ${totalPages}`
    const centered = Math.round(PAGE_W / 2 - (label.length * CHAR_W) / 2)
    parts.push(`BT /F1 ${BODY_SIZE} Tf ${centered} ${FOOTER_Y} Td (${pdfString(label)}) Tj ET`)
    return parts.join('\n')
  }

  // ---- the file itself, with real byte offsets into an xref table ----
  const chunks: BlobPart[] = []
  let position = 0
  const offsets: number[] = [0]
  const push = (data: string | Uint8Array<ArrayBuffer>): void => {
    const bytes = typeof data === 'string' ? latin1(data) : data
    chunks.push(bytes)
    position += bytes.length
  }
  const beginObj = (num: number): void => {
    offsets[num] = position
    push(`${num} 0 obj\n`)
  }

  push('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n')
  beginObj(1)
  push('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
  beginObj(2)
  const kidRefs = pages.map((_, n) => `${5 + n * 2 + 1} 0 R`).join(' ')
  push(`<< /Type /Pages /Kids [${kidRefs}] /Count ${totalPages} >>\nendobj\n`)
  beginObj(3)
  push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n')
  beginObj(4)
  push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n')
  for (let n = 0; n < totalPages; n++) {
    const contentNum = 5 + n * 2
    const stream = streamFor(n)
    const streamBytes = latin1(stream)
    beginObj(contentNum)
    push(`<< /Length ${streamBytes.length} >>\nstream\n`)
    push(streamBytes)
    push('\nendstream\nendobj\n')
    beginObj(contentNum + 1)
    push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`)
  }
  const xrefPosition = position
  const count = 5 + totalPages * 2
  const entries = offsets.slice(1, count).map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')
  push(`xref\n0 ${count}\n0000000000 65535 f \n${entries}trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xrefPosition}\n%%EOF\n`)

  return new Blob(chunks, { type: 'application/pdf' })
}
