import { ToolHero } from '@/components/tool-hero'
import { CsvToQifTool } from '@/components/tools/csv-to-qif-tool'
import { PAGE_PATHS, breadcrumbTrail } from '@/lib/breadcrumbs'
import { useTranslation } from '@/hooks/use-translation'

/**
 * The CSV to QIF page.
 *
 * Its own page, not a copy of a sibling — see the note on the QIF page. It shares the hero band
 * and nothing else; the tool it puts in that band runs in the opposite direction from every
 * other tool here and needs a column-mapping step, which that tool owns.
 *
 * The copy is still a placeholder; the hero stands alone until that lands.
 */
export function CsvToQifPage() {
  const { t } = useTranslation()
  const page = t.csvToQif
  const trail = breadcrumbTrail(t, PAGE_PATHS.csvToQif)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ToolHero trail={trail} title={page.hero.title} subtitle={page.hero.subtitle}>
        <CsvToQifTool copy={page.tool} />
      </ToolHero>
    </div>
  )
}
