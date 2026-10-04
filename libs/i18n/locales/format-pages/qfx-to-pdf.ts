import { qfxToPdfHead } from './qfx-to-pdf-head'

/**
 * The `/qfx-to-pdf` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./qfx-to-pdf-head`, spread in below so the renderer still receives one object.
 *
 * This page's own argument, different from every sibling's: the .qfx is the file the BANK
 * chose, not the reader — a Web Connect download nothing on a plain machine opens, and this
 * page answers it with a printed statement rather than a spreadsheet. Every claim below is
 * checked against the writer in `lib/qbo/pdf.ts` and the statement parser it feeds.
 */
export const qfxToPdf = {
  ...qfxToPdfHead,
  converter: {
    uploadTitle: 'Convert your QFX file',
    uploadDescription: 'A printable statement comes out of this tab.',
    dropzone: 'Drag and drop your .qfx file here, or click to browse',
    fileHint: 'One file at a time, read in this tab and never uploaded.',
    dropzoneActive: 'Release the file to convert it',
    dropzoneOverlay: 'Release the file anywhere on this page to load it.',
    convert: 'Convert QFX file',
    converting: 'Building the statement...',
    downloadPdf: 'Download PDF',
    removeFile: 'Remove file',
    privacy: 'Drawn in this tab; the file never leaves it.',
    success: 'Your statement is ready from {count} transactions.',
    investmentNotice: 'This file reads as a brokerage statement, so the PDF draws only its cash transactions.',
    errors: {
      invalidFile: 'That is not a .qfx file, so there is nothing here for this converter to print.',
      noTransactions: 'The file was read, but it carries no transaction records to put on a statement.',
      noTransactionsInvestment: 'This reads as a brokerage statement, and the trades inside it are not what this converter prints.',
    },
  },
  howTo: {
    title: 'How to Convert QFX to PDF',
    intro: 'A QFX to PDF conversion is one job, no setup: a bank\'s QFX download goes into this tab, and what comes out is a statement that reads on paper the way a bank statement should. No Quicken install stands between the download and the printout, no account stands in front of the button, and no copy of the file exists anywhere but this browser.',
    steps: [
      'Choose the .qfx file your bank gave you; the account, period and any closing balance it declares are read straight away.',
      'Let the statement build in this tab: every transaction record becomes a row, listed oldest first so the balance column walks correctly.',
      'Download the PDF and print or file it; the header speaks in the facts the file itself declared, nothing invented to fill a line.',
    ],
    closing: 'The balance line under the header appears only when the file carried a closing balance, and the rows keep one row per transaction record either way. Printing is the whole point of this page; sorting and summing are the spreadsheets\' job, and the FAQ points you to them.',
  },
  about: {
    title: 'What Is a QFX File, and What Does This Page Do With One?',
    body: 'When you pick the Quicken-style download on a bank\'s website, the file that arrives is a QFX, and on a machine with no financial software it sits there unopened, because the operating system has nothing that claims it. This page turns the download into paper: the statement is drawn in this tab from the records the file carries, laid out like a bank statement with the account and period it names, ready to print, staple, hand over or archive. The reader never chose this format; the bank did. Fixing that costs nothing but a tab.',
    bodyLink: { lead: 'If what arrived is a .qbo instead (QuickBooks\' own export), ', text: 'the QBO to PDF page', tail: ' handles that file.', to: '/qbo-to-pdf' },
    citation: {
      lead: 'The name itself is the format\'s own description, as the maker of the file type says directly: ',
      text: 'QFX stands for Quicken File eXchange. It is used by many financial institution websites to transfer information from their website',
      tail: '.',
      href: 'https://info.quicken.com/win/importing-files-from-your-bank/',
    },
  },
  format: {
    title: 'What the Printed Statement Contains',
    body: 'A bank statement on paper carries three layers: who and when the statement is about, the rows of activity, and the balances that tie the rows to the account. A QFX to PDF conversion draws all three, each from the place the file actually states it.',
    points: [
      { title: 'The header, from the file\'s own wrapper', body: 'The account, the period, and the count of records come from the statement wrapper inside the file. When the wrapper also declares a closing balance, a line under the header says so; when it does not, no such line is drawn, because a balance nobody stated has no place on paper.' },
      { title: 'The rows, one per record', body: 'Every transaction record the file carries becomes one row: date, type, amount, payee, memo, reference and account, oldest first so the activity reads the way a register does. A record the reader cannot fully parse keeps its text rather than disappearing.' },
      { title: 'The running balance, earned', body: 'With a declared closing balance on hand, the column beside the rows walks backward from it through every row, so each line carries the balance that the activity up to it produces. It ends on the number the file declared — or, where an amount cannot be read, it goes blank from there rather than guessing.' },
    ],
  },
  troubleshooting: {
    title: 'When the PDF Does Not Look the Way You Expected',
    intro: 'Most surprises in a QFX to PDF conversion are the format being honest about what the file gave it. Each of these is something the statement does on purpose when the file does not cooperate.',
    items: [
      { title: 'A payee shows as question marks', body: 'That name was written in characters the built-in fonts cannot draw, so the drawing replaced them instead of guessing. The spreadsheet exports keep the name whole if the name matters to you.' },
      { title: 'There is no balance column', body: 'The file declared no closing balance, so there was nothing for the chain to walk from. The rows are all on the page; the column is left out rather than drawn from an invented starting point.' },
      { title: 'The file loads but no rows appear', body: 'An empty download: some banks hand out a preview file with no records in it, and some hand out a header-only stub when the account has no activity in the period. The success line counts every record read; a count of zero is the file\'s own content, not a lost table.' },
      { title: 'The picked file will not load', body: 'The converter reads .qfx and its .ofx dialect. A .qbo is QuickBooks\' export, a .qif is Quicken\'s older interchange file, and both belong to their own pages rather than this one.' },
    ],
  },
  useCases: {
    title: 'When a Printout Is the Point',
    intro: 'The rows in this PDF are the same rows a spreadsheet export holds. What changes is the destination, and a QFX to PDF conversion fits the moments that call for a statement on paper rather than a working table.',
    items: [
      'Close out a month for the accountant: a PDF of the period they can open and read anywhere, with the balances already in the margins.',
      'Answer a dispute or a request with a document, not a data file — the bank\'s own download, turned into something the other side can read without asking what opens it.',
      'Fill the year-end binder. Rows oldest first, balance walking down the right edge: the paper reads like the bank statements beside it.',
      'Open your own statement on the one machine in the house with no financial software on it — which, for a .qfx, would otherwise be none of them.',
    ],
  },
  cta: { title: 'Turn the bank\'s QFX into a statement', subtitle: 'Free, drawn in this tab, and the account reads the way the bank wrote it.', button: 'Convert my QFX file now' },
}
