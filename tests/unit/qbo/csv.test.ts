import { describe, expect, it } from 'vitest'
import { amountFor, detectDelimiter, findHeaderRow, guessMapping, guessMoneyInColumn, parseCsv } from '../../../apps/tanstack-app/src/lib/qbo/csv'

describe('CSV reading', () => {
  it('reads plain rows', () => {
    expect(parseCsv('date,amount\n2026-09-28,-12.34')).toEqual([['date', 'amount'], ['2026-09-28', '-12.34']])
  })

  it('keeps a comma inside a quoted field', () => {
    expect(parseCsv('payee,amount\n"Café, Inc",-1.00')).toEqual([['payee', 'amount'], ['Café, Inc', '-1.00']])
  })

  it('reads a doubled quote as one literal quote', () => {
    expect(parseCsv('payee\n"He said ""hi"""')).toEqual([['payee'], ['He said "hi"']])
  })

  it('keeps a newline inside a quoted field', () => {
    expect(parseCsv('memo\n"line one\nline two"')).toEqual([['memo'], ['line one\nline two']])
  })

  it('handles CRLF and a byte-order mark', () => {
    expect(parseCsv('\uFEFFdate,amount\r\n2026-09-28,-1\r\n')).toEqual([['date', 'amount'], ['2026-09-28', '-1']])
  })

  it('does not turn a trailing newline into a row', () => {
    expect(parseCsv('a,b\n1,2\n')).toHaveLength(2)
  })

  it('drops rows that are entirely empty', () => {
    expect(parseCsv('a,b\n,\n1,2')).toEqual([['a', 'b'], ['1', '2']])
  })
})

describe('CSV delimiter', () => {
  it('reads the delimiter off the file instead of assuming a comma', () => {
    expect(detectDelimiter('date;amount;payee\n2026-09-28;-1;X')).toBe(';')
    expect(detectDelimiter('date\tamount\tpayee\n2026-09-28\t-1\tX')).toBe('\t')
    expect(detectDelimiter('date|amount\n2026-09-28|-1')).toBe('|')
    expect(detectDelimiter('date,amount\n2026-09-28,-1')).toBe(',')
  })

  it('does not count a separator that is inside a quoted field', () => {
    expect(detectDelimiter('"Smith, John; Inc";-1')).toBe(';')
  })

  it('falls back to a comma for a file with one column', () => {
    expect(detectDelimiter('payee\nCafé')).toBe(',')
    expect(detectDelimiter('')).toBe(',')
  })

  it('counts several lines, so a title row does not hide the separator', () => {
    expect(detectDelimiter('Account Statement\nDate;Description;Amount\n28/09/2026;X;-1')).toBe(';')
  })

  it('parses with the delimiter it detected', () => {
    const source = 'date;amount\n2026-09-28;-1'
    expect(parseCsv(source, detectDelimiter(source))).toEqual([['date', 'amount'], ['2026-09-28', '-1']])
  })
})

describe('CSV column guessing', () => {
  it('matches the headers a bank export usually uses', () => {
    expect(guessMapping(['Date', 'Description', 'Amount', 'Category'])).toEqual({ date: 0, name: 1, amount: 2, category: 3 })
  })

  it('prefers a payee column over a memo column for the name', () => {
    expect(guessMapping(['Date', 'Memo', 'Description', 'Amount'])).toMatchObject({ name: 2, memo: 1, amount: 3 })
  })

  it('never points two fields at the same column', () => {
    const mapping = guessMapping(['Date', 'Date', 'Amount'])
    expect(new Set(Object.values(mapping)).size).toBe(Object.values(mapping).length)
  })

  it('leaves a field unmapped rather than guessing', () => {
    expect(guessMapping(['Column 1', 'Column 2'])).toEqual({})
  })

  it('reads a two-column export as money out plus money in', () => {
    expect(guessMapping(['Date', 'Description', 'Debit', 'Credit'])).toMatchObject({ date: 0, name: 1, amount: 2 })
    expect(guessMoneyInColumn(['Date', 'Description', 'Debit', 'Credit'])).toBe(3)
  })

  it('does not read a card as a column of money', () => {
    // `Debit Card` names the card, not a column of money; guessing it as the amount would put
    // the wrong figure in every row of a file whose amount column is called something else.
    expect(guessMapping(['Date', 'Description', 'Debit Card', 'Amount']).amount).toBe(3)
    expect(guessMapping(['Date', 'Description', 'Debit Card']).amount).toBeUndefined()
  })

  it('finds no money-in column in a single-amount file', () => {
    expect(guessMoneyInColumn(['Date', 'Description', 'Amount'])).toBeUndefined()
  })

  it('does not read an account whose name contains a money-in word', () => {
    const headers = ['Date', 'Description', 'Deposit Account', 'Amount']
    expect(guessMoneyInColumn(headers)).toBeUndefined()
    expect(guessMapping(headers)).toMatchObject({ amount: 3 })
  })

  it('never points money in at the column already read as the amount', () => {
    // `Debit/Credit` matches both patterns; mapping one column to both sides cancels every row.
    const headers = ['Date', 'Description', 'Debit/Credit']
    const guessed = guessMapping(headers)
    expect(guessed.amount).toBe(2)
    expect(guessMoneyInColumn(headers, guessed.amount)).toBeUndefined()
  })
})

describe('CSV header row', () => {
  it('takes the first row when it is the header', () => {
    expect(findHeaderRow([['Date', 'Description', 'Amount'], ['2026-09-28', 'X', '-1']])).toBe(0)
  })

  it('skips the preamble some exports open with', () => {
    const rows = [['Account Statement'], ['Date', 'Description', 'Amount'], ['2026-09-28', 'X', '-1']]
    expect(findHeaderRow(rows)).toBe(1)
  })

  it('stays on the first row when no row names enough fields', () => {
    expect(findHeaderRow([['09/28/2026', 'Starbucks', '-12.34']])).toBe(0)
    expect(findHeaderRow([])).toBe(0)
  })

  it('does not let a data row win just because it carries field-like words', () => {
    // Row 1 scores two here (`Check`, `Description of purchase`). Moving off row 0 on a margin
    // that thin would drop the row above it from the file — silently, which is the worse failure.
    const rows = [['Account'], ['2026-09-28', 'Check', 'Description of purchase', '-12.34']]
    expect(findHeaderRow(rows)).toBe(0)
  })
})

describe('CSV amounts', () => {
  it('passes a single column through as written, sign and all', () => {
    expect(amountFor(['2026-09-28', '-12.34'], 1)).toBe('-12.34')
    expect(amountFor(['2026-09-28', '+12.34'], 1)).toBe('+12.34')
    // Left as text so the writer reports the row instead of turning it into a zero.
    expect(amountFor(['2026-09-28', 'N/A'], 1)).toBe('N/A')
  })

  it('takes the sign from the column the number sits in, not from the number', () => {
    // A bank writes both sides positive...
    expect(amountFor(['', '12.34', '0'], 1, 2)).toBe(-12.34)
    expect(amountFor(['', '0', '99.00'], 1, 2)).toBe(99)
    // ...and some write the money-out side negative, which is the same transaction.
    expect(amountFor(['', '-12.34', '0'], 1, 2)).toBe(-12.34)
    // Brackets and currency symbols are read here too.
    expect(amountFor(['', '(12.34)', ''], 1, 2)).toBe(-12.34)
    expect(amountFor(['', '$12.34', ''], 1, 2)).toBe(-12.34)
  })

  it('treats the empty side of a two-column row as zero, not as an error', () => {
    expect(amountFor(['', '12.34', ''], 1, 2)).toBe(-12.34)
    expect(amountFor(['', '', '99.00'], 1, 2)).toBe(99)
  })

  it('leaves a row with no number on either side without an amount', () => {
    expect(amountFor(['', '', ''], 1, 2)).toBe('')
    expect(amountFor(['', 'N/A', ''], 1, 2)).toBe('')
  })

  it('reads money in on its own, for a file of credits', () => {
    expect(amountFor(['', '99.00'], undefined, 1)).toBe(99)
  })

  it('reads one column as itself when both sides point at it', () => {
    // Cancelling a row to zero would be a wrong number rather than a missing one.
    expect(amountFor(['', '12.34'], 1, 1)).toBe('12.34')
    expect(amountFor(['', '-12.34'], 1, 1)).toBe('-12.34')
  })
})
