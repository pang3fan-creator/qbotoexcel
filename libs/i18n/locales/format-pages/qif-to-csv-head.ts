/**
 * What `/qif-to-csv`'s `<head>` reads: the title and description, the hero title and the FAQ
 * entries that feed the JSON-LD. Nothing else.
 *
 * `head` is evaluated as part of the route config, and that part rides in the entry chunk — so
 * whatever `head` reads is downloaded by every visitor, including the ones who never open this
 * page. The page's prose is in `./qif-to-csv.ts`, which only the component imports, so it arrives
 * with the page instead. Add a block here the moment `head` starts reading it.
 */
export const qifToCsvHead = {
  metadata: {
    title: "QIF to CSV Converter, Nothing Uploaded",
    description: "Convert a Quicken .qif file into a CSV table in your browser. See the columns you get, what the file keeps, and what it cannot carry, with nothing uploaded.",
  },
  hero: {
    title: "QIF to CSV Converter",
    subtitle: "Turn a Quicken .qif file into a table you can open in Excel, Sheets or Numbers. The file is read in this tab, and it is not sent anywhere.",
  },
  faq: {
    title: "QIF to CSV questions",
    items: [
      { question: "What is the difference between QIF and CSV?", answer: "QIF is a record format: each transaction is a block of coded lines, and one file can hold several accounts in sections. CSV is a single flat table with one row per transaction. Converting between them flattens the structure, which is why the account column in a QIF to CSV conversion appears on some files and not others." },
      { question: "Does converting a QIF file to CSV lose anything?", answer: "Four things do not come across: the cleared mark, split lines, the account type and any investing records. The date, amount, payee, memo, category and check number do, because a QIF file has a field for each of them." },
      { question: "Is QIF still used today?", answer: "Quicken's own help still documents it and still describes exporting to it, while calling QIF a legacy format that is being replaced over time by QXF. If you have a .qif file in front of you, that is what it is." },
      { question: "Why does my CSV have more columns than the last one I converted?", answer: "The account column is written only when the file names its accounts. A file exported from a single register does not name one, so that conversion has six columns and this one has seven." },
      { question: "Are the dates and amounts text or numbers?", answer: "The date is text, written as YYYY-MM-DD when it can be read. The amount is a number, so totals work without cleaning anything up first." },
      { question: "Can I convert a file I did not export myself?", answer: "Yes, as long as it uses the standard field codes that a QIF to CSV conversion reads. A code the reader does not recognise is ignored rather than treated as an error, and a record with neither a date nor an amount is skipped, since that is a section header rather than a transaction." },
      { question: "Does the file leave my computer?", answer: "No. The conversion runs in this tab, and that is the only place it happens." }
    ]
  }
}
