import { ofxToExcelHead } from './ofx-to-excel-head'

/**
 * The `/ofx-to-excel` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./ofx-to-excel-head`, spread in below so the renderer still receives one object.
 */
export const ofxToExcel = {
  ...ofxToExcelHead,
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
    title: "How to Convert OFX to Excel",
    intro: "Your bank hands you an .ofx file, not a spreadsheet. Excel will not open it cleanly, and retyping a statement is not an option. This converter reads the file in your browser and gives you a workbook back.",
    introLink: { lead: "If the file came from QuickBooks as a .qbo rather than from your bank as an .ofx, ", text: "QBO to Excel", tail: " is the converter you need.", to: "/" },
    steps: ["Choose your .ofx or .qfx file, or drag it onto the drop area", "Let the browser parse the statement — nothing is uploaded", "Download the XLSX workbook and open it in Excel"],
    closing: "The output is one worksheet named Transactions, with a row for every statement line. There is no sign-up and no upload step: the file stays on your machine, and you can close the tab when you are finished."
  },
  about: {
    title: "What Is an OFX File?",
    body: "OFX stands for Open Financial Exchange. Banks, credit unions, and brokerages use it to export statements, and it is the format behind the .ofx files you download from online banking. Most version 1.x files are SGML rather than XML: tags go unclosed and header values go unquoted, which is why tools that expect XML refuse to open them. Version 2.x is proper XML. This converter reads both. An OFX to Excel conversion is then mostly a flattening job — the statement is a nested list of transactions, and the spreadsheet is that same list laid out in rows.",
    bodyLink: { lead: "Quicken's version of the same format is called .qfx; the ", text: "QFX to Excel", tail: " page explains what one contains.", to: "/qfx-to-excel" },
    citation: {
      lead: "The Financial Data Exchange, whose OFX Work Group maintains the standard, describes that history the same way: \"OFX has evolved through the years from OFX 1.0, which used an SGML syntax, to the current OFX 2.2, which uses XML.\" The same page reports that \"more than 7,000 banks and brokerages use OFX\". See ",
      text: "the OFX Work Group",
      tail: ".",
      href: "https://financialdataexchange.org/about-fdx/ofx-work-group/",
    }
  },
  useCases: {
    title: "What an Exported Statement Lets You Do",
    intro: "Once the transactions are rows, the spreadsheet does the rest. None of it needs a formula you have to invent; a filter and a SUM cover most of it.",
    items: ["Reconcile the statement against your own records, line by line", "Total spending by month, payee, or account with a pivot table", "Catch duplicate or unusual charges that are easy to miss in a PDF", "Hand an accountant a workbook instead of a bank file they cannot open", "Check a loan or card balance against the bank's own running total"]
  },
  format: {
    title: "Why an OFX File Will Not Open in Excel Directly",
    body: "Double-clicking an .ofx file rarely ends well. Excel either shows a wall of SGML tags or asks for a schema you do not have. OFX is not a table format: it is a hierarchy where every transaction hangs off a statement block, and the amount, date, and payee each live in their own child element. Excel's XML import expects a flat, well-formed document plus a mapping, and an OFX 1.x file is neither flat nor well-formed. You can sometimes force it through the Data tab, but you will still be mapping nodes by hand and losing whatever does not match the pattern you guessed. That is the gap an OFX to Excel converter fills: it does the flattening and the mapping once, and hands you rows.",
    points: [
      { title: "OFX is a hierarchy, not a table", body: "Transactions nest inside statement blocks, so there are no rows for Excel to read." },
      { title: "OFX 1.x is not valid XML", body: "Unclosed tags and unquoted header values make a strict XML parser stop at the first line." },
      { title: "Excel wants a schema", body: "The XML import path needs a mapping you would have to build by hand before it shows anything." },
      { title: "Encoding varies by bank", body: "Accented names and currency symbols arrive differently depending on the institution." }
    ]
  },
  fieldGuide: {
    title: "What Each Column in the Spreadsheet Means",
    intro: "Every OFX to Excel export lands in the same shape: one Transactions sheet, one row per transaction, and seven columns taken straight from the OFX record.",
    introLink: { lead: "The same seven columns come out as ", text: "a plain CSV file", tail: " if the next step wants text rather than a workbook.", to: "/ofx-to-csv" },
    columnLabel: "Column",
    valueLabel: "What it holds",
    rows: [
      { field: "Date", description: "The posted date, written as YYYY-MM-DD." },
      { field: "Type", description: "The transaction type from the OFX record, such as debit or credit." },
      { field: "Amount", description: "The signed amount as a number, ready to sum or chart." },
      { field: "Name", description: "The payee or name attached to the transaction." },
      { field: "Memo", description: "The description or note that came with the entry." },
      { field: "Transaction ID", description: "The FITID from the file, or the check number when the file had no FITID." },
      { field: "Account", description: "The account the transaction belongs to, taken from the OFX file." }
    ]
  },
  excelWorkflow: {
    title: "What to Do With the File in Excel",
    intro: "The workbook is a starting point, not a finished report. Four steps cover most of what people open a statement for:",
    steps: [
      { title: "Turn on AutoFilter", body: "Select the header row and enable AutoFilter to narrow the sheet by type, amount, or account." },
      { title: "Sort by date or amount", body: "Sorted by date the sheet reads like the statement; sorted by amount the largest charges surface first." },
      { title: "Total the Amount column", body: "AutoSum gives you a statement total in one click, which is the quickest check against your bank." },
      { title: "Pivot by month or account", body: "A PivotTable groups the rows by month, type, or account and turns them into a cash-flow view." }
    ]
  },
  cta: { title: "Convert your OFX file to Excel", subtitle: "Free, local, and finished in a few seconds.", button: "Convert my OFX file" }
}
