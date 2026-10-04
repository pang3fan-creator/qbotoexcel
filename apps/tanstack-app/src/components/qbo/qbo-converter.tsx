import { useCallback, useState } from 'react'
import { Download, FileSpreadsheet, X } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { useTranslation } from '@/hooks/use-translation'
import { DEFAULT_HEADERS, decodeStatementBuffer, isInvestmentStatement, parseStatementFile, toCsv, toXlsx, type QboTransaction, type StatementMeta } from '@/lib/qbo/converter'
import { toPdf } from '@/lib/qbo/pdf'
import { QBO_EXTENSIONS, acceptAttribute } from '@/lib/qbo/extensions'
import { rowBand, sourceFormatFromFileName, track } from '@/lib/analytics-events'
import { downloadBlob } from '@/lib/qbo/download'
import { ToolDropzone } from '@/components/tool-dropzone'

export type QboOutputFocus = 'xlsx' | 'csv' | 'both' | 'pdf'

/** What a parse produced. The columns are the page's choice, so a source with a field the
 * others lack — QIF's category, say — does not have to ship an empty column with it. */
export interface ConversionResult {
  transactions: QboTransaction[]
  headers?: Array<keyof QboTransaction>
  /** The file held an investment section, whose records could not be converted. */
  investment?: boolean
  /** The envelope's own facts — period, currency, closing balance — when the caller's parse reads them. */
  meta?: StatementMeta
}

const defaultParse = (text: string): ConversionResult => ({
  transactions: parseStatementFile(text),
  investment: isInvestmentStatement(text),
})

const DEFAULT_EXTENSIONS = QBO_EXTENSIONS

/** Copy the converter needs. `t.home.converter` and page-level blocks both satisfy it. */
export interface ConverterCopy {
  uploadTitle: string
  uploadDescription: string
  dropzone: string
  fileHint: string
  /** Only these two are shown while a file drag is in flight; every copy source carries them. */
  dropzoneActive: string
  dropzoneOverlay: string
  convert: string
  converting: string
  downloadExcel: string
  downloadCsv: string
  /** Only the PDF output needs this; the PDF page's copy supplies it. */
  downloadPdf?: string
  removeFile: string
  privacy: string
  success: string
  investmentNotice: string
  errors: { invalidFile: string; noTransactions: string; noTransactionsInvestment: string }
}

interface QboConverterProps {
  outputFocus?: QboOutputFocus
  /** Accepted file extensions: they drive the input's `accept`, the validation and the download name. */
  extensions?: string[]
  /** Converter copy. Defaults to the shared home page strings. */
  copy?: ConverterCopy
  /** How to read the decoded file. Defaults to the OFX/QBO statement parser. */
  parse?: (text: string) => ConversionResult
}

export function QboConverter({
  outputFocus = 'both',
  extensions = DEFAULT_EXTENSIONS,
  copy,
  parse,
}: QboConverterProps) {
  const { t } = useTranslation()
  // Annotated so the optional PDF-only labels are readable off `c` even when `copy` is
  // undefined and the fallback is the home converter, which does not carry them.
  const c: ConverterCopy = copy ?? t.home.converter
  const [file, setFile] = useState<File | null>(null)
  const [transactions, setTransactions] = useState<QboTransaction[]>([])
  const [headers, setHeaders] = useState<Array<keyof QboTransaction>>(DEFAULT_HEADERS)
  const [meta, setMeta] = useState<StatementMeta | undefined>(undefined)
  const [error, setError] = useState('')
  const [investmentNote, setInvestmentNote] = useState(false)
  const [isConverting, setIsConverting] = useState(false)

  const selectFile = useCallback((nextFile: File | undefined) => {
    setError('')
    setTransactions([])
    setMeta(undefined)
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
      const result = (parse ?? defaultParse)(text)
      // Brokerage files keep their trades outside the transaction records, so an empty result
      // and a partial one both need explaining rather than leaving the user to guess why.
      const investment = Boolean(result.investment)
      if (!result.transactions.length) {
        setError(investment ? c.errors.noTransactionsInvestment : c.errors.noTransactions)
        setTransactions([])
        setInvestmentNote(false)
        track('conversion_failed', { reason: 'empty_result' })
        return
      }
      setTransactions(result.transactions)
      setHeaders(result.headers ?? DEFAULT_HEADERS)
      setMeta(result.meta)
      setInvestmentNote(investment)
      // Coarse on purpose: the exact row count and the file name stay in the browser.
      track('file_converted', {
        source_format: sourceFormatFromFileName(file.name),
        output_format: outputFocus,
        row_band: rowBand(result.transactions.length),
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
  const downloadFormats: Array<'pdf' | 'xlsx' | 'csv'> = outputFocus === 'pdf'
    ? ['pdf']
    : outputFocus === 'csv'
    ? ['csv', 'xlsx']
    : ['xlsx', 'csv']

  return (
    <Card id="converter" data-clarity-mask="true" className="shadow-sm">
      <CardHeader>
        <CardTitle>{c.uploadTitle}</CardTitle>
        <CardDescription>{c.uploadDescription}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <ToolDropzone
          accept={acceptAttribute(extensions)}
          labels={{
            dropzone: c.dropzone,
            fileHint: c.fileHint,
            dropzoneActive: c.dropzoneActive,
            dropzoneOverlay: c.dropzoneOverlay,
          }}
          onFile={selectFile}
        />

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
            {/* Two downloads share a two-col grid; a lone download (the PDF page) takes
                the full row, matching the CSV-to-QIF tool's single outline button. */}
            <div className={downloadFormats.length > 1 ? 'grid grid-cols-1 gap-2 sm:grid-cols-2' : 'flex flex-col gap-2'}>
              {downloadFormats.map((format) => (
                <Button
                  key={format}
                  variant="outline"
                  className="w-full"
                  onClick={() => downloadBlob(
                    format === 'pdf'
                      ? toPdf(transactions, headers, meta)
                      : format === 'xlsx' ? toXlsx(transactions, headers) : toCsv(transactions, headers),
                    `${baseName}.${format}`,
                  )}
                >
                  <Download className="mr-2 size-4" />
                  {format === 'pdf' ? c.downloadPdf : format === 'xlsx' ? c.downloadExcel : c.downloadCsv}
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
