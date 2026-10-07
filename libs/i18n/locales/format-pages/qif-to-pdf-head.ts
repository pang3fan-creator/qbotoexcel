export const qifToPdfHead = {
  metadata: {
    title: 'QIF to PDF Converter – A Register, Not a Report',
    description: 'A QIF file turns into a printable PDF register in this tab: the rows the file carries, printed as a statement, with no balances added that the file never had.',
  },
  hero: {
    title: 'QIF to PDF Converter',
    subtitle: 'QIF gives you rows, not balances. This tab prints those rows as a clean register: readable, printable, and nothing computed on the way.',
  },
  faq: {
    title: 'Questions About QIF to PDF',
    items: [
      {
        question: 'Why is there no balance column?',
        answer: 'The converter prints the rows it reads and computes no totals and no balance. A register is a list of transactions, and that is what the PDF is: adding a balance column would mean manufacturing a summary the file itself never carried. The spreadsheets on the other pages are where totals belong.',
      },
      {
        question: 'What is a QIF file?',
        answer: 'The Quicken Interchange Format: an open specification for reading and writing financial data files, older than OFX and still handed out by some banks and plenty of programs. It carries the rows of an account and no running balance between them: no period, no currency marking, no per-transaction balance for a converter to walk.',
      },
      {
        question: "Why can't the PDF draw some names?",
        answer: 'The register is drawn with the fonts built into every PDF reader, and those fonts cover one character set, Latin-1: accented European letters come out fine. A name in anything wider has no glyph to draw with, so it lands as question marks. The exports on the other pages print the name as written.',
      },
      {
        question: 'Can I use the PDF as an official financial statement?',
        answer: 'The rows on it are the rows your file carried, and nothing else has been added to them. What the printout is worth depends on what the receiving side accepts. It reads like a register on paper, and it is honest about being exactly that.',
      },
      {
        question: 'Can I add the numbers up inside this PDF?',
        answer: 'No. A PDF has no cells, so nothing inside it sorts, sums or filters. The printed register is for reading and filing.',
        answerLink: { lead: 'Summing, filtering and sorting happen on ', text: 'the QIF to Excel page', tail: ', where the rows land in spreadsheet columns that sort and total.', to: '/qif-to-excel' },
      },
      {
        question: 'Does the converter handle multi-account files?',
        answer: 'The register grows an Account column when the file names accounts, and every row keeps its own. A file exported from a single register names none, so the column stays out rather than printing an empty one. The header names the first account the register meets.',
      },
    ],
  },
}
