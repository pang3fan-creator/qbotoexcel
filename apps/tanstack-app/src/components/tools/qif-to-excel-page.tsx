import { QboConverter, type ConversionResult } from '@/components/qbo/qbo-converter'
import { ToolHero } from '@/components/tool-hero'
import { PAGE_PATHS, breadcrumbTrail } from '@/lib/breadcrumbs'
import { QIF_EXTENSIONS } from '@/lib/qbo/extensions'
import { parseQif, qifHeaders } from '@/lib/qbo/qif'
import { useTranslation } from '@/hooks/use-translation'

const parseQifFile = (text: string): ConversionResult => {
  const { transactions, investment } = parseQif(text)
  return { transactions, headers: qifHeaders(transactions), investment }
}

/**
 * The QIF page.
 *
 * Written as its own page rather than through the format-page renderer, and not as a copy of a
 * sibling: the OFX/QBO pages drifted into one template between them precisely because each new
 * one started as a copy of the last. It shares the hero band, which is a design element, and
 * nothing else — the columns it writes differ from every other page, because QIF does.
 *
 * The copy is still a placeholder; the hero stands alone until that lands.
 */
export function QifToExcelPage() {
  const { t } = useTranslation()
  const page = t.qifToExcel
  const trail = breadcrumbTrail(t, PAGE_PATHS.qifToExcel)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ToolHero trail={trail} title={page.hero.title} subtitle={page.hero.subtitle}>
        <QboConverter
          outputFocus="xlsx"
          extensions={QIF_EXTENSIONS}
          copy={page.converter}
          parse={parseQifFile}
        />
      </ToolHero>
    </div>
  )
}
