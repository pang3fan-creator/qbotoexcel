import type { ConverterCopy } from '@/components/qbo/qbo-converter'

export const qfxToPdfHead = {
  metadata: {
    title: 'QFX to PDF Converter – Quicken Not Required',
    description: 'The bank\'s download hands you a .qfx nothing on the machine opens. This tab turns it into a printable PDF statement: account, period, balances included.',
  },
  hero: {
    title: 'QFX to PDF Converter',
    subtitle: 'The bank hands you a .qfx and nothing on the machine opens it. This tab draws the statement itself: printable, readable, and no Quicken required.',
  },
  faq: {
    title: 'Questions About QFX to PDF',
    items: [
      {
        question: 'Do I need Quicken installed to convert a QFX file?',
        answer: 'No. Quicken plays no part in this conversion: the browser reads the file and draws the statement from the records inside it. A machine with nothing but this tab produces the same PDF as one with Quicken on it.',
      },
      {
        question: 'What is a QFX file?',
        answer: 'It is what a bank hands out on a Web Connect download. QFX stands for Quicken File eXchange, and many financial institution websites use it to move their statement data across; it reads here the way an OFX statement reads, because QFX is OFX with Intuit\'s own fields added.',
      },
      {
        question: 'Why are the transactions in date order?',
        answer: 'Because the balance column walks forward, and a balance only reads correctly oldest first. The statement lists every row by date, whichever order the file wrote them in, and rows sharing a date keep the file\'s own order between them.',
      },
      {
        question: 'Why does a payee name show as question marks?',
        answer: 'The statement is drawn with the fonts every PDF reader already has, and those cover Latin-1: accented European letters print as written, and a name written in anything wider, such as Chinese, arrives as question marks. That is the format\'s stated limit, said here rather than hidden; the spreadsheet exports keep every character.',
      },
      {
        question: 'Can I sort or total inside this PDF?',
        answer: 'No. A PDF has no cells, so nothing inside it sorts, sums or filters: the printed statement is for reading and filing. The same rows as a working table are one conversion away.',
        answerLink: { lead: 'For the working copy, ', text: 'the QFX to Excel page', tail: ' writes the rows with typed columns.', to: '/qfx-to-excel' },
      },
    ],
  },
}
