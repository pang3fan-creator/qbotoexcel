import { qfxToExcelHead } from './qfx-to-excel-head'

/**
 * The `/qfx-to-excel` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./qfx-to-excel-head`, spread in below so the renderer still receives one object.
 */
export const qfxToExcel = {
  ...qfxToExcelHead,
  converter: {
    uploadTitle: "Upload your QFX or OFX file",
    uploadDescription: "Drop a Quicken .qfx file here, or choose one from your device.",
    dropzone: "Drag and drop your .qfx or .ofx file here, or click to browse",
    fileHint: "Your file is processed locally and never uploaded.",
    dropzoneActive: "Release the file to convert it",
    dropzoneOverlay: "Release the file anywhere on this page to load it.",
    convert: "Convert QFX file",
    converting: "Converting...",
    downloadExcel: "Download Excel",
    downloadCsv: "Download CSV",
    removeFile: "Remove file",
    privacy: "Your financial data stays in your browser.",
    success: "Converted {count} transactions successfully.",
    investmentNotice: "This is an investment statement, so only its cash transactions are included.",
    errors: {
      invalidFile: "Please choose a valid .qfx or .ofx file.",
      noTransactions: "No transactions were found in this QFX or OFX file.",
      noTransactionsInvestment: "No transactions were found. This looks like an investment statement; only its cash transactions can be converted, and this file has none."
    }
  },
  howTo: {
    title: "How to Convert QFX to Excel",
    intro: "A .qfx file is a transaction download from your bank, not a spreadsheet. Excel will not open it cleanly, and retyping a statement is not a plan. This converter reads it in your browser and hands back a workbook.",
    introLink: { lead: "If the file came from QuickBooks as a .qbo rather than Quicken as a .qfx, ", text: "QBO to XLSX", tail: " is the converter you need.", to: "/qbo-to-xlsx" },
    steps: ["Choose your .qfx file, or drag it onto the drop area", "Let the browser parse the statement; nothing is uploaded", "Download the .xlsx and open it in Excel, Sheets, or Calc"],
    closing: "What you get is one worksheet named Transactions, one row per line on the statement. No sign-up, no upload, and the file stays on your machine."
  },
  about: {
    title: "What Is a QFX File?",
    body: "A .qfx file is Quicken's version of OFX: the transaction file your bank, card or brokerage produces for Quicken. It is one of three names for the same kind of file. Inside is a list of transactions, each with a posted date, an amount, a payee, a type and an id. What is not inside is a table. A .qfx is a stream of tagged records, so Excel finds no rows to read. The converter reads those tags, keeps the fields it can map, and writes them out as rows. A QFX to Excel conversion is mostly that flattening job.",
    bodyLink: { lead: "When those rows are only meant to be read, ", text: "QFX to PDF", tail: " prints them as a statement, with the account and period taken from the file's own wrapper.", to: "/qfx-to-pdf" },
    citation: {
      lead: "QFX is Quicken's dialect of OFX, the open standard maintained by the Financial Data Exchange. See ",
      text: "the OFX Work Group",
      tail: ".",
      href: "https://financialdataexchange.org/about-fdx/ofx-work-group/",
    }
  },
  useCases: {
    title: "What You Get Once It Is a Spreadsheet",
    intro: "Once the statement is rows, work you would do by eye becomes a column operation.",
    items: ["Check the rows against the balance Quicken shows for the same account", "Total spending by month, payee, or card without opening Quicken", "Hand the accountant a workbook rather than a .qfx they may not be able to open", "Search a year of transactions for a single payee in one pass", "Keep a plain spreadsheet copy that opens anywhere, long after the Quicken file is gone"]
  },
  format: {
    title: "QFX, OFX and QBO: Same Family, Different Names",
    body: "QFX, OFX and QBO are three names for one family of files. OFX, the Open Financial Exchange format, is the open version that banks and brokerages export; QFX is Quicken's version of it, and QBO is QuickBooks' version. The records inside have the same shape in all three: a date, an amount, a payee, a type and an id, wrapped in tags rather than columns. That is why none of them opens in Excel directly. Double-clicking a .qfx gives you a wall of tags, and Excel's XML import wants a flat document plus a hand-built mapping, which a .qfx is not. A QFX to Excel conversion removes that step: it walks the tagged records, maps them to columns, and writes the amounts as real numbers. A .qif is not one of those three names: it is Quicken's older export format, and it is plain text rather than tagged markup.",
    bodyLink: { lead: "If the file you have is a .qif rather than a .qfx or an .ofx, ", text: "QIF to Excel", tail: " reads that format instead.", to: "/qif-to-excel" },
    points: [
      { title: "One format, three names", body: "QFX is Quicken's take on OFX. The same statement would arrive as .ofx from a bank and .qbo from QuickBooks." },
      { title: "A record stream, not a grid", body: "Each transaction sits in its own tagged block, so there are no rows for Excel to find." },
      { title: "Excel reads the tags as text", body: "Open a .qfx and you see markup, not numbers, which is why a column total is impossible until the file is converted." },
      { title: "What survives the conversion", body: "The seven transaction fields. Statement headers, running balances and any brokerage positions stay in the original file." }
    ]
  },
  fieldGuide: {
    title: "What Each Column in the Workbook Means",
    intro: "Every QFX to Excel conversion writes the same seven columns, taken straight from the transaction records in the file.",
    columnLabel: "Column",
    valueLabel: "What it holds",
    rows: [
      { field: "Date", description: "The posted date, written as YYYY-MM-DD text, which sorts in date order." },
      { field: "Type", description: "The transaction type from the file, such as DEBIT, CREDIT or CHECK." },
      { field: "Amount", description: "The signed amount as a real number, negative for money out." },
      { field: "Name", description: "The payee or counterparty, as it was written in the file." },
      { field: "Memo", description: "The free-text note that came with the entry, when there is one." },
      { field: "Transaction ID", description: "The FITID from the file, or the check number when the entry has no FITID." },
      { field: "Account", description: "The account the transaction belongs to, taken from the statement." }
    ]
  },
  excelWorkflow: {
    title: "Using the Workbook After You Download It",
    intro: "The workbook opens like any other. Four things are worth doing first:",
    steps: [
      { title: "Open it directly", body: "Double-click the .xlsx. Excel, Sheets and Calc all read it without an import step." },
      { title: "Check the Amount column", body: "Amounts land as real numbers, so they right-align and SUM works. The date column is YYYY-MM-DD text and sorts in order." },
      { title: "Filter to one payee or month", body: "Turn on AutoFilter and narrow the statement the way you would in Quicken." },
      { title: "Reconcile against Quicken", body: "Compare a running total in the sheet with the balance Quicken shows for the same account." }
    ]
  },
  cta: { title: "Convert your QFX file to Excel", subtitle: "No account, no upload, and no software to install.", button: "Convert my QFX file" }
}
