/**
 * What `/ofx-to-xlsx`'s `<head>` reads: the title and description, the hero title and the FAQ
 * entries that feed the JSON-LD. Nothing else.
 *
 * `head` is evaluated as part of the route config, and that part rides in the entry chunk — so
 * whatever `head` reads is downloaded by every visitor, including the ones who never open this
 * page. The page's prose is in `./ofx-to-xlsx.ts`, which only the component imports, so it arrives
 * with the page instead. Add a block here the moment `head` starts reading it.
 */
export const ofxToXlsxHead = {
  metadata: {
    title: "OFX to XLSX Converter – One Clean Sheet",
    description: "Convert a bank .ofx statement into a real .xlsx workbook: one clean sheet, sortable dates, actual numbers. Free, and the file never leaves your browser.",
  },
  hero: {
    title: "OFX to XLSX Converter",
    subtitle: "Convert OFX to XLSX in your browser and get a workbook with one clean sheet: sortable dates and amounts as actual numbers.",
  },
  faq: {
    title: "Questions About OFX Files",
    items: [
      { question: "How do I convert OFX to XLSX?", answer: "Choose your .ofx or .qfx file, let the browser parse it, then download the .xlsx. No sign-up, nothing uploaded." },
      { question: "Why won't my OFX file open in Excel directly?", answer: "OFX is a statement stream (tagged records, not a table), so Excel reads it as raw text instead of rows. Your bank exports it next to PDF and CSV; converting it flattens those records into columns." },
      { question: "Is OFX to XLSX different from OFX to Excel?", answer: "Same conversion, two names. This page covers the file you get back: its format, columns, and where it opens. The OFX to Excel guide covers what to do with the numbers once they are in Excel." },
      { question: "Are the amounts in the workbook real numbers, or text?", answer: "Real numbers. The Amount column holds signed numeric values, so SUM, sorting, and charts work. Dates are different: they are YYYY-MM-DD text, which sorts correctly but is not an Excel date value." },
      { question: "Is my bank statement uploaded anywhere?", answer: "No. The workbook is assembled in your browser's memory; no part of the statement is sent to a server. Close the tab and it is gone." },
      {
        question: "I have a .qbo file instead. Can I use this?",
        answer: "No. .qbo is QuickBooks' own dialect; this page reads .ofx and .qfx only. For .qbo, use the ",
        answerLink: { text: "QBO to XLSX", tail: " converter instead.", to: "/qbo-to-xlsx" }
      }
    ]
  }
}
