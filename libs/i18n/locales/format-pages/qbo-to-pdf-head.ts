import type { ConverterCopy } from '@/components/qbo/qbo-converter'

export const qboToPdfHead = {
  metadata: {
    title: 'QBO to PDF Converter – Ready to Print and File',
    description: 'A printable PDF statement built from your QBO file, in your browser: the file\'s own period and closing balance, one row per transaction, a running balance.',
  },
  hero: {
    title: 'QBO to PDF Converter',
    subtitle: 'A QBO file becomes a document you can read, print and keep, drawn in this tab from the file\'s own period, balance and rows.',
  },
  faq: {
    title: 'Questions About QBO to PDF',
    items: [
      {
        question: 'Is my QBO file uploaded anywhere?',
        answer: 'No. The statement is drawn in this tab: the browser reads the file and builds the PDF, and there is no server in the flow for the file to land on.',
      },
      {
        question: 'Can I sort or add up the numbers in the PDF?',
        answer: 'No. A PDF page is a document, not a spreadsheet: nothing here sorts, sums or filters, because a PDF has no cells to compute with. The same rows as a working table are one conversion away.',
        answerLink: { lead: 'When the numbers have to be worked, ', text: 'the QBO to CSV converter', tail: ' writes them as a table you can use.', to: '/qbo-to-csv' },
      },
      {
        question: 'What characters survive into the PDF?',
        answer: 'The ones the built-in fonts can draw: Latin-1, which covers accented European names. A payee written in anything wider, such as Chinese, arrives in the PDF as a question mark. That is the format\'s stated limit, not this site\'s error, and the CSV and XLSX exports keep every character.',
      },
      {
        question: 'Where do the period and the closing balance come from?',
        answer: 'From the statement\'s own wrapper records, not from anywhere else. A QBO file names its period and, when the bank supplied one, a closing balance; the converter reads those and computes a running balance row by row. A file that carries no closing balance produces a PDF with no balance line at all.',
      },
      {
        question: 'Why are the rows in chronological order?',
        answer: 'A running balance only reads correctly oldest first. The statement lists rows by date, oldest to newest, whichever order the file happened to write them in, and ties keep the file\'s own order.',
      },
      {
        question: 'Do I need an account or a subscription?',
        answer: 'No. The conversion is free, the statement carries no watermark, and no account exists anywhere in the flow.',
      },
    ],
  },
}
