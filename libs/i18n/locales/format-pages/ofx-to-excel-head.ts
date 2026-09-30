/**
 * What `/ofx-to-excel`'s `<head>` reads: the title and description, the hero title and the FAQ
 * entries that feed the JSON-LD. Nothing else.
 *
 * `head` is evaluated as part of the route config, and that part rides in the entry chunk — so
 * whatever `head` reads is downloaded by every visitor, including the ones who never open this
 * page. The page's prose is in `./ofx-to-excel.ts`, which only the component imports, so it arrives
 * with the page instead. Add a block here the moment `head` starts reading it.
 */
export const ofxToExcelHead = {
  metadata: {
    // 59 of the 60 characters allowed, brand suffix included. The next word added here fails
    // tests/unit/seo/metadata-length.test.ts — shorten another part of the title first.
    title: "OFX to Excel Converter – Seven Columns, Sorted",
    description: "Drop an OFX bank statement here and get a spreadsheet back. This free OFX to Excel converter runs in your browser, so your transactions are never uploaded.",
  },
  hero: {
    title: "OFX to Excel Converter",
    subtitle: "Convert OFX to Excel in your browser and get a spreadsheet you can sort, filter, and total up.",
  },
  faq: {
    title: "Questions About OFX Files",
    items: [
      { question: "Why will my OFX file not open in Excel?", answer: "Because OFX is not a spreadsheet format. Version 1.x files are SGML with unclosed tags, so Excel reads them as raw text instead of a table." },
      { question: "What is an OFX file?", answer: "It is a statement export used by banks and brokerages — Open Financial Exchange. Your bank usually offers it next to PDF and CSV in online banking." },
      { question: "Is this OFX to Excel converter free?", answer: "Yes. No account, no payment, and no per-file charge. Convert as many statements as you like." },
      { question: "Is my bank statement uploaded anywhere?", answer: "No. The file is parsed in your browser and never sent to a server. Close the tab and the statement is gone from memory." },
      { question: "What do I get in the spreadsheet?", answer: "One OFX to Excel run produces a single Transactions sheet: date, type, amount, name, memo, transaction ID, and account." },
      {
        question: "I have a .qbo file instead. Can I use this?",
        answer: "No — this page reads .ofx and .qfx files. A QuickBooks .qbo file needs the ",
        answerLink: { text: "QBO to XLSX", tail: " converter instead.", to: "/qbo-to-xlsx" }
      }
    ]
  }
}
