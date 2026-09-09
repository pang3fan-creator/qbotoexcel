import { useCallback, useRef, useState } from 'react'
import { Download, FileSpreadsheet, UploadCloud, X } from 'lucide-react'
import { Button } from '@libs/react-shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@libs/react-shared/ui/card'
import { useTranslation } from '@/hooks/use-translation'
import { parseQbo, toCsv, toXlsx, type QboTransaction } from '@/lib/qbo/converter'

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

interface QboConverterProps {
  outputFocus?: QboOutputFocus
}

export function QboConverter({ outputFocus = 'both' }: QboConverterProps) {
  const { t } = useTranslation()
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [transactions, setTransactions] = useState<QboTransaction[]>([])
  const [error, setError] = useState('')
  const [isConverting, setIsConverting] = useState(false)

  const selectFile = useCallback((nextFile: File | undefined) => {
    setError('')
    setTransactions([])
    if (!nextFile) return
    if (!nextFile.name.toLowerCase().endsWith('.qbo')) {
      setFile(null)
      setError(t.home.converter.errors.invalidFile)
      return
    }
    setFile(nextFile)
  }, [t])

  const convert = async () => {
    if (!file) return
    setIsConverting(true)
    setError('')
    try {
      const result = parseQbo(await file.text())
      if (!result.length) throw new Error(t.home.converter.errors.noTransactions)
      setTransactions(result)
    } catch (conversionError) {
      setError(conversionError instanceof Error ? conversionError.message : t.home.converter.errors.invalidFile)
      setTransactions([])
    } finally {
      setIsConverting(false)
    }
  }

  const baseName = file?.name.replace(/\.qbo$/i, '') || 'transactions'
  const downloadFormats: Array<'xlsx' | 'csv'> = outputFocus === 'csv'
    ? ['csv', 'xlsx']
    : ['xlsx', 'csv']

  return (
    <Card id="converter" className="shadow-sm">
      <CardHeader>
        <CardTitle>{t.home.converter.uploadTitle}</CardTitle>
        <CardDescription>{t.home.converter.uploadDescription}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <button
          type="button"
          className="flex min-h-48 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-6 text-center transition-colors hover:border-primary hover:bg-muted/30"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => { event.preventDefault(); selectFile(event.dataTransfer.files[0]) }}
        >
          <UploadCloud className="mb-3 size-10 text-muted-foreground" />
          <span className="font-medium">{t.home.converter.dropzone}</span>
          <span className="mt-1 text-sm text-muted-foreground">{t.home.converter.fileHint}</span>
          <input ref={inputRef} type="file" accept=".qbo" className="hidden" onChange={(event) => selectFile(event.target.files?.[0])} />
        </button>

        {file && (
          <div className="flex items-center justify-between rounded-md border p-3 text-sm">
            <span className="flex min-w-0 items-center gap-2"><FileSpreadsheet className="size-4 shrink-0" /><span className="truncate">{file.name}</span></span>
            <Button variant="ghost" size="icon" aria-label={t.home.converter.removeFile} onClick={() => { setFile(null); setTransactions([]); setError('') }}><X className="size-4" /></Button>
          </div>
        )}

        <Button className="w-full" size="lg" disabled={!file || isConverting} onClick={() => void convert()}>
          {isConverting ? t.home.converter.converting : t.home.converter.convert}
        </Button>

        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

        {transactions.length > 0 && (
          <div className="space-y-3 rounded-md border bg-muted/20 p-4">
            <p className="text-sm font-medium">{t.home.converter.success.replace('{count}', String(transactions.length))}</p>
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
                  {format === 'xlsx' ? t.home.converter.downloadExcel : t.home.converter.downloadCsv}
                </Button>
              ))}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-muted-foreground">{t.home.converter.privacy}</p>
      </CardContent>
    </Card>
  )
}
