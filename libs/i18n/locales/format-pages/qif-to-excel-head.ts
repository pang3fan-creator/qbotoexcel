/**
 * What `/qif-to-excel`'s `<head>` reads: the title and description, the hero title and the FAQ
 * entries that feed the JSON-LD. Nothing else.
 *
 * `head` is evaluated as part of the route config, and that part rides in the entry chunk — so
 * whatever `head` reads is downloaded by every visitor, including the ones who never open this
 * page. The page's prose is in `./qif-to-excel.ts`, which only the component imports, so it arrives
 * with the page instead. Add a block here the moment `head` starts reading it.
 */
export const qifToExcelHead = {
  metadata: {
    title: "QIF to Excel Converter – One Sortable Sheet",
    description: "Use this QIF to Excel converter to turn a bank or Quicken .qif file into one sheet you can sort and total up. Nothing is uploaded, and no account is needed.",
  },
  hero: {
    title: "QIF to Excel Converter",
    subtitle: "Convert QIF to Excel in your browser and get one sheet of transactions, categories included, with nothing uploaded.",
  },
  faq: {
    title: "Questions About QIF Files",
    items: [
      { question: "How do I convert QIF to Excel?", answer: "Choose your .qif file, let the browser read it, then download the .xlsx. If you would rather have a plain text table, the same result downloads as .csv as well. There is no sign-up and nothing is uploaded." },
      { question: "Can Excel open a QIF file on its own?", answer: "No. A .qif is a series of records closed by carets, not a table, so Excel shows you the raw text instead of rows and columns. Converting it first is what gives Excel something it can read." },
      { question: "What is the difference between QIF and CSV?", answer: "A CSV is a grid with a header line and comma-separated fields, and almost everything reads it. A QIF is a record format from Quicken: each field is marked by a letter at the start of a line, and each record ends at a caret. A QIF can carry categories and check numbers that a plain bank CSV usually leaves out." },
      { question: "Is QIF still used today?", answer: "Yes. Quicken still exports it, and its help pages still document how. The format is older than OFX, but it remains widely used. Old is not the same as gone." },
      { question: "Which columns will the spreadsheet have?", answer: "Date, Amount, Name, Memo, Category and Transaction ID, in that order, because those are the fields the records carry, plus an Account column when the file names the account. That is the set of columns a QIF to Excel conversion here writes, whoever produced the file. QIF has no transaction-type field, so there is no Type column giving you a column full of nothing." },
      { question: "Does it matter which bank or which version of Quicken wrote the file?", answer: "Not for reading it. The format is the same whoever wrote it, and every transaction section is converted: Bank, CCard, Cash, Oth A and Oth L. What does differ between files is how much they carry, since some send a category and a memo with each transaction and others send only the date and the amount." },
      { question: "Can I convert Quicken transactions to Excel?", answer: "Yes. Quicken writes .qif files when it exports a data file, so a QIF to Excel conversion is the way to get those transactions into a spreadsheet. The same converter also reads the .qif files that some banks and other programs produce." }
    ]
  }
}
