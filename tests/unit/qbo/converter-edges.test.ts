import { describe, expect, it } from 'vitest'
import {
  decodeStatementBuffer,
  isInvestmentStatement,
  parseStatementFile,
} from '../../../apps/tanstack-app/src/lib/qbo/converter'
import { OFX_EXTENSIONS, QBO_EXTENSIONS, acceptAttribute } from '../../../apps/tanstack-app/src/lib/qbo/extensions'

/**
 * Guard rails for the shapes real bank exports arrive in — the ones the baseline suite in
 * `converter.test.ts` does not cover.
 */

const HEADER = 'OFXHEADER:100\nDATA:OFXSGML\nVERSION:102\nENCODING:USASCII\nCHARSET:1252\n\n'

function statement(transactions: string, account = '<BANKACCTFROM><ACCTID>ACC1</ACCTID></BANKACCTFROM>') {
  return `${HEADER}<OFX>${account}<BANKTRANLIST>\n${transactions}\n</BANKTRANLIST></OFX>`
}

const amountOf = (value: string) =>
  parseStatementFile(statement(`<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>${value}<FITID>A1<NAME>X`))[0]
    ?.amount

const nameOf = (value: string) =>
  parseStatementFile(statement(`<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<FITID>A1<NAME>${value}`))[0]
    ?.name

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

describe('amounts', () => {
  it('reads the shapes that were already numbers', () => {
    expect(amountOf('-42.75')).toBe(-42.75)
    expect(amountOf('25')).toBe(25)
    expect(amountOf('0.00')).toBe(0)
    expect(amountOf('.5')).toBe(0.5)
    expect(amountOf('"1,234.56"')).toBe(1234.56)
    expect(amountOf('1,234')).toBe(1234)
    // A lone dot is the decimal point OFX specifies, so this stays as it was.
    expect(amountOf('1.234')).toBe(1.234)
  })

  it('reads European thousands separators instead of silently misscaling them', () => {
    expect(amountOf('1.234,56')).toBe(1234.56)
    expect(amountOf('-1.234,56')).toBe(-1234.56)
    expect(amountOf('1.234.567')).toBe(1234567)
    // The integer part is often left ungrouped in European exports, so the rule keys off the
    // comma alone: one or two digits after it can never be a thousands group.
    expect(amountOf('1234,56')).toBe(1234.56)
    expect(amountOf('1234,5')).toBe(1234.5)
    expect(amountOf('12,50')).toBe(12.5)
  })

  it('leaves a three-digit comma group to the American rule', () => {
    expect(amountOf('12,500')).toBe(12500)
    expect(amountOf('1,234,567')).toBe(1234567)
  })

  it('reads the decoration a bank wraps around an amount', () => {
    // Reading these is what keeps a currency-formatted column out of a QIF file as `T$1,234.56`,
    // which Quicken cannot read at all. The decoration says nothing about the number.
    expect(amountOf('$1,234.56')).toBe(1234.56)
    expect(amountOf('$-99.00')).toBe(-99)
    expect(amountOf('- $1,234.56')).toBe(-1234.56)
    expect(amountOf('€1.234,56')).toBe(1234.56)
    expect(amountOf('€-12,50')).toBe(-12.5)
  })

  it('reads brackets as a negative, which is how bookkeeping exports write one', () => {
    expect(amountOf('(1,234.56)')).toBe(-1234.56)
    expect(amountOf('($99.00)')).toBe(-99)
    // Brackets mean negative whatever the sign inside them says.
    expect(amountOf('(-99.00)')).toBe(-99)
  })

  it('reads U+2212 as a minus, since that is what a pasted value carries', () => {
    expect(amountOf('\u221212.34')).toBe(-12.34)
    expect(amountOf('\u2212$12.34')).toBe(-12.34)
  })

  it('reads a spelled-out direction, which some banks write instead of a sign', () => {
    expect(amountOf('12.34 DR')).toBe(-12.34)
    expect(amountOf('100.00 CR')).toBe(100)
    expect(amountOf('12.34DR')).toBe(-12.34)
    expect(amountOf('(12.34) DR')).toBe(-12.34)
    expect(amountOf('$1,234.56 CR')).toBe(1234.56)
  })

  it('reads a space used to group thousands', () => {
    expect(amountOf('1 234,56')).toBe(1234.56)
    expect(amountOf('1 234.56')).toBe(1234.56)
    expect(amountOf('- 1 234,56')).toBe(-1234.56)
  })

  it('hands back text rather than guessing', () => {
    expect(amountOf('N/A')).toBe('N/A')
    // A space that does not group digits is not a thousands separator, so it is not a number
    // this can read — the point being that a wrong number is worse than an unread one.
    expect(amountOf('12 34')).toBe('12 34')
    expect(amountOf('12.34.56')).toBe('12.34.56')
  })

  it('leaves a missing amount empty instead of inventing a zero', () => {
    expect(amountOf('')).toBe('')
    expect(parseStatementFile(statement('<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<FITID>A1<NAME>X'))[0]?.amount)
      .toBe('')
  })
})

describe('entities', () => {
  it('decodes hex and named references', () => {
    expect(nameOf('AT&#x26;T')).toBe('AT&T')
    expect(nameOf('AT&#33;T')).toBe('AT!T')
    expect(nameOf('Caf&nbsp;Noir')).toBe('Caf Noir')
    expect(nameOf('Ben &amp; Jerry')).toBe('Ben & Jerry')
    expect(nameOf('L&#39;Atelier')).toBe("L'Atelier")
  })

  it('drops an out-of-range reference instead of throwing', () => {
    expect(nameOf('Broken &#x110000; reference')).toBe('Broken  reference')
  })

  it('leaves a doubled reference literal', () => {
    // `&amp;lt;` is a file saying "the text &lt;", so decoding &amp; first would invent a
    // character the file deliberately quoted.
    expect(nameOf('A&amp;lt;B')).toBe('A&lt;B')
    expect(nameOf('A&amp;#39;B')).toBe('A&#39;B')
    expect(nameOf('A&amp;amp;B')).toBe('A&amp;B')
  })
})

describe('accounts', () => {
  const twoStatements = `${HEADER}<OFX>` +
    '<STMTRS><BANKACCTFROM><ACCTID>AAA-111</ACCTID></BANKACCTFROM><BANKTRANLIST>\n' +
    '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<NAME>From A\n' +
    '</BANKTRANLIST></STMTRS>' +
    '<STMTRS><BANKACCTFROM><ACCTID>BBB-222</ACCTID></BANKACCTFROM><BANKTRANLIST>\n' +
    '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260902<TRNAMT>-2<NAME>From B\n' +
    '</BANKTRANLIST></STMTRS></OFX>'

  it('labels each row with its own statement account', () => {
    expect(parseStatementFile(twoStatements).map((row) => row.account)).toEqual(['AAA-111', 'BBB-222'])
  })

  it('ignores an account id that belongs to a transfer target', () => {
    // `ACCTID` is not unique to a statement's own account: a transfer carries the other
    // side's. Scanning every one of them labelled the rows after a transfer with the
    // counterparty's account, which is a wrong value in an exported column — and a
    // regression against the previous implementation, which took the file's first id.
    //
    // The fixture is deliberately synthetic: the spec keeps `BANKACCTTO` in a transfer
    // message set, not inside a transaction, and a compliant transfer always carries the
    // sending side's `ACCTFROM` too — which is why a real file was never likely to hit this.
    // What is pinned here is the mechanism, and it does not depend on placement.
    const withTransfer = `${HEADER}<OFX><BANKACCTFROM><ACCTID>ACC-MINE</ACCTID></BANKACCTFROM><BANKTRANLIST>\n` +
      '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<NAME>Before the transfer\n' +
      '<STMTTRN><TRNTYPE>XFER<DTPOSTED>20260902<TRNAMT>-2<BANKACCTTO><ACCTID>ACC-THEIRS</ACCTID></BANKACCTTO><NAME>The transfer\n' +
      '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260903<TRNAMT>-3<NAME>After the transfer\n' +
      '</BANKTRANLIST></OFX>'
    expect(parseStatementFile(withTransfer).map((row) => row.account)).toEqual(['ACC-MINE', 'ACC-MINE', 'ACC-MINE'])
  })

  it('does not fall back to a transfer target when the statement has no account id', () => {
    // Same guard on the fallback path: a `*ACCTFROM` with no `ACCTID` used to leave the
    // file's single account id pointing at whatever `ACCTID` came next, transfer targets
    // included. Neither row has an account to report, so both report none.
    const withoutAccountId = `${HEADER}<OFX><BANKACCTFROM><BANKID>021000021</BANKID></BANKACCTFROM><BANKTRANLIST>\n` +
      '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<NAME>One\n' +
      '<STMTTRN><TRNTYPE>XFER<DTPOSTED>20260902<TRNAMT>-2<BANKACCTTO><ACCTID>LEAK</ACCTID></BANKACCTTO><NAME>Two\n' +
      '</BANKTRANLIST></OFX>'
    expect(parseStatementFile(withoutAccountId).map((row) => row.account)).toEqual(['', ''])
  })

  it('tracks loan and bill-pay statement aggregates, not just bank and card ones', () => {
    const loans = `${HEADER}<OFX>` +
      '<LOANMSGSRSV1><LOANSTMTTRNRS><LOANSTMTRS><LOANACCTFROM><ACCTID>LOAN-1</ACCTID></LOANACCTFROM><LOANTRANLIST>\n' +
      '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<NAME>Loan payment one\n' +
      '</LOANTRANLIST></LOANSTMTRS></LOANSTMTTRNRS></LOANMSGSRSV1>' +
      '<LOANMSGSRSV1><LOANSTMTTRNRS><LOANSTMTRS><LOANACCTFROM><ACCTID>LOAN-2</ACCTID></LOANACCTFROM><LOANTRANLIST>\n' +
      '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260902<TRNAMT>-2<NAME>Loan payment two\n' +
      '</LOANTRANLIST></LOANSTMTRS></LOANSTMTTRNRS></LOANMSGSRSV1></OFX>'
    expect(parseStatementFile(loans).map((row) => row.account)).toEqual(['LOAN-1', 'LOAN-2'])
  })

  it('still reports the single account of a file with no statement wrapper', () => {
    const source = `${HEADER}<OFX><ACCTID>SOLO-9</ACCTID><STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<NAME>X`
    expect(parseStatementFile(source)[0]?.account).toBe('SOLO-9')
  })

  it('reports an account that appears after the transactions, and empty when there is none', () => {
    const late = `${HEADER}<OFX><STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<FITID>X1<NAME>X</STMTTRN><ACCTID>LATE-1</ACCTID></OFX>`
    expect(parseStatementFile(late)[0]?.account).toBe('LATE-1')
    expect(parseStatementFile(statement('<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<NAME>X', ''))[0]?.account)
      .toBe('')
  })
})

describe('UTF-16 statements', () => {
  const body = '<OFX><BANKACCTFROM><ACCTID>U16</ACCTID></BANKACCTFROM><BANKTRANLIST>\n' +
    '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1.00<FITID>U1<NAME>Café\n' +
    '</BANKTRANLIST></OFX>'

  function utf16Bytes(text: string, endianness: 'le' | 'be', mark: boolean): ArrayBuffer {
    const bytes: number[] = []
    if (mark) bytes.push(endianness === 'le' ? 0xff : 0xfe, endianness === 'le' ? 0xfe : 0xff)
    for (const char of text) {
      const unit = char.charCodeAt(0)
      if (endianness === 'le') bytes.push(unit & 0xff, (unit >> 8) & 0xff)
      else bytes.push((unit >> 8) & 0xff, unit & 0xff)
    }
    return new Uint8Array(bytes).buffer as ArrayBuffer
  }

  for (const endianness of ['le', 'be'] as const) {
    it(`decodes UTF-16 ${endianness.toUpperCase()} with a byte-order mark`, () => {
      const decoded = decodeStatementBuffer(utf16Bytes(`${HEADER}${body}`, endianness, true))
      expect(decoded).toContain('Café')
      expect(parseStatementFile(decoded)[0]).toMatchObject({ name: 'Café', account: 'U16', amount: -1 })
    })

    it(`decodes UTF-16 ${endianness.toUpperCase()} from the signature when there is no mark`, () => {
      const decoded = decodeStatementBuffer(utf16Bytes(`${HEADER}${body}`, endianness, false))
      expect(parseStatementFile(decoded)[0]?.name).toBe('Café')
    })
  }

  it('leaves single-byte files alone', () => {
    const bytes = new Uint8Array([...`${HEADER}${body}`].map((char) => char.charCodeAt(0)))
    expect(parseStatementFile(decodeStatementBuffer(bytes.buffer as ArrayBuffer))[0]?.name).toBe('Café')
  })
})

describe('investment statements', () => {
  const trades =
    '<INVTRANLIST><BUYMF><INVBUY><INVTRAN><FITID>B1</FITID><DTTRADE>20260901</DTTRADE></INVTRAN><TOTAL>-1050.00</TOTAL></INVBUY></BUYMF>' +
    '<SELLSTOCK><INVSELL><INVTRAN><FITID>S1</FITID><DTTRADE>20260902</DTTRADE></INVTRAN><TOTAL>520.00</TOTAL></INVSELL></SELLSTOCK></INVTRANLIST>'
  const investment = `${HEADER}<OFX><INVSTMTMSGSRSV1><INVSTMTRS><INVACCTFROM><ACCTID>INV-1</ACCTID></INVACCTFROM>${trades}</INVSTMTRS></INVSTMTMSGSRSV1></OFX>`

  it('recognises a brokerage statement and finds no transactions in a pure one', () => {
    expect(isInvestmentStatement(investment)).toBe(true)
    expect(parseStatementFile(investment)).toEqual([])
  })

  it('still reports the cash transactions when a brokerage file has them', () => {
    const mixed = investment.replace('</INVTRANLIST>', '<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260903<TRNAMT>-12.00<NAME>Management Fee\n</INVTRANLIST>')
    expect(parseStatementFile(mixed)).toHaveLength(1)
    expect(isInvestmentStatement(mixed)).toBe(true)
  })

  it('does not flag a bank statement', () => {
    expect(isInvestmentStatement(statement('<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>20260901<TRNAMT>-1<NAME>X'))).toBe(false)
    expect(isInvestmentStatement(null)).toBe(false)
  })
})

describe('accepted extensions', () => {
  it('takes QFX on the OFX page, because it is the same format', () => {
    expect(OFX_EXTENSIONS).toEqual(['.ofx', '.qfx'])
  })

  it('keeps the QBO pages to QBO files', () => {
    expect(QBO_EXTENSIONS).toEqual(['.qbo'])
  })

  it('derives the input accept attribute from the same list the validation uses', () => {
    expect(acceptAttribute(OFX_EXTENSIONS)).toBe('.ofx,.qfx')
    expect(acceptAttribute(QBO_EXTENSIONS)).toBe('.qbo')
  })
})
