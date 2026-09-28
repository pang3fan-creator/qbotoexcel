import { useCallback, useMemo, useRef, useState } from 'react'
import { Download, FileSpreadsheet, UploadCloud, X } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { Checkbox } from '@libs/react-shared/ui/checkbox'
import { Label } from '@libs/react-shared/ui/label'
import { NativeSelect, NativeSelectOption } from '@libs/react-shared/ui/native-select'
import { decodeStatementBuffer, type QboTransaction } from '@/lib/qbo/converter'
import { CSV_EXTENSIONS, acceptAttribute } from '@/lib/qbo/extensions'
import { amountFor, detectDelimiter, findHeaderRow, guessMapping, guessMoneyInColumn, parseCsv } from '@/lib/qbo/csv'
import { QIF_COLUMNS, countSkippedRows, isoToQifDate, rowSkipped, toNumericAmount, toQif, type QifColumn } from '@/lib/qbo/qif'
import { downloadBlob } from '@/lib/qbo/download'
import { rowBand, track } from '@/lib/analytics-events'

export interface CsvToQifCopy {
  uploadTitle: string
  uploadDescription: string
  dropzone: string
  fileHint: string
  removeFile: string
  mapTitle: string
  mapDescription: string
  ignoreOption: string
  moneyInColumn: string
  headerless: string
  unnamedColumn: string
  previewTitle: string
  previewStatus: string
  skippedRow: string
  convert: string
  download: string
  privacy: string
  success: string
  skipped: string
  columns: Record<QifColumn, string>
  errors: { invalidFile: string; empty: string; noDate: string; noAmount: string; noRows: string }
}

/**
 * A cell as the record will carry it.
 *
 * The date and the amount are not written as they were read: the date is rewritten as M/D/YYYY,
 * and the amount is rounded to two decimals and may lose a currency symbol or a pair of brackets.
 * The preview exists so that a wrong column is seen before the file is built rather than after it
 * has imported, so it shows the written value. Everything else is written as it stands, and a row
 * that would be dropped keeps its original cells so the cause is visible.
 */
const writtenValue = (row: QboTransaction, column: QifColumn, skipped: boolean): string => {
  const raw = String(row[column] ?? '')
  if (skipped) return raw
  if (column === 'date') return isoToQifDate(row.date)
  if (column === 'amount') {
    const amount = toNumericAmount(row.amount)
    return amount === null ? raw : amount.toFixed(2)
  }
  return raw
}

const NOT_MAPPED = ''

/**
 * CSV to QIF, which is the only tool on the site that runs in the other direction.
 *
 * Every other page turns a statement into a table and needs nothing from the user but a file.
 * Turning a table back into a Quicken file needs one decision the file itself does not carry:
 * which column is the date, which is the amount, and so on. Those are therefore picked from
 * the file's own header row — guessed first, then editable — and the mapping is shown back as
 * a preview, because a wrong column produces a QIF that imports cleanly with the wrong numbers
 * in it, which is worse than an error.
 *
 * The preview shows the values the QIF will carry rather than the cells they came from, and
 * marks the rows the conversion would leave out. Both matter most in the two cases the file
 * cannot settle on its own: money split across two columns, and dates this cannot read.
 *
 * A row that would be left out is the exception to that: it is shown as it came, because the cell
 * itself is the thing the reader needs to see.
 */
export function CsvToQifTool({ copy }: { copy: CsvToQifCopy }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [text, setText] = useState('')
  const [headerless, setHeaderless] = useState(false)
  const [mapping, setMapping] = useState<Partial<Record<QifColumn, number>>>({})
  const [moneyIn, setMoneyIn] = useState<number | undefined>(undefined)
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ blob: Blob; fileName: string; written: number; skipped: number } | null>(null)

  // Rows are derived from the text rather than stored, so that flipping the header switch —
  // which moves the first row between being a header and being data — needs no second read.
  const rows = useMemo(() => (text ? parseCsv(text, detectDelimiter(text)) : []), [text])
  // `-1` when the file has no header row, which also means the first row is data.
  const headerRow = useMemo(() => (headerless ? -1 : findHeaderRow(rows)), [headerless, rows])
  const headers = headerRow < 0 ? [] : (rows[headerRow] ?? [])
  const body = headerRow < 0 ? rows : rows.slice(headerRow + 1)
  const columnCount = rows.reduce((widest, row) => Math.max(widest, row.length), 0)
  const options = useMemo(() => Array.from({ length: columnCount }, (_, index) => index), [columnCount])

  const columnLabel = (index: number) => headers[index]?.trim() || copy.unnamedColumn.replace('{number}', String(index + 1))

  const pick = useCallback((cells: string[], column: QifColumn) => {
    const index = mapping[column]
    return index === undefined ? '' : (cells[index] ?? '').trim()
  }, [mapping])

  // One list, used by both the preview and the conversion, so the preview cannot drift from the
  // file that comes out of it.
  const transactions = useMemo<QboTransaction[]>(() => body.map((cells) => ({
    date: pick(cells, 'date'),
    type: '',
    amount: amountFor(cells, mapping.amount, moneyIn),
    name: pick(cells, 'name'),
    memo: pick(cells, 'memo'),
    category: pick(cells, 'category'),
    transactionId: pick(cells, 'transactionId'),
    account: pick(cells, 'account'),
  })), [body, mapping, moneyIn, pick])

  const selectFile = useCallback(async (nextFile: File | undefined) => {
    setError('')
    setText('')
    setResult(null)
    setMapping({})
    setMoneyIn(undefined)
    setHeaderless(false)
    if (!nextFile) return
    if (!CSV_EXTENSIONS.some((ext) => nextFile.name.toLowerCase().endsWith(ext))) {
      setFile(null)
      setError(copy.errors.invalidFile)
      return
    }
    try {
      const source = decodeStatementBuffer(await nextFile.arrayBuffer())
      const parsed = parseCsv(source, detectDelimiter(source))
      if (!parsed.length) {
        setFile(null)
        setError(copy.errors.empty)
        return
      }
      setFile(nextFile)
      setText(source)
      const header = parsed[findHeaderRow(parsed)] ?? []
      const guessed = guessMapping(header)
      setMapping(guessed)
      setMoneyIn(guessMoneyInColumn(header, guessed.amount))
    } catch (readError) {
      setFile(null)
      setError(readError instanceof Error ? readError.message : copy.errors.invalidFile)
    }
  }, [copy])

  /**
   * Drop the built file as soon as the mapping changes.
   *
   * Every select goes through here. The panel at the bottom holds a file built from the previous
   * mapping, and leaving it up would offer a download that is not what the preview shows.
   */
  const changeMapping = (apply: () => void) => {
    apply()
    setResult(null)
    setError('')
  }

  const toggleHeaderless = (checked: boolean) => changeMapping(() => {
    setHeaderless(checked)
    // The old guess was read off a row that is now data, so it points at nothing.
    const header = checked ? [] : (rows[findHeaderRow(rows)] ?? [])
    const guessed = guessMapping(header)
    setMapping(guessed)
    setMoneyIn(checked ? undefined : guessMoneyInColumn(header, guessed.amount))
  })

  const convert = () => {
    setError('')
    setResult(null)
    if (mapping.date === undefined) return setError(copy.errors.noDate)
    if (mapping.amount === undefined && moneyIn === undefined) return setError(copy.errors.noAmount)

    const skipped = countSkippedRows(transactions)
    const written = transactions.length - skipped
    if (!written) return setError(copy.errors.noRows)

    const stem = (file?.name ?? 'transactions').replace(/\.csv$/i, '')
    // Built here rather than on the download button, so that "Convert CSV file" has created the
    // file by the time the panel offers it — the same convert-then-download split every other
    // tool on the site uses.
    setResult({ blob: toQif(transactions), fileName: `${stem}.qif`, written, skipped })
    track('file_converted', { source_format: 'csv', output_format: 'qif', row_band: rowBand(written) })
  }

  const columnPicker = (id: string, label: string, value: number | undefined, onChange: (next: number | undefined) => void) => (
    <div key={id} className="flex flex-col gap-1.5">
      <Label htmlFor={`map-${id}`} className="text-xs font-medium">{label}</Label>
      <NativeSelect
        id={`map-${id}`}
        value={value === undefined ? NOT_MAPPED : String(value)}
        onChange={(event) => onChange(event.target.value === NOT_MAPPED ? undefined : Number(event.target.value))}
      >
        <NativeSelectOption value={NOT_MAPPED}>{copy.ignoreOption}</NativeSelectOption>
        {options.map((index) => (
          <NativeSelectOption key={index} value={String(index)}>{columnLabel(index)}</NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  )

  return (
    <Card id="converter" data-clarity-mask="true" className="shadow-sm">
      <CardHeader>
        <CardTitle>{copy.uploadTitle}</CardTitle>
        <CardDescription>{copy.uploadDescription}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <button
          type="button"
          className="flex min-h-48 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-6 text-center transition-colors hover:border-primary hover:bg-muted/30"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => { event.preventDefault(); void selectFile(event.dataTransfer.files[0]) }}
        >
          <UploadCloud className="mb-3 size-10 text-muted-foreground" />
          <span className="font-medium">{copy.dropzone}</span>
          <span className="mt-1 text-sm text-muted-foreground">{copy.fileHint}</span>
          <input
            ref={inputRef}
            type="file"
            accept={acceptAttribute(CSV_EXTENSIONS)}
            className="hidden"
            onChange={(event) => {
              void selectFile(event.target.files?.[0])
              // Clear the input so that picking the same file twice fires a change both times.
              event.target.value = ''
            }}
          />
        </button>

        {file && (
          <div className="flex items-center justify-between rounded-md border p-3 text-sm">
            <span className="flex min-w-0 items-center gap-2">
              <FileSpreadsheet className="size-4 shrink-0" />
              <span className="truncate">{file.name}</span>
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={copy.removeFile}
              onClick={() => {
                setFile(null)
                setText('')
                setHeaderless(false)
                setMapping({})
                setMoneyIn(undefined)
                setError('')
                setResult(null)
              }}
            >
              <X className="size-4" />
            </Button>
          </div>
        )}

        {rows.length > 0 && (
          /* A form rather than prose: the card's header is centred with every other tool's,
             but the labels sit above their own controls and stay where the controls are. */
          <div className="flex flex-col gap-4 rounded-md border bg-muted/20 p-4 text-left">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium">{copy.mapTitle}</p>
                <p className="mt-1 text-xs text-muted-foreground">{copy.mapDescription}</p>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="csv-headerless"
                  checked={headerless}
                  onCheckedChange={(checked) => toggleHeaderless(checked === true)}
                />
                <Label htmlFor="csv-headerless" className="text-xs font-medium">{copy.headerless}</Label>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {columnPicker('date', copy.columns.date, mapping.date, (next) => changeMapping(() => setMapping((current) => ({ ...current, date: next }))))}
              {columnPicker('amount', copy.columns.amount, mapping.amount, (next) => changeMapping(() => setMapping((current) => ({ ...current, amount: next }))))}
              {/* Money in sits under Amount on purpose: together they are one answer to what the
                  row was worth, and the pair is what a two-column export needs. */}
              {columnPicker('moneyIn', copy.moneyInColumn, moneyIn, (next) => changeMapping(() => setMoneyIn(next)))}
              {columnPicker('name', copy.columns.name, mapping.name, (next) => changeMapping(() => setMapping((current) => ({ ...current, name: next }))))}
              {columnPicker('memo', copy.columns.memo, mapping.memo, (next) => changeMapping(() => setMapping((current) => ({ ...current, memo: next }))))}
              {columnPicker('category', copy.columns.category, mapping.category, (next) => changeMapping(() => setMapping((current) => ({ ...current, category: next }))))}
              {columnPicker('transactionId', copy.columns.transactionId, mapping.transactionId, (next) => changeMapping(() => setMapping((current) => ({ ...current, transactionId: next }))))}
              {columnPicker('account', copy.columns.account, mapping.account, (next) => changeMapping(() => setMapping((current) => ({ ...current, account: next }))))}
            </div>
          </div>
        )}

        {transactions.length > 0 && (
          <div className="flex flex-col gap-2 text-left">
            <p className="text-sm font-medium">{copy.previewTitle}</p>
            <div className="overflow-x-auto rounded-md border">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/40">
                  <tr>
                    {QIF_COLUMNS.map((column) => (
                      <th key={column} className="whitespace-nowrap px-2 py-1.5 font-medium">{copy.columns[column]}</th>
                    ))}
                    <th className="whitespace-nowrap px-2 py-1.5 font-medium">{copy.previewStatus}</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice(0, 3).map((transaction, index) => {
                    const skipped = rowSkipped(transaction)
                    return (
                      <tr key={index} className={skipped ? 'border-t bg-destructive/5' : 'border-t'}>
                        {QIF_COLUMNS.map((column) => (
                          <td key={column} className="whitespace-nowrap px-2 py-1.5 text-muted-foreground">
                            {writtenValue(transaction, column, skipped)}
                          </td>
                        ))}
                        <td className="whitespace-nowrap px-2 py-1.5 text-destructive">{skipped ? copy.skippedRow : ''}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <Button className="w-full" size="lg" disabled={!file} onClick={convert}>
          {copy.convert}
        </Button>

        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

        {result && (
          <div className="flex flex-col gap-3 rounded-md border bg-muted/20 p-4">
            <p className="text-sm font-medium">{copy.success.replace('{count}', String(result.written))}</p>
            {result.skipped > 0 && (
              <p className="text-xs text-muted-foreground">{copy.skipped.replace('{count}', String(result.skipped))}</p>
            )}
            <Button variant="outline" onClick={() => downloadBlob(result.blob, result.fileName)}>
              <Download className="mr-2 size-4" />
              {copy.download}
            </Button>
          </div>
        )}

        <p className="text-center text-xs text-muted-foreground">{copy.privacy}</p>
      </CardContent>
    </Card>
  )
}
