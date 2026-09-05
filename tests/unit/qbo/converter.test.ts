import { describe, expect, it } from 'vitest'
import { parseQbo, toCsv, toXlsx } from '../../../apps/tanstack-app/src/lib/qbo/converter'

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
