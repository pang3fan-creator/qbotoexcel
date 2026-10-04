import { ofxToXlsxHead } from './ofx-to-xlsx-head'

/**
 * The `/ofx-to-xlsx` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./ofx-to-xlsx-head`, spread in below so the renderer still receives one object.
 */
export const ofxToXlsx = {
  ...ofxToXlsxHead,
  converter: {
    uploadTitle: "Upload your OFX or QFX file",
    uploadDescription: "Drop an OFX or QFX file here or choose one from your device.",
    dropzone: "Drag and drop your .ofx or .qfx file here, or click to browse",
    fileHint: "Your file is processed locally and never uploaded.",
    dropzoneActive: "Release the file to convert it",
    dropzoneOverlay: "Release the file anywhere on this page to load it.",
    convert: "Convert OFX file",
    converting: "Converting...",
    downloadExcel: "Download Excel",
    downloadCsv: "Download CSV",
    removeFile: "Remove file",
    privacy: "Your financial data stays in your browser.",
    success: "Converted {count} transactions successfully.",
    investmentNotice: "This is an investment statement, so only its cash transactions are included.",
    errors: {
      invalidFile: "Please choose a valid OFX or QFX file.",
      noTransactions: "No transactions were found in this OFX or QFX file.",
      noTransactionsInvestment: "No transactions were found. This looks like an investment statement — only its cash transactions can be converted, and this file has none."
    }
  },
  howTo: {
    title: "How to Convert OFX to XLSX",
    intro: "An .ofx file is a statement, not a spreadsheet. Excel will not open it cleanly, and retyping the rows is nobody's idea of a good afternoon. This converter reads it in your browser and hands back a real workbook.",
    introLink: { lead: "If you would rather start from the other end (what to do with the numbers once they are in Excel), the ", text: "OFX to Excel", tail: " guide covers that.", to: "/ofx-to-excel" },
    steps: ["Choose your .ofx or .qfx file, or drag it onto the drop area", "Let the browser parse the statement; nothing is uploaded", "Download the .xlsx and open it in Excel, Sheets, or Calc"],
    closing: "The download is a single worksheet named Transactions, one row per statement line. No sign-up, no upload: the file stays on your machine."
  },
  about: {
    title: "What Is an XLSX File?",
    body: "XLSX is the workbook format Excel has saved to by default since 2007. Under the hood it is a package of XML files zipped together, which is what lets a workbook store numbers as numbers, keep several sheets, and carry formatting. This converter writes one sheet, named Transactions, and nothing else: no formulas, no styling, no macros. An OFX to XLSX conversion is mostly a typing job, and that is the part worth getting right: amounts should land as real numbers you can sum, dates as sortable YYYY-MM-DD text, names and memos as plain text. It matters more than it sounds: a statement exported as plain text looks fine until you total a column and get zero.",
    citation: {
      lead: "Microsoft lists .xlsx as \"The default XML-based file format for Excel 2010 and Excel 2007\". See ",
      text: "File formats that are supported in Excel",
      tail: ".",
      href: "https://support.microsoft.com/en-us/excel/file-formats-that-are-supported-in-excel",
    }
  },
  useCases: {
    title: "Where the XLSX File Opens",
    intro: "The .xlsx is the one spreadsheet format nearly everything reads. The same download opens in all of these, no import wizard:",
    items: ["Excel on Windows and macOS, and Excel for the web", "Google Sheets: upload it and it opens as a native sheet", "LibreOffice Calc and Apple Numbers", "Bookkeeping tools that accept an .xlsx import", "An accountant or lender, who will ask for a spreadsheet rather than a bank file"]
  },
  format: {
    title: "OFX and XLSX Are Different Kinds of File",
    body: "OFX and XLSX are different kinds of file. An OFX statement is a stream of tagged records: each transaction nests inside a statement block, and the date, amount, and payee each live in their own tag. An XLSX workbook is a grid of cells. Excel can import XML, but it wants a flat, well-formed document and a mapping you build yourself. OFX 1.x, which many banks still export, is neither. That is the whole job of an OFX to XLSX converter: flatten the records into rows, map the tags to columns, and write the amounts as real numbers on the way in.",
    bodyLink: { lead: "If plain text is what the next tool wants instead, ", text: "OFX to CSV", tail: " writes the same rows without the workbook around them.", to: "/ofx-to-csv" },
    points: [
      { title: "A statement stream, not a grid", body: "Transactions nest inside statement blocks, so there are no rows for Excel to read." },
      { title: "SGML and XML, not OOXML", body: "OFX 1.x leaves tags unclosed; .xlsx is a zipped XML package Excel reads natively." },
      { title: "Amounts as numbers", body: "Amounts are written as signed numbers, so SUM and sorting behave. Dates are YYYY-MM-DD text, which sorts in the right order." },
      { title: "What the conversion leaves behind", body: "Only the seven transaction fields survive. Statement headers, balances, and brokerage positions stay in the original file." }
    ]
  },
  fieldGuide: {
    title: "What Each Column in the Workbook Means",
    intro: "Every OFX to XLSX conversion produces the same seven columns, taken straight from the transaction records.",
    columnLabel: "Column",
    valueLabel: "What it holds",
    rows: [
      { field: "Date", description: "The posted date, written as YYYY-MM-DD text that sorts in date order." },
      { field: "Type", description: "The transaction type from the file, usually DEBIT or CREDIT." },
      { field: "Amount", description: "The signed amount as a real number: money out negative, money in positive." },
      { field: "Name", description: "The payee or counterparty, as the bank wrote it." },
      { field: "Memo", description: "The free-text note that came with the entry, if any." },
      { field: "Transaction ID", description: "The FITID from the file, or the check number when the entry has no FITID." },
      { field: "Account", description: "The account the transaction belongs to, taken from the statement." }
    ]
  },
  excelWorkflow: {
    title: "Using the Workbook After You Download It",
    intro: "Nothing about the file needs setup. Four things cover the first five minutes:",
    steps: [
      { title: "Open it directly", body: "Double-click the .xlsx. Excel, Sheets, and Calc all open it without an import step." },
      { title: "Check the Amount column", body: "Amounts arrive as real numbers, so they right-align and SUM works. The date column is YYYY-MM-DD text and sorts in order." },
      { title: "Filter the rows", body: "Turn on AutoFilter on the header row to narrow the statement by type, month, or payee." },
      { title: "Save it or hand it on", body: "Keep the .xlsx if someone will edit it; export CSV only when another tool demands plain text." }
    ]
  },
  cta: { title: "Convert your OFX file to XLSX", subtitle: "Free, local, and never uploaded.", button: "Convert my OFX file" }
}
