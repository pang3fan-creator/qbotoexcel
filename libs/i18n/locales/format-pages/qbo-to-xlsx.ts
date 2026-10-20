import { qboToXlsxHead } from './qbo-to-xlsx-head'

/**
 * The `/qbo-to-xlsx` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./qbo-to-xlsx-head`, spread in below so the renderer still receives one object.
 */
export const qboToXlsx = {
  ...qboToXlsxHead,
  howTo: {
    title: "How to Convert QBO to XLSX",
    intro: "Choose XLSX when you want to continue working with your transaction data in Microsoft Excel or another workbook application.",
    introLink: { lead: "Prefer a plain-text table? ", text: "QBO to CSV", tail: " converts the same file to CSV.", to: "/qbo-to-csv" },
    steps: ["Choose your .qbo file", "Run the conversion in your browser", "Download the XLSX workbook"],
    closing: "The generated workbook gives each parsed transaction its own row. Open it in Excel to sort, filter, add formulas, or build the summary that fits your records."
  },
  about: {
    title: "What Is a QBO to XLSX Conversion?",
    body: "QBO is a QuickBooks bank transaction format, while XLSX is the modern workbook format used by Excel. Converting QBO to XLSX gives you a familiar spreadsheet file for reviewing and organizing transaction data outside the original accounting workflow. The converter reads the QBO contents in your browser, maps the transaction fields into a worksheet, and prepares the workbook for download.",
    bodyLink: { lead: "If your statement arrives as an .ofx rather than a .qbo, ", text: "OFX to Excel", tail: " handles that format.", to: "/ofx-to-excel" }
  },
  useCases: {
    title: "When XLSX Is the Right Output",
    intro: "XLSX is a useful choice when the next step involves spreadsheet work rather than a plain data import.",
    items: ["Review transactions in a familiar Excel workbook", "Sort and filter rows during a bank reconciliation", "Add your own formulas, totals, or summaries after export", "Prepare a readable transaction handoff for an accountant", "Build a simple cash-flow or bookkeeping report from the rows"]
  },
  format: {
    title: "What the XLSX Contains",
    body: "The current XLSX export contains one worksheet named Transactions. Each parsed transaction is represented as a row with the date, transaction type, amount, name, memo, transaction ID, and account when available. The converter does not create formulas, multiple sheets, or a finished accounting report. It gives you a clean starting workbook, and you can add the formulas, formatting, and summaries that match your own process after downloading it.",
    bodyLink: { lead: "A workbook is for editing; when the rows are only read and filed, ", text: "QBO to PDF", tail: " draws the same transactions as a printable statement, with the balance the file itself states.", to: "/qbo-to-pdf" },
    points: [
      { title: "Excel-compatible workbook", body: "The XLSX file opens in Excel and other applications that support the modern workbook format." },
      { title: "Single Transactions sheet", body: "The current export uses one worksheet so the transaction rows remain easy to inspect and filter." },
      { title: "Fields from the QBO record", body: "The worksheet can include date, type, amount, name, memo, transaction ID, and account." },
      { title: "Local processing", body: "The file is parsed in your browser and its QBO contents are not uploaded to our server." }
    ],
    citation: {
      lead: "The .xlsx container itself is Office Open XML, the format published as ",
      text: "ECMA-376",
      tail: ".",
      href: "https://ecma-international.org/publications-and-standards/standards/ecma-376/",
    }
  },
  fieldGuide: {
    title: "What Each Column in the Workbook Means",
    intro: "The XLSX file opens with a Transactions worksheet. Each row is one transaction, and the seven columns map to the fields parsed from your QBO file. A quick reference for what each one holds:",
    columnLabel: "Column",
    valueLabel: "What it holds",
    rows: [
      { field: "Date", description: "The posted date, shown as YYYY-MM-DD." },
      { field: "Type", description: "The transaction type from the QBO record, such as a debit or credit code." },
      { field: "Amount", description: "The signed transaction amount as a number, ready to sum or chart." },
      { field: "Name", description: "The name or payee linked to the transaction." },
      { field: "Memo", description: "The description or note that came with the transaction." },
      { field: "Transaction ID", description: "The unique identifier from the file (the FITID, or check number when no FITID was present)." },
      { field: "Account", description: "The account the transaction belongs to, taken from the QBO file." }
    ]
  },
  excelWorkflow: {
    title: "What to Do With the Workbook After You Export",
    intro: "The workbook is a clean starting point, not a finished report. Once you open it in Excel, a few quick steps turn the rows into the summary you need:",
    steps: [
      { title: "Turn the header row into a filter", body: "Select the header row and enable AutoFilter so you can narrow by type, amount, or account." },
      { title: "Sort to spot outstanding items", body: "Sort by the Date or Amount column to see the newest or largest transactions first." },
      { title: "Total up with SUM", body: "Highlight the Amount column and use AutoSum to get a running total for the visible rows." },
      { title: "Break it down with SUMIF", body: "Use SUMIF to add up every transaction of one type or in one account without moving a value." },
      { title: "Build a pivot table for a bigger picture", body: "Create a PivotTable over the range to group by month, type, or account and get a cash-flow breakdown." }
    ]
  },
  cta: { title: "Convert your QBO file to XLSX", subtitle: "Open the workbook in Excel and continue with your own sorting, formulas, and summaries.", button: "Convert QBO to XLSX now" }
}
