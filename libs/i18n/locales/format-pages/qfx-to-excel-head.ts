/**
 * What `/qfx-to-excel`'s `<head>` reads: the title and description, the hero title and the FAQ
 * entries that feed the JSON-LD. Nothing else.
 *
 * `head` is evaluated as part of the route config, and that part rides in the entry chunk — so
 * whatever `head` reads is downloaded by every visitor, including the ones who never open this
 * page. The page's prose is in `./qfx-to-excel.ts`, which only the component imports, so it arrives
 * with the page instead. Add a block here the moment `head` starts reading it.
 */
export const qfxToExcelHead = {
  metadata: {
    title: "QFX to Excel Converter – Every Row, One Sheet",
    description: "Use this free QFX to Excel converter to turn a Quicken .qfx statement into one clean Excel sheet in your browser. No upload, no account, and nothing to install.",
  },
  hero: {
    title: "QFX to Excel Converter",
    subtitle: "Convert QFX to Excel in your browser and get one clean sheet of Quicken transactions you can filter, sort, and hand to an accountant.",
  },
  faq: {
    title: "Questions About QFX Files",
    items: [
      { question: "How do I convert QFX to Excel?", answer: "Choose your .qfx file, let the browser parse it, then download the .xlsx. There is no sign-up and nothing is uploaded." },
      { question: "Can Excel open a QFX file on its own?", answer: "No. A .qfx is a tagged transaction file, not a spreadsheet, so Excel shows the raw tags instead of rows. Converting it first gives Excel the columns it expects." },
      { question: "What program opens a QFX file?", answer: "Quicken reads a .qfx natively, and this converter reads it in the browser. Office software, Excel included, needs the file converted first." },
      { question: "Is QFX the same as OFX?", answer: "Yes. QFX is Quicken's version of OFX and QBO is QuickBooks' version; the records are the same, which is why one QFX to Excel converter can read a .qfx and a .ofx alike." },
      { question: "Is my QFX file uploaded anywhere?", answer: "No. The file is parsed in your browser and never sent to a server. Close the tab and the statement is gone from memory." },
      {
        question: "I have an .ofx file instead. Can I use this?",
        answer: "Yes. A .qfx and a .ofx are the same format under different names, and this page reads both. The ",
        answerLink: { text: "OFX to Excel", tail: " page covers that name in detail.", to: "/ofx-to-excel" }
      }
    ]
  }
}
