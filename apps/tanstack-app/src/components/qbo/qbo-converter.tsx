import { useCallback, useRef, useState } from 'react'
import { Download, FileSpreadsheet, UploadCloud, X } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { useTranslation } from '@/hooks/use-translation'
import { decodeStatementBuffer, isInvestmentStatement, parseStatementFile, toCsv, toXlsx, type QboTransaction } from '@/lib/qbo/converter'
import { QBO_EXTENSIONS, acceptAttribute } from '@/lib/qbo/extensions'
import { rowBand, sourceFormatFromFileName, track } from '@/lib/analytics-events'

function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

export type QboOutputFocus = 'xlsx' | 'csv' | 'both'

const DEFAULT_EXTENSIONS = QBO_EXTENSIONS

/** Copy the converter needs. `t.home.converter` and page-level blocks both satisfy it. */
export interface ConverterCopy {
  uploadTitle: string
  uploadDescription: string
  dropzone: string
  fileHint: string
  convert: string
  converting: string
  downloadExcel: string
  downloadCsv: string
  removeFile: string
  privacy: string
  success: string
  investmentNotice: string
  errors: { invalidFile: string; noTransactions: string; noTransactionsInvestment: string }
}

interface QboConverterProps {
  outputFocus?: QboOutputFocus
  /** `accept` attribute for the file input. */
  accept?: string
  /** Accepted file extensions, used for validation and the download file name. */
  extensions?: string[]
  /** Converter copy. Defaults to the shared home page strings. */
  copy?: ConverterCopy
}

export function QboConverter({
  outputFocus = 'both',
  accept = acceptAttribute(QBO_EXTENSIONS),
  extensions = DEFAULT_EXTENSIONS,
  copy,
}: QboConverterProps) {
  const { t } = useTranslation()
  const c = copy ?? t.home.converter
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [transactions, setTransactions] = useState<QboTransaction[]>([])
  const [error, setError] = useState('')
  const [investmentNote, setInvestmentNote] = useState(false)
  const [isConverting, setIsConverting] = useState(false)

  const selectFile = useCallback((nextFile: File | undefined) => {
    setError('')
    setTransactions([])
    setInvestmentNote(false)
    if (!nextFile) return
    const name = nextFile.name.toLowerCase()
    if (!extensions.some((ext) => name.endsWith(ext.toLowerCase()))) {
      setFile(null)
      setError(c.errors.invalidFile)
      return
    }
    setFile(nextFile)
  }, [c, extensions])

  const convert = async () => {
    if (!file) return
    setIsConverting(true)
    setError('')
    try {
      let text: string
      try {
        text = decodeStatementBuffer(await file.arrayBuffer())
      } catch (decodeError) {
        setError(decodeError instanceof Error ? decodeError.message : c.errors.invalidFile)
        setTransactions([])
        track('conversion_failed', { reason: 'decode_error' })
        return
      }
      const result = parseStatementFile(text)
      // Brokerage statements keep their trades outside `<STMTTRN>`, so an empty result and a
      // partial one both need explaining rather than leaving the user to guess why.
      const investment = isInvestmentStatement(text)
      if (!result.length) {
        setError(investment ? c.errors.noTransactionsInvestment : c.errors.noTransactions)
        setTransactions([])
        setInvestmentNote(false)
        track('conversion_failed', { reason: 'empty_result' })
        return
      }
      setTransactions(result)
      setInvestmentNote(investment)
      // Coarse on purpose: the exact row count and the file name stay in the browser.
      track('file_converted', {
        source_format: sourceFormatFromFileName(file.name),
        output_format: outputFocus,
        row_band: rowBand(result.length),
      })
    } catch (conversionError) {
      setError(conversionError instanceof Error ? conversionError.message : c.errors.invalidFile)
      setTransactions([])
      track('conversion_failed', { reason: 'unknown' })
    } finally {
      setIsConverting(false)
    }
  }

  const baseName = (() => {
    const rawName = file?.name ?? ''
    const lowerName = rawName.toLowerCase()
    const extension = extensions.find((ext) => lowerName.endsWith(ext.toLowerCase()))
    const stem = extension ? rawName.slice(0, rawName.length - extension.length) : rawName
    return stem || 'transactions'
  })()
  const downloadFormats: Array<'xlsx' | 'csv'> = outputFocus === 'csv'
    ? ['csv', 'xlsx']
    : ['xlsx', 'csv']

  return (
    <Card id="converter" data-clarity-mask="true" className="shadow-sm">
      <CardHeader>
        <CardTitle>{c.uploadTitle}</CardTitle>
        <CardDescription>{c.uploadDescription}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <button
          type="button"
          className="flex min-h-48 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-6 text-center transition-colors hover:border-primary hover:bg-muted/30"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => { event.preventDefault(); selectFile(event.dataTransfer.files[0]) }}
        >
          <UploadCloud className="mb-3 size-10 text-muted-foreground" />
          <span className="font-medium">{c.dropzone}</span>
          <span className="mt-1 text-sm text-muted-foreground">{c.fileHint}</span>
          <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={(event) => selectFile(event.target.files?.[0])} />
        </button>

        {file && (
          <div className="flex items-center justify-between rounded-md border p-3 text-sm">
            <span className="flex min-w-0 items-center gap-2"><FileSpreadsheet className="size-4 shrink-0" /><span className="truncate">{file.name}</span></span>
            <Button variant="ghost" size="icon" aria-label={c.removeFile} onClick={() => { setFile(null); setTransactions([]); setError(''); setInvestmentNote(false) }}><X className="size-4" /></Button>
          </div>
        )}

        <Button className="w-full" size="lg" disabled={!file || isConverting} onClick={() => void convert()}>
          {isConverting ? c.converting : c.convert}
        </Button>

        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

        {transactions.length > 0 && (
          <div className="flex flex-col gap-3 rounded-md border bg-muted/20 p-4">
            <p className="text-sm font-medium">{c.success.replace('{count}', String(transactions.length))}</p>
            {investmentNote && <p className="text-xs text-muted-foreground">{c.investmentNotice}</p>}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {downloadFormats.map((format) => (
                <Button
                  key={format}
                  variant="outline"
                  onClick={() => downloadBlob(
                    format === 'xlsx' ? toXlsx(transactions) : toCsv(transactions),
                    `${baseName}.${format}`,
                  )}
                >
                  <Download className="mr-2 size-4" />
                  {format === 'xlsx' ? c.downloadExcel : c.downloadCsv}
                </Button>
              ))}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-muted-foreground">{c.privacy}</p>
      </CardContent>
    </Card>
  )
}
