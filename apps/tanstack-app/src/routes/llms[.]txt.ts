import { config } from '@config'
import { createFileRoute } from '@tanstack/react-router'
import { getTranslations } from '@/lib/seo'

/**
 * The `/llms.txt` file: a curated, Markdown overview of the site for AI agents
 * (see llmstxt.org). Served like `robots.txt` and `sitemap.xml` — same handler
 * shape, same cache headers, URLs derived from `config.app.baseUrl` so the host
 * is never hardcoded. The body is assembled line by line to match the array-join
 * style of those two sibling routes.
 *
 * Prices and availability are read from the same translations the pricing page
 * uses, so a plan change cannot leave this file telling agents something stale.
 * The plan data in `config/payment.ts` is unrelated template leftover — never
 * source anything here from it.
 */
export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () => {
        const pageUrl = (path: string) => new URL(path, config.app.baseUrl).href
        const { app } = config
        const { pricing } = getTranslations(app.i18n.defaultLocale)

        const body = [
          `# ${app.name}`,
          '',
          `> ${app.name} converts QuickBooks \`.qbo\`, bank \`.ofx\`, Quicken \`.qfx\` and Quicken \`.qif\` transaction files into Excel (XLSX) or CSV, entirely in the browser — no upload, no account, and no cost for single-file conversions. A CSV can also be turned back into a \`.qif\` file.`,
          '',
          `${app.name} is a free, browser-based file converter. Files are parsed locally with JavaScript, so transaction data never leaves the user's device and nothing is uploaded to a server. There is no sign-up, no per-file fee, and no limit on single-file conversions.`,
          '',
          'Each converted transaction becomes one row, and the header row carries readable column names: the `.qbo`, `.ofx` and `.qfx` converters write `Date`, `Type`, `Amount`, `Name`, `Memo`, `Transaction ID` and `Account`. The `.qif` converter writes `Date`, `Amount`, `Name`, `Memo`, `Category`, `Transaction ID` and `Account`, because QIF carries a category and has no transaction-type field; its `Account` column is written only when the file names accounts. Dates are written as `YYYY-MM-DD` text; the amount is the only numeric column.',
          '',
          'A `.qbo` file is a bank transaction file used by QuickBooks; an `.ofx` file is the equivalent bank statement format. Both are transaction streams, not full ledger backups.',
          '',
          '## Converters',
          '',
          `- [QBO to Excel converter](${pageUrl('/')}): Convert a QuickBooks \`.qbo\` file to XLSX or CSV in the browser.`,
          `- [QBO to CSV](${pageUrl('/qbo-to-csv')}): Output a plain CSV transaction table from a \`.qbo\` file.`,
          `- [QBO to XLSX](${pageUrl('/qbo-to-xlsx')}): Output an Excel-compatible \`.xlsx\` workbook from a \`.qbo\` file.`,
          `- [OFX to Excel](${pageUrl('/ofx-to-excel')}): Convert a bank \`.ofx\` statement to XLSX or CSV.`,
          `- [QBO to PDF](${pageUrl('/qbo-to-pdf')}): Draw a printable PDF statement out of a QuickBooks \`.qbo\` file, with the file\'s own period and balances.`,
          `- [QFX to PDF](${pageUrl('/qfx-to-pdf')}): Turn a bank\'s \`.qfx\` download into a printable PDF statement, drawn in the browser with the file\'s own period and balances.`,
          `- [QIF to PDF](${pageUrl('/qif-to-pdf')}): Print a \`.qif\` file\'s transactions as a readable PDF register, with no balances added.`,
          `- [OFX to CSV](${pageUrl('/ofx-to-csv')}): Read a bank \`.ofx\` or \`.qfx\` statement into a plain \`.csv\` table.`,
          `- [OFX to XLSX](${pageUrl('/ofx-to-xlsx')}): Convert a bank \`.ofx\` statement to an Excel-compatible \`.xlsx\` workbook.`,
          `- [QFX to Excel](${pageUrl('/qfx-to-excel')}): Convert a Quicken \`.qfx\` statement to XLSX or CSV.`,
          `- [QIF to Excel](${pageUrl('/qif-to-excel')}): Convert a Quicken \`.qif\` file to XLSX or CSV.`,
          `- [QIF to CSV](${pageUrl('/qif-to-csv')}): Read a Quicken \`.qif\` file into a plain \`.csv\` table.`,
          `- [CSV to QIF](${pageUrl('/csv-to-qif')}): Turn a spreadsheet \`.csv\` into a Quicken \`.qif\` file.`,
          '',
          '## Pricing',
          '',
          `- [Pricing](${pageUrl('/pricing')}): ${pricing.free.name} — ${pricing.free.price}, ${pricing.free.tagline.toLowerCase()}: ${pricing.free.features.join('. ')}. ${pricing.pro.name} — ${pricing.pro.price}, ${pricing.pro.badge.toLowerCase()}: ${pricing.pro.features.join('. ')}.`,
          '',
          '## About',
          '',
          `- [About ${app.name}](${pageUrl('/about')}): What the converter does, why it exists, and how the browser-only conversion works.`,
          '',
          '## Legal',
          '',
          `- [Privacy policy](${pageUrl('/privacy')}): Files are processed locally in the browser and are never uploaded.`,
          `- [Terms of service](${pageUrl('/terms')}): Terms governing use of the converter.`,
          '',
          '## Optional',
          '',
          '- [Contact](mailto:hello@qbotoexcel.com): Support email.',
          '',
        ].join('\n')

        return new Response(body, {
          headers: {
            'Cache-Control': 'public, max-age=3600, s-maxage=86400',
            'Content-Type': 'text/markdown; charset=utf-8',
          },
        })
      },
    },
  },
})
