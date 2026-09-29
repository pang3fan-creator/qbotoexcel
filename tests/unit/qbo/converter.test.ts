import { describe, expect, it } from 'vitest'
import { parseQbo, decodeStatementBuffer, parseStatementFile, toCsv, toXlsx } from '../../../apps/tanstack-app/src/lib/qbo/converter'
import { guessMapping } from '../../../apps/tanstack-app/src/lib/qbo/csv'
import { qifHeaders } from '../../../apps/tanstack-app/src/lib/qbo/qif'

const sample = `<OFX><BANKACCTFROM><ACCTID>123</ACCTID></BANKACCTFROM><STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20260102</DTPOSTED><TRNAMT>-12.50</TRNAMT><FITID>A1</FITID><NAME>Coffee</NAME><MEMO>Morning</MEMO></STMTTRN></OFX>`
const sgmlSample = `OFXHEADER:100\nDATA:OFXSGML\n<OFX><BANKACCTFROM><ACCTID>123\n</BANKACCTFROM><STMTTRN><TRNTYPE>DEBIT\n<DTPOSTED>20260102120000[0:GMT]\n<TRNAMT>\"1,234.56\"\n<FITID>A2\n<NAME>Market\n<MEMO>Groceries\n<STMTTRN><TRNTYPE>CREDIT\n<DTPOSTED>20260103\n<TRNAMT>25.00\n<FITID>A3\n<NAME>Refund\n</BANKTRANLIST></OFX>`
const mixedSample = `<OFX><STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20260101</DTPOSTED><TRNAMT>-1.00</TRNAMT><FITID>M1</FITID><NAME>One</NAME><STMTTRN><TRNTYPE>CREDIT\n<DTPOSTED>20260102\n<TRNAMT>2.00\n<FITID>M2\n<NAME>Two\n</BANKTRANLIST></OFX>`

describe('QBO converter', () => {
  it('parses common QBO transactions', () => {
    expect(parseQbo(sample)).toEqual([{ date: '2026-01-02', type: 'DEBIT', amount: -12.5, name: 'Coffee', memo: 'Morning', transactionId: 'A1', account: '123' }])
  })

  it('parses SGML QBO and quoted amounts', () => {
    expect(parseQbo(sgmlSample)).toEqual([
      { date: '2026-01-02', type: 'DEBIT', amount: 1234.56, name: 'Market', memo: 'Groceries', transactionId: 'A2', account: '123' },
      { date: '2026-01-03', type: 'CREDIT', amount: 25, name: 'Refund', memo: '', transactionId: 'A3', account: '123' },
    ])
  })

  it('keeps both transactions in mixed closed and SGML files', () => {
    expect(parseQbo(mixedSample)).toHaveLength(2)
    expect(parseQbo(mixedSample).map((transaction) => transaction.transactionId)).toEqual(['M1', 'M2'])
  })

  it('returns no transactions for non-string input', () => {
    expect(parseQbo(null)).toEqual([])
  })

  it('exports CSV and XLSX blobs', () => {
    const transactions = parseQbo(sample)
    expect(toCsv(transactions).size).toBeGreaterThan(0)
    expect(toXlsx(transactions).size).toBeGreaterThan(0)
  })
})

describe('exported header row', () => {
  const rows = parseQbo(sample)

  it('names the columns the way the pages do', async () => {
    const csv = await toCsv(rows).text()
    expect(csv.replace(/^\uFEFF/, '').split('\r\n')[0]).toBe('Date,Type,Amount,Name,Memo,Transaction ID,Account')
  })

  it('writes the same names into the workbook', async () => {
    // The workbook is a stored, uncompressed zip, so its sheet XML reads as plain text.
    const sheet = await toXlsx(rows).text()
    for (const label of ['Date', 'Type', 'Amount', 'Name', 'Memo', 'Transaction ID', 'Account']) {
      expect(sheet).toContain(`<t>${label}</t>`)
    }
  })

  it('names the QIF columns the way that page says it does', async () => {
    const csv = await toCsv(rows, qifHeaders([{ ...rows[0], account: 'Checking' }])).text()
    expect(csv.replace(/^\uFEFF/, '').split('\r\n')[0]).toBe('Date,Amount,Name,Memo,Category,Transaction ID,Account')
  })

  it('writes names the CSV to QIF matcher still recognises', () => {
    const labels = ['Date', 'Type', 'Amount', 'Name', 'Memo', 'Category', 'Transaction ID', 'Account']
    expect(guessMapping(labels)).toMatchObject({ date: 0, amount: 2, name: 3, memo: 4, category: 5, transactionId: 6, account: 7 })
  })
})

describe('OFX support', () => {
  const ofxXml = `<?xml version="1.0" encoding="UTF-8"?><OFX><BANKACCTFROM><ACCTID>456</ACCTID></BANKACCTFROM><STMTTRN><TRNTYPE>DEBIT</TRNTYPE><DTPOSTED>20260201</DTPOSTED><TRNAMT>-9.99</TRNAMT><FITID>OFX1</FITID><NAME>Bookstore</NAME></STMTTRN></OFX>`
  const ofxSgml = 'OFXHEADER:100\nDATA:OFXSGML\nVERSION:102\nSECURITY:NONE\nENCODING:USASCII\nCHARSET:1252\nCOMPRESSION:NONE\nOLDFILEUID:NONE\nNEWFILEUID:NONE\n\n<OFX><BANKACCTFROM><ACCTID>789\n</BANKACCTFROM><STMTTRN><TRNTYPE>DEBIT\n<DTPOSTED>20260202120000[0:GMT]\n<TRNAMT>-15.00\n<FITID>OFX2\n<NAME>Cafe Central\n<MEMO>Lunch\n</BANKTRANLIST></OFX>'

  function windows1252Buffer(text: string): ArrayBuffer {
    return Uint8Array.from([...text].map((char) => char.charCodeAt(0) & 0xff)).buffer as ArrayBuffer
  }

  it('parses OFX 2.x XML statements', () => {
    expect(parseStatementFile(ofxXml)).toEqual([
      { date: '2026-02-01', type: 'DEBIT', amount: -9.99, name: 'Bookstore', memo: '', transactionId: 'OFX1', account: '456' },
    ])
  })

  it('parses OFX 1.x SGML statements with an OFX header', () => {
    const parsed = parseStatementFile(ofxSgml)
    expect(parsed).toHaveLength(1)
    expect(parsed[0]).toMatchObject({ date: '2026-02-02', type: 'DEBIT', amount: -15, name: 'Cafe Central', transactionId: 'OFX2', account: '789' })
  })

  it('decodes a file declared as Windows-1252 in the SGML header', () => {
    const source = 'OFXHEADER:100\nENCODING:USASCII\nCHARSET:1252\n\n<OFX><STMTTRN><NAME>Caf\u00e9</NAME><TRNAMT>-1.00\n<FITID>W1\n</BANKTRANLIST></OFX>'
    const decoded = decodeStatementBuffer(windows1252Buffer(source))
    expect(decoded).toContain('Caf\u00e9')
    expect(parseStatementFile(decoded)[0]?.name).toBe('Caf\u00e9')
  })

  it('honours the XML declaration encoding', () => {
    const source = '<?xml version="1.0" encoding="windows-1252"?><OFX><STMTTRN><NAME>Caf\u00e9</NAME></STMTTRN></OFX>'
    expect(decodeStatementBuffer(windows1252Buffer(source))).toContain('Caf\u00e9')
  })

  it('falls back to UTF-8 when nothing is declared', () => {
    const bytes = new TextEncoder().encode('<OFX><STMTTRN><NAME>Caf\u00e9</NAME></STMTTRN></OFX>')
    expect(decodeStatementBuffer(bytes.buffer as ArrayBuffer)).toContain('Caf\u00e9')
  })

  it('falls back to Windows-1252 when the bytes are not valid UTF-8', () => {
    const source = '<OFX><STMTTRN><NAME>Caf\u00e9</NAME></STMTTRN></OFX>'
    expect(decodeStatementBuffer(windows1252Buffer(source))).toContain('Caf\u00e9')
  })

  it('keeps parseQbo as an alias of parseStatementFile', () => {
    expect(parseQbo(sample)).toEqual(parseStatementFile(sample))
  })

  /*
    The QIF to CSV page tells the reader two things about the file they download: a comma in a
    payee will not split the row, and the file opens cleanly in a spreadsheet. Both are promises
    about bytes, so both are pinned here rather than trusted to the prose.
  */
  it('quotes a field holding a comma, and doubles a quotation mark inside it', async () => {
    const rows = [{ date: '2026-09-29', type: 'DEBIT', amount: -12.34, name: 'Smith, John and Co.', memo: 'Called it "paid"', transactionId: 'N1', account: '' }]
    const line = (await toCsv(rows).text()).split('\r\n')[1]
    expect(line).toContain('"Smith, John and Co."')
    expect(line).toContain('"Called it ""paid"""')
    expect(line.split(',').length).toBeGreaterThan(7)
  })

  it('opens the CSV with a byte-order mark and ends every row with CRLF', async () => {
    const rows = parseQbo(sample)
    const blob = toCsv(rows)
    // Blob.text() decodes UTF-8 and drops a leading BOM, so the mark is checked on the bytes.
    const bytes = new Uint8Array(await blob.arrayBuffer())
    expect([bytes[0], bytes[1], bytes[2]]).toEqual([0xef, 0xbb, 0xbf])
    const csv = await blob.text()
    expect(csv.endsWith('\r\n')).toBe(true)
    expect(csv.split('\r\n').join('')).not.toContain('\n')
    expect(csv.split('\r\n')).toHaveLength(rows.length + 2)
  })
})
