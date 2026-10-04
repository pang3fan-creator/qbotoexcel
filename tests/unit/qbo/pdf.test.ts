import { describe, expect, it } from 'vitest'
import { DEFAULT_HEADERS, decodeStatementBuffer, parseStatementFile, parseStatementMeta, toCsv } from '../../../apps/tanstack-app/src/lib/qbo/converter'
import { toPdf } from '../../../apps/tanstack-app/src/lib/qbo/pdf'

/**
 * toPdf hand-builds the artifact byte by byte, so the tests read the bytes: the xref offsets
 * are checked against where the table actually sits, the text is found uncompressed in the
 * streams (that is why the writer does not compress), and page counts are read from the
 * document the way a reader sees them, "Page 1 of N" agreeing with "Page N of N".
 */
async function pdfText(blob: Blob): Promise<{ text: string; bytes: Uint8Array }> {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  // Latin-1, not UTF-8: the artifact's strings came from pdfString, which never emits > 0xFF.
  let text = ''
  for (const b of bytes) text += String.fromCharCode(b)
  return { text, bytes }
}

const statement = [
  'OFXHEADER:100', 'DATA:OFXSGML', 'VERSION:102', 'ENCODING:1252', '',
  '<OFX>', '<SIGNONMSGSRSV1><SONRS><STATUS><CODE>0<SEVERITY>INFO', '</SONRS>',
  '<BANKMSGSRSV1><STMTTRNRS>',
  '<STMTRS><CURDEF>USD<BANKACCTFROM><BANKID>889999<ACCTID>Checking-1234<BACCTTYPE>CHECKING',
  '<BANKTRANLIST>', '<DTSTART>20260801<DTEND>20260831',
  '<STMTTRN>', '<TRNTYPE>DEBIT', '<DTPOSTED>20260821', '<TRNAMT>-42.50', '<FITID>T2', '<NAME>Omega Withdrawal', '<MEMO>Late in the month',
  '<STMTTRN>', '<TRNTYPE>CREDIT', '<DTPOSTED>20260801', '<TRNAMT>50.00', '<FITID>T1', '<NAME>Alpha Deposit', '<MEMO>First',
  '<STMTTRN>', '<TRNTYPE>CHECK', '<DTPOSTED>20260809', '<TRNAMT>177.25', '<FITID>T3', '<NAME>Cash (USD)', '<MEMO>Check 1201',
  '</BANKTRANLIST>', '<LEDGERBAL><BALAMT>100.00<DTASOF>20260831',
  '</STMTRS></STMTTRNRS></BANKMSGSRSV1></OFX>',
].join('\r\n')

const manyTransactions = Array.from({ length: 120 }, (_, i) => {
  const isDebit = i % 2 === 1
  return {
    date: `2026-${String(1 + (i % 12)).padStart(2, '0')}-${String(1 + (i % 28)).padStart(2, '0')}`,
    type: isDebit ? 'DEBIT' : 'CREDIT',
    // Sign follows type: no more CREDIT with a negative amount, a self-contradicting demo row.
    amount: `${isDebit ? '-' : ''}${10 + i}.25`,
    name: `Payee ${i}`,
    memo: '',
    transactionId: `F${i}`,
    account: 'Checking-1234',
  }
})

describe('parseStatementMeta', () => {
  it("reads the statement wrapper's own facts", () => {
    expect(parseStatementMeta(statement)).toEqual({
      curDef: 'USD',
      ledgerBalance: 100,
      startDate: '2026-08-01',
      endDate: '2026-08-31',
    })
  })

  it('leaves the meta out entirely when the wrapper names no facts', () => {
    expect(parseStatementMeta('<OFX><STMTTRN><TRNAMT>1.00</TRNAMT></STMTTRN></OFX>')).toBeUndefined()
  })
})

describe('toPdf structure', () => {
  it('is a PDF with an xref whose offsets point where the table says', async () => {
    const blob = toPdf(parseStatementFile(statement), DEFAULT_HEADERS, parseStatementMeta(statement))
    const { text } = await pdfText(blob)

    expect(text.startsWith('%PDF-1.4')).toBe(true)
    expect(text).toContain('/Type /Catalog')
    expect(text).toContain('/MediaBox [0 0 612 792]')
    expect(text).toContain('/BaseFont /Helvetica-Bold')
    expect(text).toContain('/Encoding /WinAnsiEncoding')

    const start = Number(text.match(/startxref\n(\d+)/)?.[1])
    expect(text.slice(start, start + 4)).toBe('xref')

    // The truth test that leg work skipped once: every declared offset must point at the very
    // object it claims. A misplaced entry is invisible to `file` and every viewer (they scan),
    // and pypdf with strict=True rejects it — but a fresh parse of the table right here sees it.
    const table = text.slice(start).match(/^xref\n0 (\d+)\n/)
    expect(table).toBeTruthy()
    const entryCount = Number(table![1])
    expect(Number(text.match(/\/Size (\d+)/)?.[1])).toBe(entryCount)
    const entryLines = text.slice(start + table![0].length).split('\n')
    expect(entryLines[0]).toBe('0000000000 65535 f ')
    for (let n = 1; n < entryCount; n++) {
      expect(entryLines[n]).toMatch(/^\d{10} 00000 n $/)
      const offset = Number(entryLines[n].slice(0, 10))
      expect(text.slice(offset, offset + String(n).length + 6)).toBe(`${n} 0 obj`)
    }
  })

  it('carries the statement header block and leaves lines out when the file does not supply them', async () => {
    const withFacts = await pdfText(toPdf(parseStatementFile(statement), DEFAULT_HEADERS, parseStatementMeta(statement)))
    const { text } = withFacts
    expect(text).toContain('(Statement)')
    expect(text).toContain('Account Checking-1234')
    expect(text).toContain('Period 2026-08-01 to 2026-08-31')
    expect(text).toContain('Closing balance USD 100.00')

    const bare = (await pdfText(toPdf(parseStatementFile(statement)))).text
    expect(bare).toContain('(Statement)')
    expect(bare).toContain('transactions')
    expect(bare).not.toContain('Closing balance')
    expect(bare).not.toContain('Period')
  })

  it('lists rows oldest first, whatever order the file used', async () => {
    const { text } = await pdfText(toPdf(parseStatementFile(statement), DEFAULT_HEADERS, parseStatementMeta(statement)))
    // Order is proven by the date cells' draw order, not by contiguous payee names: once the
    // balance column squeezes the table, 'Omega Withdrawal' wraps to two lines, and a wrapped
    // name correctly never appears as one string.
    expect(text.indexOf('(2026-08-01)')).toBeGreaterThan(-1)
    expect(text.indexOf('(2026-08-21)')).toBeGreaterThan(-1)
    expect(text.indexOf('(2026-08-01)')).toBeLessThan(text.indexOf('(2026-08-21)'))
  })

  it('keeps Latin-1 characters whole and replaces what the base font cannot draw', async () => {
    const rows = [
      { date: '2026-08-01', type: 'DEBIT', amount: '1.00', name: 'Caf\u00e9 M\u00fcller', memo: '', transactionId: 'A1', account: '' },
      { date: '2026-08-02', type: 'DEBIT', amount: '2.00', name: '\u4e2d\u6587\u6237\u540d', memo: '', transactionId: 'A2', account: '' },
      { date: '2026-08-03', type: 'DEBIT', amount: '3.00', name: 'Cash (USD)', memo: '', transactionId: 'A3', account: '' },
    ]
    const { text, bytes } = await pdfText(toPdf(rows))
    // é and ü survive as their Latin-1 bytes.
    expect(text).toContain('Caf\xe9 M\xfcller')
    // The CJK name cannot be drawn by Helvetica: '?' replaces it, no accidental bytes remain.
    expect(text).toContain('?')
    const utf8OfChinese = [0xe4, 0xb8, 0xad]
    expect(bytes.some((_, i) => bytes[i] === utf8OfChinese[0] && bytes[i + 1] === utf8OfChinese[1] && bytes[i + 2] === utf8OfChinese[2])).toBe(false)
    // Parentheses in real payee text are escaped, not eaten or left to break the stream.
    expect(text).toContain('\\(USD\\)')
  })

  it('draws the running balance column only when the file states a closing balance', async () => {
    const { text } = await pdfText(toPdf(parseStatementFile(statement), DEFAULT_HEADERS, parseStatementMeta(statement)))
    // Chronological: +50.00, +177.25, -42.50. Opening = 100.00 - 184.75 = -84.75, so the
    // chain runs -34.75, then 142.50, then lands exactly on the closing 100.00. The column's
    // label may wrap ('Running' / 'balance' on two lines in a narrow column), so the test
    // reads the drawn tokens, not the label as one string.
    expect(text).toContain('(Running)')
    expect(text).toContain('(balance)')
    expect(text).toContain('-34.75')
    expect(text).toContain('142.50')
    expect(text).toContain('100.00')
  })

  it('omits the balance column and the account column when their data is absent', async () => {
    const rows = [
      { date: '2026-08-01', type: 'DEBIT', amount: '1.00', name: 'One', memo: '', transactionId: 'A1', account: '' },
      { date: '2026-08-02', type: 'DEBIT', amount: '2.00', name: 'Two', memo: '', transactionId: 'A2', account: '' },
    ]
    const { text } = await pdfText(toPdf(rows))
    expect(text).not.toContain('Running balance')
    expect(text).not.toContain('(Account ')
  })

  it('paginates a long statement, and the page count agrees with itself', async () => {
    const { text } = await pdfText(toPdf(manyTransactions))
    const total = Number(text.match(/Page 1 of (\d+)/)?.[1])
    expect(total).toBeGreaterThanOrEqual(2)
    expect(text).toContain(`Page ${total} of ${total}`)
    const pages = Array.from(text.matchAll(/\/Type \/Page \/Parent/g)).length
    expect(pages).toBe(total)
  })
})

/**
 * Byte checks above prove the file parses; this produces an artifact a human can open, only
 * when the environment asks for it, so a routine test run never writes files.
 */
describe.skipIf(process.env.PDF_ARTIFACT !== '1')('artifact export', () => {
  it('writes a printable statement artifact to gitignore/testfile', async () => {
    // The owner's convention (2026-10-04): every test file lives in gitignore/testfile, so
    // this project's fixtures and generated artifacts stay inside the project and out of /tmp.
    const fs = await import('node:fs')
    fs.mkdirSync('gitignore/testfile', { recursive: true })
    const rows = manyTransactions.slice(0, 47)
    const meta = { curDef: 'USD', ledgerBalance: 8234.61, startDate: '2026-01-01', endDate: '2026-12-31' }
    const blob = toPdf(rows, DEFAULT_HEADERS, meta)
    fs.writeFileSync('gitignore/testfile/QBOtoExcel-statement.pdf', Buffer.from(await blob.arrayBuffer()))
    expect(fs.statSync('gitignore/testfile/QBOtoExcel-statement.pdf').size).toBeGreaterThan(2000)
  })
})

describe('the true file path: bytes -> decode -> parse -> write', () => {
  /**
   * The live page reached this path with a real file and produced "MÃ¼ller" for a cp1252
   * file whose bytes were verified correct (0xfc). Every earlier test had handed JS strings
   * straight to the parser, so the decode step was the one layer nothing had ever covered.
   */
  const latin1 = (s: string): Uint8Array => Uint8Array.from([...s].map(ch => ch.charCodeAt(0) & 0xff))

  it('keeps ü and é intact from a cp1252-declared file all the way into the PDF', async () => {
    const qbo = [
      'OFXHEADER:100', 'DATA:OFXSGML', 'VERSION:102', 'ENCODING:USASCII', 'CHARSET:1252', '',
      '<OFX>', '<STMTTRN>', '<TRNTYPE>DEBIT', '<DTPOSTED>20260801', '<TRNAMT>-12.50',
      '<FITID>A1', '<NAME>Client Müller', '<MEMO>Café run', '</STMTTRN>', '</OFX>', '',
    ].join('\r\n')
    const decoded = decodeStatementBuffer(latin1(qbo).buffer)
    const rows = parseStatementFile(decoded)
    expect(rows[0].name).toBe('Client Müller')
    expect(rows[0].memo).toBe('Café run')

    const { bytes } = await pdfText(toPdf(rows))
    // The drawn glyphs must read Müller, not the Ã¼ double-decode.
    expect(bytes.includes(0xfc)).toBe(true)
    expect(bytes.includes(0xe9)).toBe(true)
    // The exact damage seen on the live page: 0xc3 0xbc is UTF-8's encoding of ü, which
    // arrives in the artifact only when a string was double-transcoded before writing.
    let double = false
    for (let i = 0; i < bytes.length - 1; i++) if (bytes[i] === 0xc3 && bytes[i + 1] === 0xbc) double = true
    expect(double).toBe(false)
  })
})

describe('grid and atom columns', () => {
  /** The shape the owner's live test exposed: one very long payee took no column but its own. */
  const cramped = [
    { date: '2026-08-01', type: 'CREDIT', amount: '2500.00', name: 'Client Müller', memo: 'Opening deposit', transactionId: 'P01', account: 'Checking-4321' },
    { date: '2026-08-05', type: 'DEBIT', amount: '-42.50', name: 'A Really Long Payee Name That Should Wrap Across Multiple Lines', memo: 'Printer paper', transactionId: 'P02', account: 'Checking-4321' },
    { date: '2026-08-09', type: 'DEBIT', amount: '-155.25', name: 'Utilities (City Water & Power)', memo: 'Check 1201', transactionId: 'P03', account: 'Checking-4321' },
  ]

  it('never wraps an atom: dates, amounts, ids and the account stay whole beside a long payee', async () => {
    const { text } = await pdfText(toPdf(cramped, DEFAULT_HEADERS, { curDef: 'USD', ledgerBalance: 2302.25, startDate: '2026-08-01', endDate: '2026-08-31' }))
    const tokens = ['(2026-08-01)', '(2026-08-05)', '(2026-08-09)', '(2500.00)', '(-42.50)', '(-155.25)', '(P01)', '(P02)', '(P03)', '(Checking-4321)']
    // One report lists every gap at once, so a single run tells the whole story.
    const missing = tokens.filter((token) => !text.includes(token))
    expect(missing).toEqual([])
    // And the damage the live page showed must not reappear in any shape.
    expect(text).not.toMatch(/\(2026-08-\)/)
    expect(text).not.toMatch(/\(Checking-4\)/)
  })

  it('strokes a grid: one path for the row rules, one for the column edges', async () => {
    const { text } = await pdfText(toPdf(cramped))
    expect(text).toContain('0.8 G 0.6 w') // the grid's stroke colour and width
    // Two paths × a move per boundary: rows + top/header rule, and every column edge.
    const moves = text.match(/[^ \n] m\b/g)?.length ?? 0
    expect(moves).toBeGreaterThanOrEqual(10)
  })
})
