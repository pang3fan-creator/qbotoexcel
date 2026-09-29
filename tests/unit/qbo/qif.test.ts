import { describe, expect, it } from 'vitest'
import {
  QIF_COLUMNS,
  countSkippedRows,
  isoToQifDate,
  parseQif,
  qifDateToIso,
  qifHeaders,
  rowSkipped,
  toQif,
} from '../../../apps/tanstack-app/src/lib/qbo/qif'

const bankSample = `!Type:Bank
D09/28/2026
T-12.34
PStarbucks
MCoffee
LFood:Coffee
N1234
^
D09/29/2026
T1,250.00
PEmployer
LIncome:Salary
^`

describe('QIF dates', () => {
  it('reads the date forms Quicken writes', () => {
    expect(qifDateToIso('9/28/2026')).toBe('2026-09-28')
    expect(qifDateToIso('09/28/2026')).toBe('2026-09-28')
    expect(qifDateToIso("9/28'26")).toBe('2026-09-28')
    expect(qifDateToIso('9/28/2026 12:30:00')).toBe('2026-09-28')
    expect(qifDateToIso('2026-09-28')).toBe('2026-09-28')
  })

  it('reads a first number above 12 as the day, since it cannot be a month', () => {
    expect(qifDateToIso('28/09/2026')).toBe('2026-09-28')
  })

  it('reads months written by name, whichever side they are on', () => {
    expect(qifDateToIso('Mar 4, 2026')).toBe('2026-03-04')
    expect(qifDateToIso('March 4, 2026')).toBe('2026-03-04')
    expect(qifDateToIso('MAR 4 2026')).toBe('2026-03-04')
    expect(qifDateToIso('4-Mar-2026')).toBe('2026-03-04')
    expect(qifDateToIso('04-Mar-2026')).toBe('2026-03-04')
    expect(qifDateToIso('4 Mar 26')).toBe('2026-03-04')
  })

  it('does not re-read a numeric date as anything but American order', () => {
    // A slash is what Quicken writes, so both numbers being small is not a reason to guess again.
    expect(qifDateToIso('03/04/2026')).toBe('2026-03-04')
  })

  it('reads a dotted date only when one of its numbers cannot be a month', () => {
    expect(qifDateToIso('28.09.2026')).toBe('2026-09-28')
    expect(qifDateToIso('09.28.2026')).toBe('2026-09-28')
    // 3 April and March 4 are both readable from `03.04.2026`, which is why neither is chosen.
    expect(qifDateToIso('03.04.2026')).toBe('03.04.2026')
  })

  it('reads an ISO timestamp, which is what a bank CSV writes', () => {
    expect(qifDateToIso('2026-09-28T00:00:00')).toBe('2026-09-28')
    expect(qifDateToIso('2026-09-28T00:00:00Z')).toBe('2026-09-28')
    expect(qifDateToIso('2026-09-28 00:00:00')).toBe('2026-09-28')
    expect(qifDateToIso('2026/09/28T00:00:00')).toBe('2026-09-28')
  })

  it('reads a month name with a clock time after it', () => {
    expect(qifDateToIso('Mar 4, 2026 12:30')).toBe('2026-03-04')
    expect(qifDateToIso('Mar 4, 2026 12:30:00')).toBe('2026-03-04')
    expect(qifDateToIso('4-Mar-2026 00:00')).toBe('2026-03-04')
  })

  it('leaves an unreadable date as it was written rather than inventing one', () => {
    expect(qifDateToIso('not a date')).toBe('not a date')
    expect(qifDateToIso('13/45/2026')).toBe('13/45/2026')
    expect(qifDateToIso('Foo 4, 2026')).toBe('Foo 4, 2026')
  })

  it('writes the form Quicken expects', () => {
    expect(isoToQifDate('2026-09-28')).toBe('9/28/2026')
    expect(isoToQifDate('')).toBe('')
  })
})

describe('QIF parsing', () => {
  it('reads a bank file into transactions', () => {
    expect(parseQif(bankSample).transactions).toEqual([
      { date: '2026-09-28', type: '', amount: -12.34, name: 'Starbucks', memo: 'Coffee', category: 'Food:Coffee', transactionId: '1234', account: '' },
      { date: '2026-09-29', type: '', amount: 1250, name: 'Employer', memo: '', category: 'Income:Salary', transactionId: '', account: '' },
    ])
  })

  it('returns nothing for input that is not text', () => {
    expect(parseQif(null)).toEqual({ transactions: [], investment: false })
    expect(parseQif('   ')).toEqual({ transactions: [], investment: false })
  })

  it('leaves investment records out and says so', () => {
    const result = parseQif(`!Type:Bank\nD09/28/2026\nT-5.00\nPBank fee\n^\n!Type:Invst\nD09/29/2026\nNBuy\nYAcme\nQ10\nT1000.00\nPBroker\n^`)
    expect(result.investment).toBe(true)
    expect(result.transactions).toHaveLength(1)
    expect(result.transactions[0].name).toBe('Bank fee')
  })

  it('does not read the category list as transactions', () => {
    expect(parseQif(`!Type:Cat\nNFood\nEFood and drink\n^\n!Type:Bank\nD09/28/2026\nT-1.00\nPTea\n^`).transactions).toHaveLength(1)
  })

  it('ignores a record with neither a date nor an amount', () => {
    expect(parseQif(`!Type:Bank\n^\nD09/28/2026\nPNo amount\nT\n^`).transactions).toEqual([
      { date: '2026-09-28', type: '', amount: '', name: 'No amount', memo: '', category: '', transactionId: '', account: '' },
    ])
  })

  it('lists the columns its output carries, with no empty transaction type', () => {
    expect([...QIF_COLUMNS]).toEqual(['date', 'amount', 'name', 'memo', 'category', 'transactionId', 'account'])
  })
})

describe('QIF writing', () => {
  const rows = [
    { date: '2026-09-28', type: '', amount: -12.34, name: 'Café, Inc', memo: 'Line one\nLine two', category: 'Food:Coffee', transactionId: '1234', account: '' },
    { date: '2026-09-29', type: '', amount: 1250, name: 'Employer', memo: '', category: '', transactionId: '', account: '' },
  ]

  it('writes a file that reads back the same way', async () => {
    const text = await toQif(rows).text()
    expect(text.startsWith('!Type:Bank')).toBe(true)

    const parsed = parseQif(text).transactions
    expect(parsed).toHaveLength(2)
    expect(parsed[0]).toMatchObject({ date: '2026-09-28', amount: -12.34, name: 'Café, Inc', memo: 'Line one Line two', category: 'Food:Coffee' })
    expect(parsed[1]).toMatchObject({ date: '2026-09-29', amount: 1250, name: 'Employer' })
  })

  it('leaves out a row with no usable date or amount, and counts it', async () => {
    const withBadRow = [...rows, { date: '', type: '', amount: 5, name: 'No date', memo: '', category: '', transactionId: '', account: '' }]
    const text = await toQif(withBadRow).text()
    expect(text.match(/\^/g)).toHaveLength(2)
    expect(countSkippedRows(withBadRow)).toBe(1)
  })

  it('writes no byte-order mark, since the file has to start at !Type:', async () => {
    const bytes = new Uint8Array(await toQif(rows).arrayBuffer())
    expect(bytes[0]).toBe('!'.charCodeAt(0))
  })

  it('writes a decorated amount as a number, never as written', async () => {
    const decorated = [{ ...rows[0], amount: '$1,234.56' }, { ...rows[1], amount: '(99.00)' }]
    const text = await toQif(decorated).text()
    expect(text).toContain('T1234.56')
    expect(text).toContain('T-99.00')
    expect(text).not.toContain('$')
  })

  it('leaves out a row whose amount is not a number at all, and counts it', async () => {
    const withUnreadable = [{ ...rows[0], amount: 'N/A' }, rows[1]]
    const text = await toQif(withUnreadable).text()
    // A `TN/A` line is one Quicken cannot read, so the row is dropped instead of written.
    expect(text).not.toContain('N/A')
    expect(text.match(/\^/g)).toHaveLength(1)
    expect(countSkippedRows(withUnreadable)).toBe(1)
  })

  it('says per row which rows a conversion would drop', () => {
    expect(rowSkipped(rows[0])).toBe(false)
    expect(rowSkipped({ ...rows[0], amount: 'N/A' })).toBe(true)
    expect(rowSkipped({ ...rows[0], date: '' })).toBe(true)
  })

  it('writes an account as the section header QIF has for one', async () => {
    const text = await toQif([
      { ...rows[0], account: 'Checking' },
      { ...rows[1], account: 'Checking' },
    ]).text()
    expect(text.startsWith('!Account\r\nNChecking\r\nTBank\r\n^\r\n!Type:Bank')).toBe(true)
    // One block for the run of rows that share the name, not one per record.
    expect(text.match(/!Account/g)).toHaveLength(1)
    expect(parseQif(text).transactions.map((row) => row.account)).toEqual(['Checking', 'Checking'])
  })

  it('opens a new section when the account changes', async () => {
    const text = await toQif([
      { ...rows[0], account: 'Checking' },
      { ...rows[1], account: 'Savings' },
    ]).text()
    expect(text.match(/!Account/g)).toHaveLength(2)
    expect(parseQif(text).transactions.map((row) => row.account)).toEqual(['Checking', 'Savings'])
  })

  it('writes no account block when no row names one', async () => {
    const text = await toQif(rows).text()
    expect(text).not.toContain('!Account')
    expect(text.startsWith('!Type:Bank')).toBe(true)
  })
})

describe('QIF account column', () => {
  const rows = [
    { date: '2026-09-28', type: '', amount: -12.34, name: '', memo: '', category: '', transactionId: '', account: '' },
  ]

  it('only claims an account column when the file names accounts', () => {
    expect(qifHeaders(rows)).not.toContain('account')
    expect(qifHeaders([{ ...rows[0], account: 'Checking' }])).toContain('account')
  })

  it('keeps every other column whichever way the account goes', () => {
    const withoutAccount = qifHeaders(rows)
    expect(withoutAccount).toEqual(QIF_COLUMNS.filter((column) => column !== 'account'))
  })
})

describe('QIF repeated field codes', () => {
  /*
    A record that repeats a code is malformed rather than a continuation, but it is still read the
    way an import reads it: the last value wins. Reading the first one instead would show the
    reader a different transaction from the one the same file produces on import, which is the
    whole job this page does.
  */
  it('reads the last value when a record repeats a code', () => {
    const { transactions } = parseQif([
      '!Type:Bank',
      'D9/28/2026',
      'T-12.34',
      'PGrocery Store',
      'Mfirst line',
      'Msecond line',
      'LFood:Groceries',
      'LFood:Household',
      '^',
    ].join('\n'))

    expect(transactions).toHaveLength(1)
    expect(transactions[0].memo).toBe('second line')
    expect(transactions[0].category).toBe('Food:Household')
  })
})
