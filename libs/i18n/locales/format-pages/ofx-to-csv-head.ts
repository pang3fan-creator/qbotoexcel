/**
 * What `head` and `buildJsonLd` read for the OFX to CSV page, and nothing else.
 *
 * The router does not lazy-load `head`, so whatever this module holds rides in the entry chunk
 * for every visitor. Keeping it to `metadata`, `hero` and `faq` is what keeps one page's copy
 * out of everyone else's download; `libs/i18n/AGENTS.md` has the rule and the probe that
 * establishes it. The prose lives in `./ofx-to-csv.ts`, which spreads this module.
 */
export const ofxToCsvHead = {
  metadata: {
    title: "OFX to CSV Converter – Rows You Can Sort",
    description: "A .ofx or .qfx statement becomes a CSV you can open anywhere: one row per transaction, seven columns, plain decimals and sortable dates. Nothing is uploaded.",
  },
  hero: {
    title: "OFX to CSV Converter",
    subtitle: "Turn an OFX or QFX bank statement into a CSV table in your browser: the seven columns the file actually carries, amounts as plain decimals, dates that sort, and nothing sent anywhere.",
  },
  faq: {
    title: "OFX to CSV Questions",
    items: [
      {
        question: "How do I open an OFX file?",
        answer: "An OFX file is a run of tagged records, not a table, so a spreadsheet opens it as one column of tags. Converting it to CSV or XLSX is what turns each record into a row, and this page does that in your browser.",
      },
      {
        question: "Can Excel open a .ofx file on its own?",
        answer: "Not as a table. Excel reads it as text, because the file is not delimited by commas or tabs. Once it is a CSV, Excel, Sheets and Numbers all open it directly.",
      },
      {
        question: "Which columns does the CSV have?",
        answer: "Seven: Date, Type, Amount, Name, Memo, Transaction ID and Account. They are the fields a statement's records carry, and the field guide below says which tag each one comes from.",
      },
      {
        question: "Where did the account balance and the currency go?",
        answer: "They are not in the CSV by design. A balance belongs to the statement rather than to any one transaction, and a table of transactions has no column to put it in, so the file keeps only what belongs to a row.",
      },
      {
        question: "My statement is a brokerage account and the result was empty. Why?",
        answer: "A brokerage statement keeps its trades in their own records rather than in transaction rows, so only the cash movements can be read. When the converter finds none, it says so instead of leaving you with an unexplained empty table.",
      },
      {
        question: "Is my bank statement uploaded anywhere?",
        answer: "No. The file is read in the page you are looking at, and no copy of it leaves your device.",
      },
      {
        question: "I have a .qbo file instead. Can I convert it here?",
        answer: "Not on this page: it reads .ofx and .qfx statements, which is what most banks hand you. A .qbo file is a QuickBooks download rather than a bank one, and ",
        answerLink: { text: "the QBO to CSV page", tail: " reads that format.", to: "/qbo-to-csv" },
      },
    ],
  },
}
