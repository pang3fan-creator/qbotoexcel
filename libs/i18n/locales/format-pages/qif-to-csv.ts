import { qifToCsvHead } from './qif-to-csv-head'

/**
 * The `/qif-to-csv` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./qif-to-csv-head`, spread in below so the renderer still receives one object.
 */
export const qifToCsv = {
  ...qifToCsvHead,
  converter: {
    uploadTitle: "Choose your QIF file",
    uploadDescription: "Drop a Quicken, Money or GnuCash .qif file here, or pick one from your device.",
    dropzone: "Drag and drop your .qif file here, or click to browse",
    fileHint: "Read in this browser. Nothing is uploaded.",
    dropzoneActive: "Release the file to convert it",
    dropzoneOverlay: "Release the file anywhere on this page to load it.",
    convert: "Convert QIF file",
    converting: "Converting...",
    downloadExcel: "Download Excel",
    downloadCsv: "Download CSV",
    removeFile: "Remove file",
    privacy: "Your file stays on this device.",
    success: "Converted {count} transactions successfully.",
    investmentNotice: "Investment sections are not read. The cash accounts in this file are.",
    errors: {
      invalidFile: "Please choose a valid .qif file.",
      noTransactions: "No transactions were found in this QIF file.",
      noTransactionsInvestment: "No transactions were found. Investing sections are not read, and this file has nothing else."
    }
  },
  howTo: {
    title: "How to convert QIF to CSV",
    intro: "Three steps, and the middle one is the one worth slowing down for.",
    steps: [
      "Choose your .qif file. It is read here in the browser, and nothing is sent to a server.",
      "Press Convert. Once the file has been read you get a count of the transactions it found, which is the first sign that the export was the one you meant to make.",
      "Download the CSV and open it in any spreadsheet program. The columns it will hold are listed further down this page."
    ],
    closing: "A QIF to CSV conversion reports what the file holds and nothing more, so a low count is usually the export's doing rather than the conversion's. A QIF file holds only the records it was exported with, and a date range picked at export time is the usual culprit.",
  },
  format: {
    title: "Two formats, one flat table",
    body: "A QIF file is a record format: transactions are blocks of coded lines, and one file can carry several accounts in sections. A CSV file is a single table with one row per transaction. This conversion is the step between them, and the only thing it decides is how a record becomes a row.",
    points: [
      { title: "One record, one row", body: "Each block of coded lines becomes one line in the table, with the value each field holds written into its own column. Nothing is recalculated on the way through." },
      { title: "The file follows a published rule", body: "Fields holding a comma, a quotation mark or a line break are wrapped in double quotes, and a quotation mark inside a field is written twice, which is what the CSV specification asks for." },
      { title: "Amounts arrive as numbers", body: "The amount column is numeric, so a spreadsheet totals it without cleaning the values first." },
      { title: "Dates arrive as text", body: "A date the reader can recognise is written as YYYY-MM-DD. One it cannot is kept word for word rather than repaired." }
    ],
    citation: { lead: "The rule the file follows is the CSV specification's: fields containing a comma, a quote or a line break are enclosed in double quotes, and a double quote inside one is escaped by doubling it. See ", text: "RFC 4180", tail: ", section 2.", href: "https://www.rfc-editor.org/rfc/rfc4180.html" },
  },
  fieldGuide: {
    title: "What each column holds",
    intro: "A QIF record carries more than a spreadsheet column can show. These are the columns a QIF to CSV conversion produces, in this order.",
    columnLabel: "Column",
    valueLabel: "Where it comes from",
    rows: [
      { field: "Date", description: "The record's date, written as YYYY-MM-DD when the file's format can be read. A date in a shape the reader does not recognise stays in the cell as the text the file held, so nothing is invented." },
      { field: "Amount", description: "The amount as a number, with the sign the file gave it. A whole-dollar amount loses its decimals: 99.00 arrives as 99." },
      { field: "Name", description: "The payee line, or the description a bank used for a deposit. It is written as the file spelled it." },
      { field: "Memo", description: "The note attached to the record, if one was written. It is carried over word for word." },
      { field: "Category", description: "The category line, including a subcategory when the file uses one. A class written after a slash comes through as part of the same value." },
      { field: "Transaction ID", description: "The number field, which holds a check number or a reference the exporting program chose." },
      { field: "Account", description: "The account the record belongs to. This column appears only when the file names its accounts; an export from a single register usually does not, and then the column is left out rather than filled with blanks." }
    ]
  },
  troubleshooting: {
    title: "What the table leaves behind",
    intro: "A flat table has no column for a few things a QIF file can hold, and a QIF to CSV conversion does not carry them.",
    introLink: { lead: "The opposite trip, turning a table back into Quicken, is ", text: "a different page", tail: " with its own column matching to do.", to: "/csv-to-qif" },
    items: [
      { title: "The cleared mark", body: "Records can be marked cleared or reconciled. It is a single letter in the file, it is not read, and it is not in the table, so a column cannot tell you which transactions you had already ticked off." },
      { title: "Split lines", body: "A transaction split across several categories is written as a group of lines per split. The record arrives as one row carrying the category on its main line, and the split detail does not come with it." },
      { title: "The account type", body: "The line that opens a section says whether it is a bank, credit card, cash or other account. It is read to find the records and then dropped, so it never becomes a column." },
      { title: "Investment records", body: "An investing section is not read at all. A file holding nothing else converts to an empty table, and the page says so instead of handing you a file with no rows in it." }
    ],
    citation: { lead: "All four are properties of the format rather than choices made here: the cleared marks, the split lines, the account types and the investing sections are each part of ", text: "the QIF format reference", tail: ", which is also where the field codes on this page come from.", href: "https://en.wikipedia.org/wiki/Quicken_Interchange_Format" },
  },
  excelWorkflow: {
    title: "Opening the CSV in a spreadsheet",
    intro: "The file is written to survive the trip into Excel, Sheets or Numbers. These are the parts that matter once it is open.",
    introLink: { lead: "The same values can also come out as ", text: "an Excel workbook", tail: " if you want formats and filters rather than plain text.", to: "/qif-to-excel" },
    steps: [
      { title: "A comma in a payee does not break the row", body: "The quoting rule above is doing its work here. A payee recorded as Smith, John and Co. stays in one cell instead of pushing the amount into the next column." },
      { title: "Accented names arrive intact", body: "The file opens with a byte-order mark and is written as UTF-8. Double-clicking it into Excel gives you the names as they were, not a row of question marks." },
      { title: "Excel may re-type the date column", body: "The dates are text in the file. Excel can decide for itself to show 2026-09-28 as a date, which is usually what you want and occasionally is not. Open the file through Data, then From Text/CSV, when you need to control it." },
      { title: "The amount column is numeric", body: "Sums and pivot tables work on it immediately. If 99 looks odd sitting next to 12.34, that is what currency formatting is for." }
    ]
  },
  useCases: {
    title: "Who converts a QIF file to CSV",
    intro: "A QIF to CSV conversion is usually the last step of leaving an old program, or the first step of trusting a new one.",
    items: [
      "You have stopped using Quicken and want the history in a file that outlives the subscription, so that whichever program you try next can read it.",
      "An accountant or a bookkeeper asked for the transactions in something they can open without installing anything, which means a table rather than another finance file.",
      "The records came out of Microsoft Money or GnuCash, and the program you are moving to reads CSV and has no idea what a QIF is."
    ]
  },
  about: {
    title: "About QIF, and where the conversion runs",
    body: "QIF is an old format, and Quicken's own help says so: it describes QIF as a legacy format and notes that it is being replaced over time by QXF. It is still documented and still exported, which is reason enough for a page like this one to exist. The conversion runs in the tab you are reading: the file is parsed here, the CSV is built here, and nothing is uploaded, so no copy of your statements sits on a server and there is no account to make before a QIF to CSV conversion will run.",
    bodyLink: { lead: "If the file you have from your bank is a .qfx rather than a .qif, ", text: "the OFX to CSV page", tail: " reads that one.", to: "/ofx-to-csv" },
    citation: { lead: "Quicken's Windows help describes the format and what replaces it: ", text: "exporting financial data to a QIF file", tail: ".", href: "https://info.quicken.com/win/export-data-from-quicken" },
  },
  cta: {
    title: "Turn a QIF file into a table",
    subtitle: "No account, nothing uploaded, and no per-file cost.",
    button: "Convert my QIF file"
  },
}
