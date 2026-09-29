import { csvToQifHead } from './csv-to-qif-head'

/**
 * The `/csv-to-qif` page's prose.
 *
 * Only the page's component reads this, so it lands in that route's own chunk. What `head`
 * needs is in `./csv-to-qif-head`, spread in below so the renderer still receives one object.
 */
export const csvToQif = {
  ...csvToQifHead,
  howTo: {
    title: "How to Convert CSV to QIF",
    intro: "Two files, one direction: the spreadsheet you already have, and the Quicken file you need. A CSV to QIF conversion runs entirely in your browser, and the one thing it cannot work out on its own is which column holds which field.",
    introLink: { lead: "If the file you already have is a .qif, ", text: "the QIF to CSV converter", tail: " reads it without any column mapping, because a QIF names its own fields.", to: "/qif-to-csv" },
    steps: [
      "Choose your .csv file, or drag it onto the drop area",
      "Check the column matches; they are guessed from your header row, and every one of them can be changed",
      "Convert, then download the .qif and import it into your accounting program",
    ],
    closing: "You get every row this could read. A row whose date or amount cannot be read is left out and counted rather than guessed at, so if the number of transactions is not what you expected, the result panel says how many were dropped.",
  },
  fieldGuide: {
    title: "What Each Match Writes Into the File",
    intro: "A CSV explains itself: the first row names the columns. A QIF has no such row. A record is a short list of lettered lines, and the letter is the only thing that says what the line means, so there is nowhere in the file to record that the third column held the payee. That decision has to be made here, once, before a CSV to QIF conversion writes anything. Every match below is guessed from your header row and shown for you to change, and if your file has no header row at all, the switch above the matches says so and every match is yours to set.",
    columnLabel: "You match",
    valueLabel: "What it becomes",
    rows: [
      { field: "Date", description: "The D line, written as M/D/YYYY. A row whose date cannot be read is left out rather than guessed at." },
      { field: "Amount", description: "The T line, at two decimal places, with the sign exactly as your column has it. This is the only number a QIF record carries." },
      { field: "Money in (credit)", description: "Only needed when your export splits money across two columns. Each side is read as an amount, and the sign comes from which column the figure sat in, so the money-in column lands positive and the money-out column negative." },
      { field: "Payee", description: "The P line. In a bank export this is usually the merchant or the description." },
      { field: "Memo", description: "The M line, written exactly as it stands, for a second line of description the payee field has no room for." },
      { field: "Category", description: "The L line. A bank CSV rarely has one, but a file you keep yourself usually does." },
      { field: "Number", description: "The N line. Cheque numbers, reference numbers and anything else you want to find again later; whatever the column holds is written as it stands." },
      { field: "Account", description: "Written as an !Account block before each group of records, naming the account on an N line. Leave it unmatched and the file opens one plain section instead." },
    ],
  },
  about: {
    title: "Why Not Let Quicken Read the CSV Directly?",
    body: "It can, and for some files that is the shorter route. Quicken's own help spells out the CSV it will take: ten columns, the first seven in exactly this order, starting with the date and the payee, and a bank's export is written to the bank's idea of a transaction rather than to that list. The same page adds two warnings worth knowing before you try. A CSV import does not check what it finds against what you already have, so importing one file twice gives you every transaction twice. And it does not build a transfer from a category, even when the cell holds a bracketed account name like [Checking]. A QIF is a format Quicken writes itself, both out and in, and GnuCash documents its own QIF import, so a CSV to QIF conversion is a way back to something those programs were built to read. It also puts the column question in front of you, before a number reaches the file.",
    citation: {
      lead: "The column list and both warnings are on Quicken's own help page: ",
      text: "Import transactions from .CSV file",
      tail: ".",
      href: "https://info.quicken.com/win/import-transactions-from-csv-file",
    },
  },
  format: {
    title: "What the .qif File Looks Like Inside",
    body: "A QIF is plain text, so you can open the file you get in any text editor and read it. Everything on this page is visible there, and it is worth a look before you import anything.",
    bodyLink: { lead: "If your problem is the other way round, and the file you have is a .qif you want back in a spreadsheet, ", text: "QIF to Excel", tail: " reads one in the opposite direction.", to: "/qif-to-excel" },
    points: [
      { title: "It opens with a line that names the record type", body: "!Type:Bank tells the program that the records which follow are banking records, and that is the only record type this writes. When you matched an account column, every group of records is preceded by an !Account block carrying the account name on an N line." },
      { title: "Each field is a lettered line", body: "D for the date, T for the amount, P for the payee, M for the memo, L for the category, N for the number, and a caret on a line of its own to close the record. Only D, T and the caret are always there; the rest appear when that column was matched and the row had something in it." },
      { title: "Dates and amounts go in in one shape", body: "The date is written as M/D/YYYY, month first and without leading zeros. The amount is written at two decimal places and keeps whatever sign it was given, whether that came from your column or from the money-in column. Both are worth checking in the preview above, which shows them exactly as they will be written." },
      { title: "How the lines are separated", body: "Records are separated by CRLF line endings, and the file carries no byte-order mark, so the first character in it is the exclamation mark of the first line. Nothing is padded or wrapped." },
      { title: "Where the records land", body: "Quicken's QIF import does not create the account for you. The one you import into has to exist in your file first, and you pick it in the import dialog; Quicken's help says so directly. Any account type can receive these records, so a credit card or a savings account takes them as readily as a checking account." },
    ],
    citation: {
      lead: "Quicken's help covers the import dialog and the accounts it will offer: ",
      text: "What if all my accounts aren't listed in the QIF Import dialog?",
      tail: ".",
      href: "https://info.quicken.com/win/what-if-all-my-accounts-aren-t-listed-in-the-qif-i",
    },
  },
  troubleshooting: {
    title: "When the Import Does Not Go Right",
    intro: "Most problems here are visible before you import anything. The preview lists the values that will be written and marks any row the conversion would leave out, and the result panel counts those same rows.",
    items: [
      { title: "The account is not in the import dialog", body: "Quicken does not create the account during a QIF import. The one you import into has to exist in your file first, and you pick it in the dialog. Create the account, then run the import again." },
      { title: "A transaction is missing from the file", body: "Rows whose date or amount cannot be read are left out rather than guessed at, and the result panel counts them. The row is still in your spreadsheet; it simply never reached the QIF. Correct that cell and convert again." },
      { title: "Every amount has the wrong sign", body: "Two columns of money are easy to match the wrong way round, with the money-out column sitting in the Money in slot. Nothing complains afterwards: the rows import with the sign flipped. Swap the two matches and check the Amount column in the preview before you download." },
      { title: "Dates are going missing", body: "A date written with slashes or dashes is read month first, the American order, because that is what Quicken writes. A date written with dots is read only when one of its numbers is above 12, since only then there is nothing to guess at. A day-first export is the usual reason rows disappear." },
      { title: "An investment account will not convert properly", body: "Records are written as banking records whatever account they go into, so cash transactions arrive as they should. What cannot be produced is an investment transaction: a security and an action have no column to be matched from. A brokerage export will import as ordinary rows, not as buys and sells." },
    ],
  },
  cta: { title: "Convert your CSV file to QIF", subtitle: "No account, no sign-up, and nothing uploaded.", button: "Convert my CSV file" },
}
