import { qboToCsvHead } from './qbo-to-csv-head'

/**
 * The `/qbo-to-csv` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./qbo-to-csv-head`, spread in below so the renderer still receives one object.
 */
export const qboToCsv = {
  ...qboToCsvHead,
  howTo: {
    title: "How to Convert QBO to CSV",
    intro: "Use the converter when you need transaction values in a simple format that another spreadsheet, database, script, or accounting tool can import.",
    introLink: null,
    steps: ["Choose your .qbo file", "Run the conversion in your browser", "Download the CSV file"],
    closing: "The CSV contains one row per transaction and the fields read from the source file. You can open it in a spreadsheet, import it into a database, or pass it to another tool that works with comma-separated values."
  },
  about: {
    title: "What Is a QBO to CSV Conversion?",
    body: "QBO is a bank transaction format used by QuickBooks, while CSV is a plain-text table understood by many applications. Converting QBO to CSV gives you a portable copy of the transaction rows without wrapping them in a proprietary accounting workflow. This is useful when the next step is an import, a script, a data check, or a spreadsheet that does not need workbook formatting. The converter reads the QBO file locally, extracts the transaction records it can parse, and prepares a CSV download in your browser.",
    bodyLink: { lead: "If your statement arrives as an .ofx rather than a .qbo, ", text: "OFX to Excel", tail: " handles that format.", to: "/ofx-to-excel" },
  },
  useCases: {
    title: "When CSV Is the Right Output",
    intro: "CSV is a practical choice when you want the data to move cleanly between tools.",
    introLink: { lead: "If the program at the other end is asking for a .qif rather than a table, ", text: "CSV to QIF", tail: " turns the same rows into one.", to: "/csv-to-qif" },
    items: ["Import transaction rows into a database or reporting tool", "Open the data in a spreadsheet without carrying workbook styling", "Pass a simple table to a script or data-processing workflow", "Send a lightweight transaction export to an accountant or teammate", "Keep the source values easy to inspect and transform"]
  },
  format: {
    title: "What the CSV Contains",
    body: "Each parsed transaction becomes a row. The exported table includes the date, transaction type, amount, name, memo, transaction ID, and account when those values are present in the QBO record. CSV is intentionally simple: it does not create formulas, multiple worksheets, or presentation formatting. That makes it a good handoff format",
    bodyLink: { lead: "— use ", text: "QBO to XLSX", tail: " when your next step is a formatted Excel workbook.", to: "/qbo-to-xlsx" },
    points: [
      { title: "Plain-text table", body: "CSV stores rows and values in a format that many spreadsheets, databases, and scripts can read." },
      { title: "One transaction per row", body: "The converter maps each parsed QBO transaction to a row so you can filter or transform the data elsewhere." },
      { title: "Local processing", body: "The file is parsed in your browser and its QBO contents are not uploaded to our server." },
      { title: "Single-file workflow", body: "The current version handles one QBO file at a time and does not modify the original file." }
    ]
  },
  troubleshooting: {
    title: "Why CSV Columns Look Off, and How to Fix It",
    intro: "CSV is a plain-text format, so how it opens depends on the delimiter and the character encoding your spreadsheet assumes. The exported file is UTF-8 with a byte-order mark to help Excel read it correctly, but a few settings can still push columns into the wrong cells.",
    items: [
      { title: "Check the delimiter when you import", body: "This export separates columns with a comma. If every transaction lands in one cell, your spreadsheet is splitting on a different character. When you import, pick comma as the delimiter and the rows line up." },
      { title: "Why accented names and symbols matter", body: "The file begins with a UTF-8 byte-order mark, which is what tells Excel to read accented names and currency symbols correctly. If you see odd characters instead of a name, the file was opened with the wrong encoding rather than saved with bad data." },
      { title: "Open it explicitly instead of double-clicking", body: "In some regions a double-click opens the file in a locale-aware editor that assumes a semicolon separator. Open the CSV inside your spreadsheet and set the import options yourself, choosing comma and text format for the ID and account columns so no value loses its formatting." }
    ],
    citation: {
      lead: "The record format our export follows is the one RFC 4180 documents: \"Each record is located on a separate line, delimited by a line break (CRLF).\" See ",
      text: "RFC 4180",
      tail: " (IETF, October 2005).",
      href: "https://www.rfc-editor.org/rfc/rfc4180.html",
    }
  },
  scenarios: {
    title: "Ways to Put the CSV to Work",
    intro: "Because CSV is just plain rows, it fits into almost any tool that expects a table. A few everyday situations where the export saves time:",
    items: [
      "Reconcile in the spreadsheet you already use. Drop the rows into Google Sheets or Excel for a quick look at pending and posted transactions before you attach them to a client or a report.",
      "Feed an existing script or connector. If you already run a small bookkeeping script or a data connector, the rows go straight in without reformatting into a workbook first — no styling, just values.",
      "Send a lightweight export to your accountant. A CSV is easy to review and easy to pull into whatever tool your accountant prefers, without forcing them to use your own workbook layout."
    ]
  },
  cta: { title: "Convert your QBO file to CSV", subtitle: "Free to use, processed locally, and ready for the next tool in your workflow.", button: "Convert QBO to CSV now" }
}
