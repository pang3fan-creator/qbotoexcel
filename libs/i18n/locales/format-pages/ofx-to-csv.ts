import { ofxToCsvHead } from './ofx-to-csv-head'

/**
 * The OFX to CSV page's prose. Read only by this page's component, so it is fetched with the
 * page instead of riding in the entry chunk; `./ofx-to-csv-head.ts` carries what `head` reads.
 */
export const ofxToCsv = {
  ...ofxToCsvHead,
  converter: {
    uploadTitle: "Choose your OFX file",
    uploadDescription: "Pick the bank statement you want as a table.",
    dropzone: "Drag and drop your .ofx or .qfx file here, or click to browse",
    fileHint: "Your statement is read in this tab and never uploaded.",
    dropzoneActive: "Release the file to convert it",
    dropzoneOverlay: "Release the file anywhere on this page to load it.",
    convert: "Convert OFX file",
    converting: "Converting...",
    downloadExcel: "Download Excel",
    downloadCsv: "Download CSV",
    removeFile: "Remove file",
    privacy: "Your statement stays on this device.",
    success: "Converted {count} transactions successfully.",
    investmentNotice: "This looks like a brokerage statement, so only its cash transactions are in the CSV.",
    errors: {
      invalidFile: "Please choose an OFX or QFX statement file.",
      noTransactions: "No transactions were found. Check that this file is a statement export rather than a different kind of OFX file.",
      noTransactionsInvestment: "No transactions were found. A brokerage statement keeps its trades in their own records, and this one has no cash rows to convert.",
    },
  },
  howTo: {
    title: "How to Convert OFX to CSV",
    intro: "An OFX to CSV conversion here runs in one tab: the statement is read where it sits, the records become rows, and the file you download is the only copy that goes anywhere.",
    steps: [
      "Choose your .ofx or .qfx file, or drag it onto the drop area",
      "Convert; every transaction record in the file becomes a row",
      "Check the count it reports against the statement, then download the .csv",
    ],
    closing: "Amounts come out as plain decimals, so a spreadsheet reads a column of them as numbers rather than as text, and dates come out as YYYY-MM-DD, which sorts correctly in any tool. What is not in the file: a running balance and a currency, because neither one belongs to a single row.",
  },
  about: {
    title: "What an OFX Statement Holds, and What a CSV Keeps",
    body: "OFX is not a spreadsheet format that someone made awkward. It is a message format: a statement arrives as tagged records, one block per transaction, and each block carries its own date, amount, payee and reference. That is why a bank can hand you a .ofx file and why a double-click on it opens a wall of tags instead of a table. An OFX to CSV conversion is the act of flattening those records into a grid, and flattening is a decision with consequences: whatever belongs to a record survives, and whatever belongs to the statement as a whole has nowhere to sit. This page converts in that direction only, and it never invents a value the file did not carry.",
    citation: {
      lead: "OFX is a published, maintained format rather than a bank's private export: it is looked after by the ",
      text: "OFX Work Group at the Financial Data Exchange",
      tail: ", which is why statements from different banks follow the same shape.",
      href: "https://financialdataexchange.org/about-fdx/ofx-work-group/",
    },
  },
  format: {
    title: "Records or Rows: Why a .ofx Is Not a Table Yet",
    body: "Two shapes are at work in this conversion, and the difference between them explains almost every surprise in the result. A statement is a stream of records, each one self-describing, so it can carry a field that appears in one record and not the next. A CSV is a grid, where every row has the same columns and an empty cell is the only way to say nothing. An OFX to CSV conversion means deciding, once, which fields are columns, and then living with that decision for every row in the file.",
    bodyLink: { lead: "If you want the same rows with formatting, formulas or more than one sheet, ", text: "the XLSX version", tail: " of this page writes a workbook instead of a CSV.", to: "/ofx-to-xlsx" },
    points: [
      { title: "One file, two shapes", body: "A .ofx file is records with tags; a .csv file is a grid. The conversion is the act of turning the first into the second." },
      { title: "What the tags cost you", body: "Nothing opens a .ofx file as a table, because there is no delimiter to split on. The tags are the structure, and a spreadsheet has no way to guess it." },
      { title: "What the grid costs you", body: "A running balance and a currency belong to the statement rather than to a transaction. A table of transactions has no column for either, so neither is in the CSV." },
      { title: "Where the reference number goes", body: "A statement gives every transaction an id of its own, and a card download usually has no cheque number. The Transaction ID column takes whichever of the two the file carries." },
    ],
  },
  fieldGuide: {
    title: "The Seven Columns, and Where Each One Comes From",
    intro: "Every column in the CSV is a field the statement already held. This is the mapping an OFX to CSV conversion follows, in the order the columns are written.",
    columnLabel: "CSV column",
    valueLabel: "Which OFX tag it comes from",
    rows: [
      { field: "Date", description: "DTPOSTED, the date the bank posted the transaction, rewritten as YYYY-MM-DD so that a column of dates sorts in order." },
      { field: "Type", description: "TRNTYPE, the kind of movement: a debit card payment, a cheque, a transfer, a fee." },
      { field: "Amount", description: "TRNAMT, kept with the sign the file used and written as a plain decimal. Money out is usually negative, but the sign is read rather than assumed." },
      { field: "Name", description: "NAME, or PAYEE in files that use the older tag, which is the name on the register line." },
      { field: "Memo", description: "MEMO, when the bank sent one along with the transaction. It is often empty on card payments." },
      { field: "Transaction ID", description: "FITID, the statement's own id for the record. A file without one falls back to CHECKNUM." },
      { field: "Account", description: "ACCTID, taken from the statement's own account block rather than from the account at the other end of a transfer." },
    ],
  },
  troubleshooting: {
    title: "When the Result Is Empty or Shorter Than Expected",
    intro: "Almost every surprising result comes from the file rather than from the OFX to CSV conversion itself. These are the ones worth knowing before you assume something is broken.",
    items: [
      { title: "A brokerage statement", body: "Trades are kept in their own records rather than in transaction rows, so a brokerage statement converts to its cash movements only. A file with no cash rows converts to nothing, and the converter says so rather than leaving an empty table unexplained." },
      { title: "A file with no transaction records", body: "Some OFX files carry only balances or account information. There is nothing to lay out as rows, which is a fact about the file rather than a fault in the conversion." },
      { title: "Amounts that look the wrong way round", body: "The sign comes from the file. If a bank writes its spending as a positive number, the CSV shows it that way too, because flipping it would be inventing data." },
      { title: "Payees with commas or accents", body: "A name containing a comma is quoted so that the column does not split, and the older single-byte encodings are decoded from the charset the file declares rather than assumed to be UTF-8." },
    ],
  },
  useCases: {
    title: "What the CSV Is Good For",
    intro: "A CSV is the plainest thing a table can be, which is why the output of an OFX to CSV conversion goes almost anywhere.",
    items: [
      "Import the rows into accounting software that takes a CSV but not an OFX file",
      "Build a pivot table by month, by payee or by type",
      "Reconcile the statement against a second export from the same account",
      "Hand an accountant a file they can open without an account of their own",
      "Keep an archive that will still open in ten years",
    ],
  },
  cta: {
    title: "Turn a statement into a plain table",
    subtitle: "No account, nothing uploaded, and the same seven columns every time.",
    button: "Convert my OFX file",
  },
}
