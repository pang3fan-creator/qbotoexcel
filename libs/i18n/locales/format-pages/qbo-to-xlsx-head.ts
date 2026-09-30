/**
 * What `/qbo-to-xlsx`'s `<head>` reads: the title and description, the hero title and the FAQ
 * entries that feed the JSON-LD. Nothing else.
 *
 * `head` is evaluated as part of the route config, and that part rides in the entry chunk — so
 * whatever `head` reads is downloaded by every visitor, including the ones who never open this
 * page. The page's prose is in `./qbo-to-xlsx.ts`, which only the component imports, so it arrives
 * with the page instead. Add a block here the moment `head` starts reading it.
 */
export const qboToXlsxHead = {
  metadata: {
    title: "QBO to XLSX Converter – Values, Not Formulas",
    description: "Convert a QuickBooks QBO file to a QBO to XLSX workbook in your browser. Each transaction becomes a row in Excel, ready to sort, filter, and total up.",
  },
  hero: { title: "QBO to XLSX Converter", subtitle: "Convert a QuickBooks QBO file into an Excel-compatible XLSX workbook in your browser." },
  faq: {
    title: "QBO to XLSX Questions",
    items: [
      { question: "How do I convert QBO to XLSX?", answer: "Choose a .qbo file, run the conversion in your browser, and download the XLSX result." },
      { question: "Does the XLSX contain formulas?", answer: "No. The current export contains transaction values in one worksheet. You can add your own formulas and summaries in Excel afterward." },
      { question: "How many worksheets are created?", answer: "The current XLSX export contains one worksheet named Transactions." },
      { question: "Can I use the XLSX file in Excel?", answer: "Yes. XLSX is the standard modern workbook format for Excel and compatible spreadsheet applications." },
      { question: "Is my QBO file uploaded?", answer: "No. The QBO file is processed locally in your browser and is not uploaded to our server." },
      { question: "Does the workbook come with formatting or a finished report?", answer: "No. The export creates one plain Transactions worksheet with values only. You add the filters, formulas, and summaries you need in Excel afterward." }
    ]
  }
}
