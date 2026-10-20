import { qifToExcelHead } from './qif-to-excel-head'

/**
 * The `/qif-to-excel` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./qif-to-excel-head`, spread in below so the renderer still receives one object.
 */
export const qifToExcel = {
  ...qifToExcelHead,
  converter: {
    uploadTitle: "Upload your QIF file",
    uploadDescription: "Drop a Quicken or bank .qif file here, or choose one from your device.",
    dropzone: "Drag and drop your .qif file here, or click to browse",
    fileHint: "Your file is processed locally and never uploaded.",
    dropzoneActive: "Release the file to convert it",
    dropzoneOverlay: "Release the file anywhere on this page to load it.",
    convert: "Convert QIF file",
    converting: "Converting...",
    downloadExcel: "Download Excel",
    downloadCsv: "Download CSV",
    removeFile: "Remove file",
    privacy: "Your financial data stays in your browser.",
    success: "Converted {count} transactions successfully.",
    investmentNotice: "This is an investment file, so only its cash transactions are included.",
    errors: {
      invalidFile: "Please choose a valid .qif file.",
      noTransactions: "No transactions were found in this QIF file.",
      noTransactionsInvestment: "No transactions were found. This looks like an investment file; only its cash transactions can be converted, and this one has none."
    }
  },
  howTo: {
    title: "How to Convert QIF to Excel",
    intro: "A .qif file is not a spreadsheet. It is a list of transactions written as plain text, one record after another, so Excel opens it as a wall of text with no columns in it. Nothing here needs installing or signing up for: the file is read in your browser and the sheet is built there too.",
    steps: ["Choose your .qif file, or drag it onto the drop area", "Let the browser read the records; nothing is uploaded, and the file never leaves your machine", "Download the .xlsx, or the .csv if you would rather have plain text"],
    closing: "You get one worksheet named Transactions, one row per transaction, and seven columns at most. A date or an amount the file wrote in a way this could not read is carried over as the text it was, rather than guessed at or thrown away. An investment section is the one thing left out, and the result says so when that happens."
  },
  about: {
    title: "What a QIF File Looks Like Inside",
    body: "A QIF file is older than XML and it shows. There is no schema, no header, no quoting and no delimiters. A record is a run of plain lines, and the first character of each line says what the rest of that line is. Once you know that much, a .qif stops looking like noise. Here is the shape of a single transaction: a D line carrying the date, a T line carrying the amount, a P line carrying the payee, sometimes an M line with a memo and an L line with the category, and then a caret on a line of its own, which closes the record. That caret is the only structural punctuation the format has. Everything between two carets belongs to one transaction. Files are usually organised into sections. An account block near the top names the account the records came from, and a line beginning !Type: opens each section: !Type:Bank for a current account, !Type:CCard for a card, !Type:Cash for cash. Quicken writes the same shape for all of them. A QIF to Excel conversion can only work with what a file actually holds, which is why the rest of this page is as specific as it is.",
    bodyLink: { lead: "The same records can also go straight to paper, and ", text: "QIF to PDF", tail: " sets them out as a register, with the category each record names printed as its own column.", to: "/qif-to-pdf" },
    citation: {
      lead: "The format is old, but it is not abandoned: Quicken's own help still documents ",
      text: "exporting data to a QIF file",
      tail: ", while noting that QIF is a legacy format being replaced over time by QXF.",
      href: "https://info.quicken.com/win/export-data-from-quicken",
    }
  },
  fieldGuide: {
    title: "The Letters a QIF Record Uses",
    intro: "Every QIF file is written in the same small alphabet, and it is worth knowing even if you never edit one by hand. The letter in front of a value is where the sheet got it, and it is the thing to look at when a QIF to Excel conversion leaves a cell as the text the file wrote rather than as a value it could read.",
    columnLabel: "Line begins with",
    introLink: { lead: "The same values are written by the plain CSV version of this page, if ", text: "a table without a workbook", tail: " is what you are after.", to: "/qif-to-csv" },
    valueLabel: "What it carries",
    rows: [
      { field: "D", description: "The date. Quicken writes it as 3/4/2026, and the file carries no clue whether that means March 4th or the 4th of March." },
      { field: "T", description: "The amount. Money out is negative in most files, but not in every one, which is why the converter reads the sign rather than assuming it." },
      { field: "P", description: "The payee: the name that appears on the register line." },
      { field: "M", description: "A memo or note, when the bank sent one along with the transaction." },
      { field: "L", description: "The category, or the account the money moved to when the record is a transfer. Nested categories arrive as Parent:Child." },
      { field: "N", description: "The check or reference number. In a card download this line is often simply absent." },
      { field: "^", description: "Not a field at all. The caret ends the record, and everything since the previous caret belongs to one transaction." },
      { field: "!Type:", description: "Also not a field. It opens a section: Bank, CCard, Cash, Oth A, Oth L, or Invst. Only the transaction sections are read." },
      { field: "!Account", description: "The account block, whose N line names the account its section belongs to. The converter copies that name into the Account column." }
    ]
  },
  format: {
    title: "QIF, CSV and OFX: Three Ways to Write Down a Transaction",
    body: "All three of these formats answer the same question, which is how you write a transaction down so that another program can read it. They answer it three different ways, and the differences explain almost every problem people run into when they try to open one of these files in Excel. A CSV is a grid. Commas separate the fields, the first line names them, and every spreadsheet has read that shape for decades. Because it already is a grid, Excel opens it directly. QIF is the oldest of the three. It dates from a time when files were read line by line, and it was built to be legible rather than to be parsed: a letter at the start of each line, a caret at the end of each record. It carries fields that a bank's CSV export often leaves out, such as the category and the check number. What it does not carry is a running balance or a currency. OFX came later, and it is what most banks export today. It is also a record stream rather than a grid, but its records are tagged with readable element names instead of single letters. So Excel opens a CSV directly and cannot open a .qif or an .ofx directly, because neither one has rows until something reads the records and lays them out. That laying out is the whole job here: a QIF to Excel conversion flattens records into rows, and invents nothing that was not already in the file.",
    points: [
      { title: "One purchase, three files", body: "The same coffee would be a row in a CSV, a set of lettered lines in a QIF, and a tagged block in an OFX file." },
      { title: "A QIF says what; a CSV says where", body: "One marks each field with a letter, the other relies on the order of the columns. Neither is better, but only one of them is a table." },
      { title: "What Excel actually needs", body: "A header row and rows under it. That is the entire reason this needs converting rather than importing." },
      { title: "What survives", body: "Amounts, dates, payees, memos, categories and check numbers all come through. A running balance does not, because the file never had one to lose." }
    ],
    citation: {
      lead: "QIF is the older of the two, and it is still in use. See ",
      text: "the format's background",
      tail: ", which notes that QIF predates OFX and remains widely used.",
      href: "https://en.wikipedia.org/wiki/Quicken_Interchange_Format",
    },
    // Placed here rather than at the top of the page: this is the point where the reader has
    // just compared the three formats and worked out that their file is the OFX one.
    bodyLink: { lead: "OFX is the one most banks hand out today. If that is what you actually have, ", text: "OFX to Excel", tail: " reads those files and writes the same kind of sheet.", to: "/ofx-to-excel" }
  },
  useCases: {
    title: "What the Sheet Lets You Do",
    intro: "Once a QIF to Excel conversion has run, the records are rows, and the things you would otherwise do by eye become column operations.",
    items: ["Check the sheet against the balance your bank or Quicken shows for the same account", "Total a year of spending by category, which is the field a bank CSV usually leaves out", "Filter to a single payee across several years without reading through the text", "Sort by amount to find the largest transactions in a statement you have not looked at since it arrived", "Hand your accountant a spreadsheet instead of a file they might not be able to open", "Keep a copy that still opens after the Quicken file behind it is gone"]
  },
  troubleshooting: {
    title: "What Does Not Make It Into the Sheet",
    intro: "A QIF file can hold things a transaction table cannot, and a converter that quietly invents a row for them is worse than one that says so. This one says so: an investment section is left out with a note in the result, and a date or an amount it cannot read is carried over as the text it was.",
    introLink: { lead: "It also only reads: there is no way here to produce a .qif file, so a spreadsheet cannot be turned back into one. That is a different tool, and ", text: "CSV to QIF", tail: " is where it lives.", to: "/csv-to-qif" },
    items: [
      { title: "Investment sections are left out", body: "A record in a !Type:Invst section describes a trade, not a payment: it has a security and a share count, and its total is not money in or out of the account. Reading it as a transaction amount would put a wrong figure in your sheet, so the whole section is skipped and the page tells you when that happened." },
      { title: "Dates it cannot read stay as the file wrote them", body: "QIF has no way of recording whether 03/04/2026 means March 4th or the 4th of March. Dates written with slashes are read the American way, because that is what Quicken writes. A date written with dots is read only when one of its numbers is above 12, since only then is there nothing to guess at. Anything else is carried over as the text the file had rather than guessed at, because a wrong date in a financial record is worse than one you can see is wrong." },
      { title: "Splits keep their total", body: "When one purchase is split across several categories, QIF stores the splits inside the record. They are not expanded into separate rows here: the transaction stays one row carrying its full amount, which keeps the row count matching your statement." },
      { title: "The lists are not transactions", body: "A QIF written as a full backup also carries the category list, the memorised transactions, the classes and the account list. None of those are transactions, so none of them end up in the sheet." },
      { title: "What this tool is not", body: "It reads QIF files. It does not write them and it does not repair them, and if a file has lost records then no converter can bring back what is no longer there." }
    ]
  },
  cta: { title: "Convert your QIF file to Excel", subtitle: "No account, no upload, and nothing to install.", button: "Convert my QIF file" }
}
