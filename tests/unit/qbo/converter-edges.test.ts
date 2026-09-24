import { describe, expect, it } from 'vitest'
import { parseStatementFile } from '../../../apps/tanstack-app/src/lib/qbo/converter'

/**
 * Guard rails for the shapes real bank exports arrive in — the ones the baseline suite in
 * `converter.test.ts` does not cover.
 */

function statement(transactions: string, account = '<BANKACCTFROM><ACCTID>ACC1</ACCTID></BANKACCTFROM>') {
  return `OFXHEADER:100\nDATA:OFXSGML\nVERSION:102\nENCODING:USASCII\nCHARSET:1252\n\n<OFX>${account}<BANKTRANLIST>\n${transactions}\n</BANKTRANLIST></OFX>`
}

describe('large statements', () => {
  it('parses a 50k-row statement without the old quadratic scan', () => {
    const rows = Array.from({ length: 50000 }, (_, index) =>
      `<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-${(index % 900) + 1}.25<FITID>F${index}<NAME>Merchant ${index}<MEMO>memo ${index}`,
    )
    const source = statement(rows.join('\n'))

    const started = performance.now()
    const parsed = parseStatementFile(source)
    const elapsed = performance.now() - started

    expect(parsed).toHaveLength(50000)
    expect(parsed[49999]).toMatchObject({ transactionId: 'F49999', name: 'Merchant 49999' })
    // Ten seconds before the single-pass rewrite; the ceiling is generous on purpose so a
    // slow CI machine cannot make this flaky.
    expect(elapsed).toBeLessThan(3000)
  })
})
