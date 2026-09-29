/**
 * What `/qbo-to-csv`'s `<head>` reads: the title and description, the hero title and the FAQ
 * entries that feed the JSON-LD. Nothing else.
 *
 * `head` is evaluated as part of the route config, and that part rides in the entry chunk — so
 * whatever `head` reads is downloaded by every visitor, including the ones who never open this
 * page. The page's prose is in `./qbo-to-csv.ts`, which only the component imports, so it arrives
 * with the page instead. Add a block here the moment `head` starts reading it.
 */
export const qboToCsvHead = {
  metadata: {
    title: "QBO to CSV Converter – Export Transactions",
    description: "Turn a QuickBooks QBO file into a clean QBO to CSV download in your browser. One row per transaction for a spreadsheet, database, or accounting tool. Free.",
  },
  hero: { title: "QBO to CSV Converter", subtitle: "Convert a QuickBooks QBO file into a clean CSV transaction table in your browser." },
  faq: {
    title: "QBO to CSV Questions",
    items: [
      { question: "How do I convert QBO to CSV?", answer: "Choose a .qbo file, run the conversion in your browser, and download the CSV result." },
      { question: "What fields are included in the CSV?", answer: "The output can include date, transaction type, amount, name, memo, transaction ID, and account from each parsed transaction." },
      { question: "Can I open the CSV in Excel?", answer: "Yes. CSV is a standard table format that Excel and many other spreadsheet applications can open." },
      { question: "Is my QBO file uploaded?", answer: "No. The QBO file is processed locally in your browser and is not uploaded to our server." },
      { question: "Why do my CSV columns show up misaligned?", answer: "The export uses a comma as the separator. If your spreadsheet imports a different delimiter, the columns shift. Choose comma as the delimiter when you import and the rows align." },
      { question: "Should I choose CSV or XLSX?", answer: "Choose CSV for a simple import or data handoff. Choose XLSX when you want to continue working in an Excel workbook." }
    ]
  }
}
