import { qifToPdfHead } from './qif-to-pdf-head'

/**
 * The `/qif-to-pdf` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./qif-to-pdf-head`, spread in below so the renderer still receives one object.
 *
 * This page's own argument, different from every sibling's: QIF is the old open interchange
 * format that some banks and plenty of programs still hand out, and it carries rows without
 * balances. The register this page prints is the rows the reader reads, under the file's own conventions: the converter
 * prints no balance and computes none, where a report would sum one up. Every claim below is
 * checked against the reader in `lib/qbo/qif.ts` and the writer in `lib/qbo/pdf.ts`.
 */
export const qifToPdf = {
  ...qifToPdfHead,
  converter: {
    uploadTitle: 'Convert your QIF file',
    uploadDescription: 'A printed register comes out of this tab.',
    dropzone: 'Drag and drop your .qif file here, or click to browse',
    fileHint: 'One file at a time, read in this tab and never uploaded.',
    dropzoneActive: 'Release the file to convert it',
    dropzoneOverlay: 'Release the file anywhere on this page to load it.',
    convert: 'Convert QIF file',
    converting: 'Printing the register...',
    downloadPdf: 'Download PDF',
    removeFile: 'Remove file',
    privacy: 'Printed in this tab from a file that stays in it.',
    success: 'Your register is ready from {count} transactions.',
    investmentNotice: 'This file reads as a brokerage record set, so the register prints only its cash transactions.',
    errors: {
      invalidFile: 'A register is printed from a .qif file, and the file chosen is not one.',
      noTransactions: 'The file was read, but it carries no transaction records to put on a register.',
      noTransactionsInvestment: 'This reads as a brokerage record set, and its trades are not rows a register prints.',
    },
  },
  howTo: {
    title: 'How to Convert QIF to PDF',
    intro: 'A QIF to PDF conversion is the shortest trip in this family: the file is a list of transactions in plain text, and the register prints that list the way a checkbook reads. Nothing needs installing, nobody asks you to sign in, and the file is read and printed without leaving this browser tab.',
    steps: [
      'Choose the .qif file you have; the converter reads its records straight away, with no columns to match and no settings to pick.',
      'Let the register build in this tab: one row per transaction, listed oldest first, the category and memo riding along where the file gives them.',
      'Download the PDF and print or file it; the register keeps the rows the file carried, and adds nothing the file never stated.',
    ],
    closing: 'What the register will not do is hand you a balance: QIF records carry no running balance, and this converter prints no balance and computes none either. A register that adds itself up is a different document, and the spreadsheet pages make that one when you need it.',
  },
  about: {
    title: 'What Is a QIF File, and What Does This Page Print From One?',
    body: 'QIF is the Quicken Interchange Format, and it predates the formats around it: an open specification for reading and writing financial data, still produced by some banks and plenty of programs long after newer formats arrived. What it carries is the rows of an account — date, amount, payee, memo, category — with no running balance among them and no statement summary above them. A QIF to PDF conversion prints those rows as a register: readable on paper, oldest first, honest about being nothing more than the file\'s own list. The records never answered where the balance ended, and the paper does not pretend they did.',
    bodyLink: { lead: 'A working spreadsheet of the same rows is on the QIF to Excel page; the plainest row set of all is what ', text: 'the QIF to CSV converter', tail: ' produces.', to: '/qif-to-csv' },
    citation: {
      lead: 'The definition is the format\'s own, as the reference on it records: ',
      text: 'Quicken Interchange Format (QIF) is an open specification for reading and writing financial data to media (i.e. files)',
      tail: '.',
      href: 'https://en.wikipedia.org/wiki/QIF',
    },
  },
  format: {
    title: 'What the Printed Register Contains',
    body: 'The register is built from one kind of fact only: the transaction records the file carries. Everything on the page traces to a record, and every column traces to a field the reader takes from one.',
    points: [
      { title: 'QIF\'s own columns', body: 'Date, amount, payee, memo, category and reference, in place of the type column the newer formats use: QIF has no type field, so the register does not draw one. Dates the reader can parse print as YYYY-MM-DD, and dates it cannot print as the file wrote them.' },
      { title: 'An Account column, only when earned', body: 'QIF names an account in its section headers, and a file exported from a single register usually names none. The column appears when the records carry accounts and stays out when they do not, because a column that is empty on every row is noise, not information.' },
      { title: 'No balances, by design', body: 'The register prints no balance and computes none. The records carry no running balance, and inventing one from nothing would put a number on paper that neither the file nor the converter earned.' },
    ],
  },
  troubleshooting: {
    title: 'When the PDF Does Not Match What You Handed It',
    intro: 'The register keeps only what the file gives it, and it says so in the ways below rather than papering over a gap. Most of these are the format being itself.',
    items: [
      { title: 'There is no balance column', body: 'That is the register\'s design, not a fault: QIF records carry no balance, and the converter prints no totals it did not read. If the numbers have to be worked, the spreadsheets make the working copy.' },
      { title: 'A name prints as question marks', body: 'The register draws with the fonts every PDF reader has, which cover Latin-1 and nothing wider. A name the fonts cannot draw arrives as question marks; the spreadsheet exports keep it whole.' },
      { title: 'The amounts look smaller than the bank\'s', body: 'Readable amounts print as numbers, and numbers lose their dressing: cents that the file wrote as .00 print bare, and thousands separators do not survive into a numeric column. The value is the file\'s; the display is a number\'s.' },
      { title: 'A transaction with categories shows once, not twice', body: 'QIF can split one transaction across several category lines. The register prints the transaction once, under its main record, with the main category; the split detail does not reach the paper.' },
    ],
  },
  useCases: {
    title: 'When a Register on Paper Is the Point',
    intro: 'The rows in this PDF are the rows the other exports hold. What changes is the destination: these are the moments that call for a plain list on paper.',
    items: [
      'Print the register for a binder that already holds the bank\'s paper statements, so the year reads the same way page after page.',
      'Hand a bookkeeper a list they can tick against their own ledger, with nothing on it to reconcile but the rows themselves.',
      'File the export alongside an older archive: this format outlived its own replacements, and so will the paper.',
      'Read the activity on a machine with no financial software at all, which is where a .qif usually lands.',
    ],
  },
  cta: { title: 'Print the rows your QIF carries', subtitle: 'Free, drawn in this tab, and the register is the file\'s own.', button: 'Convert my QIF file now' },
}
