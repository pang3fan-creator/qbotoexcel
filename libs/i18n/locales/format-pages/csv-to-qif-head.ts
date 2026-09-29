/**
 * What `/csv-to-qif`'s `<head>` reads: the title and description, the hero title and the FAQ
 * entries that feed the JSON-LD. Nothing else.
 *
 * `head` is evaluated as part of the route config, and that part rides in the entry chunk — so
 * whatever `head` reads is downloaded by every visitor, including the ones who never open this
 * page. The page's prose is in `./csv-to-qif.ts`, which only the component imports, so it arrives
 * with the page instead. Add a block here the moment `head` starts reading it.
 */
export const csvToQifHead = {
  metadata: {
    title: "CSV to QIF Converter – Any Column Order",
    description: "Convert a bank CSV to QIF in your browser: match your own columns, check the rows, and import the result into Quicken or GnuCash. Nothing is uploaded.",
  },
  hero: {
    title: "CSV to QIF Converter",
    subtitle: "Convert CSV to QIF in your browser, matching the columns yourself and seeing the values before you download. Nothing is uploaded and no account is needed.",
  },
  faq: {
    title: "Questions About CSV to QIF Conversion",
    items: [
      { question: "What is the difference between CSV and QIF?", answer: "A CSV is a grid: rows of values, with the first row naming the columns. A QIF is a list of records, and a record is a handful of lettered lines with no column names anywhere in it. That difference is the reason a CSV to QIF conversion has to ask you about the columns: there is nowhere in a QIF to keep a header row." },
      { question: "Is QIF still used today?", answer: "Yes. Quicken still documents exporting a QIF and importing one, and GnuCash has a QIF import chapter in its own manual. It is decades old, it is plain text, and it is still a format those programs read." },
      { question: "Can I build the .qif in Excel by hand?", answer: "You can. A record is three to seven lines, and only the date, the amount and the closing caret have to be in it. The awkward parts are the ones a spreadsheet formula will not warn you about: the date has to be written as M/D/YYYY, and the amount has to carry the right sign. This tool reports the rows it dropped; it does not judge whether a sign is right, so read the Amount column in the preview before you download." },
      { question: "Can I script it instead?", answer: "You can, since the format is plain text and the rules above are nearly all of it. If you convert files like this often, a script earns its keep. For one file, matching a few columns by hand is quicker than writing and debugging one." },
      { question: "My bank puts the columns in a strange order. Will this still work?", answer: "Yes. Column order does not matter in a CSV to QIF conversion, because the match decides what each column is, not its position in the row. Header names are only used to guess the matches at the start; anything the guess gets wrong, or cannot recognise at all, is yours to set." },
    ],
  }
}
