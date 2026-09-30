# 新页面提纲：`/ofx-to-excel`

> Status: **待批准（awaiting approval）**
> Target keyword: **`ofx to excel`** — length **2.5**（`to` 作虚词计 0.5）
> Page type: **格式工具页（format/tool page）**
> Language: `en` · URL: `/ofx-to-excel`
> Created: 2026-09-21

---

## 1. 定位

| 项目 | 内容 |
|---|---|
| 读者 | 手上有一个从网银导出的 `.ofx` 对账单、想在 Excel 里做账/对账/分析的人。不懂 OFX 格式，只知道"文件打不开" |
| 搜索意图 | 我有个 OFX 文件，要在 Excel 里用。**给我一个能用的工具**，顺带告诉我为什么直接双击打不开 |
| 本页交付物 | 一个**浏览器内直接转换**的工具（不上传）+ 一张"你会拿到哪 7 列"的字段表 + 一份 Excel 后续处理步骤 |
| Done 的定义 | 页面上线 → 被 Google 收录 → 拿到 impressions → 排名（后续观察，不在本轮验收内） |

**不是**文章页、不是对比页、不是模板下载页。SERP 前排 7 条里 5 条是**能用的工具**，这个判断没有歧义。

---

## 2. SERP 证据

抓取时间 **2026-09-21**，Google.com，query `ofx to excel`，参数 `hl=en&gl=us&num=20`，用 ego-browser（用户真实 profile）。
**注意**：本机出口 IP 在日本，Google 仍按 `gl=us` 返回英文结果，但 SERP 含个性化因素（用户已登录）；难度/流量数据不从此处取，以站主的 `docs/内容建设/关键词.md` 为准。

| # | 站点 | URL | 页面类型 | 如何满足意图 | 备注（结构 / schema / 词数） |
|---|---|---|---|---|---|
| 1 | ofxconverter.com | `https://www.ofxconverter.com` | 工具 | 上传→转换→下载 | **483 词**；6 个「问句式 H2」；**零 JSON-LD**；H1「OFX file converter」；EMD，DR18 却压过 DR96 |
| 2 | filetailored.com | `.../ofx-suite` | 工具（付费） | 上传→自动映射→下载 | 有 OFX Suite 系列页；月访 132（很弱） |
| 3 | learn.microsoft.com | `.../answers/questions` | 论坛问答 | 只解释，不解决 | 2019 年帖；被 AI Overview 引用为主源 |
| 4 | capyparse.com | `/ofx-to-excel-converter` | **工具（长页）** | 本地转换，宣称 No Upload | **1320 词**；19 个 H3；**schema 最全**（FAQPage + SoftwareApplication + HowTo + BreadcrumbList）；**与我们定位最像** |
| 5 | github.com | `/ofx2xls` | CLI 工具 | 命令行转换 | 面向开发者，非大众 |
| 6 | financefileconverter.com | 首页 | **聚合目录** | 一堆转换器入口 | 460 词，14+ 个 H2 全是别的转换器，**不是单品页** |
| 7 | ofxtocsv.com | 首页 | 工具 | 转 CSV | 2019 年老域名 |
| — | **qbotoexcel.com** | `/ofx-to-excel` | 工具（**薄页**） | 转换器已可用 | **62 词**，0 个 H2，只有 SoftwareApplication |

**SERP 特性**：**AI Overview 存在**（且引用了 #3 Microsoft Q&A 与 #4 CapyParse）、People Also Ask、相关搜索（含 `QFX to Excel converter online`、`OFX viewer free download`）。无图片包/视频包/购物。

**PAA 问题**：What format is an OFX file? · Is there a free Excel to OFX converter available? · How can I convert a QIF file to CSV format?（后两条与本页弱相关）

**AI Overview 的核心论点**（就是我们要正面回答的东西）：
> "Why Direct Opening Fails — 在 Excel 里直接把 `.ofx` 当 XML 表打开通常会失败，因为 Excel 把它当纯文本或结构化 SGML/XML 读，而不是干净的表格。"

**意图结论（Intent conclusion）**：
> 搜索者手上有一个 OFX 文件，想把它变成能在 Excel 里用的表格。**最短路径是让他在本页当场完成转换**，同时解释掉那个"为什么我双击打不开"的困惑。→ **所以页面类型必须是能用的工具页，且必须包含一段「为什么直接打开会失败」的解释。**

---

## 3. 竞争缺口

**排名页没给的东西：**

1. **没人公布输出字段表**。#1、#4、#7 都是黑盒上传框，用户点下去之前不知道会拿到什么列。
2. **#1（排名第一）只有 483 词、零结构化数据**——它赢在域名和年头，内容其实很薄。这是可攻击点。
3. **#6 根本不是单品页**，是个转换器目录，对 "ofx to excel" 只是泛匹配。
4. **AI Overview 已经把"怎么做"讲完了**——所以纯说明文没有价值，**能用的工具 + 它替代不了的具体细节**才有。
5. **#4 虽然长（1320 词）但它是长在通用说明上**；我们可以在**更短的篇幅里给出更具体的产出**（7 列字段 + Excel 后续动线）。

**本页给什么：**

- 真实可用的本地转换（**数据不出浏览器**——这是最强差异点，#4 也喊这个口号，但 #1 是上传式）
- **一张明确的 7 列字段表**（date / type / amount / name / memo / transactionId / account）
- **「为什么直接打开会失败」的技术解释**（AI Overview 的高频痛点，直接命中 PAA）
- **拿到文件之后在 Excel 里做什么**（4 步动线，纯说明文竞品都没写）

**缺口成立，页面值得做。**

---

## 4. 结构

正文词数：**不设硬上限**（参考区间约 900–1100；以行文自然为准，密度与分布达标即可）。**实测 1034**。口径：抓取 SSR HTML 的 `<main>` 文本、剔除 `script`/`style` 后按空白分词（站内格式页实测 871–984；首页 1355；最接近的竞品 #4 是 1320 词）。关键词预算：**8 次**（实测命中 8 次）。
行文顺序完全沿用站内格式页模板（`format-converter-page.tsx`），变体块选 **XLSX 变体**（`fieldGuide` + `excelWorkflow`）——因为关键词是 "excel"，且 `fieldGuide` 正好承载我们的差异点。

| # | Section id | Heading（**页面语言：英文，Title Case——与站内一致**） | 覆盖什么 | 词（计划） | 关键词命中 |
|---|---|---|---|---|---|
| 1 | `hero` | **OFX to Excel Converter** | H1 + 副标题 + 转换器组件 | 30 | **2**（H1 + 副标题） |
| 2 | `howTo` | **How to Convert OFX to Excel** | intro + 3 步 + closing | 140 | **1**（标题） |
| 3 | `about` | What Is an OFX File? | `about.body`：OFX 是什么、谁产生它、1.x 是 SGML 而非 XML | 120 | **1**（正文） |
| 4 | `useCases` | What an Exported Statement Lets You Do | `useCases.intro` + 5 条 | 100 | 0 |
| 5 | `format` | Why an OFX File Will Not Open in Excel Directly | `format.body` + **4 个 point**（正面回答 AI Overview 的痛点） | 170 | **1**（正文） |
| 6 | `fieldGuide` | What Each Column in the Spreadsheet Means | `fieldGuide.intro` + **7 行字段表** | 110 | **1**（正文） |
| 7 | `excelWorkflow` | What to Do With the File in Excel | `excelWorkflow.intro` + 4 步 | 100 | 0 |
| 8 | `faq` | Questions About OFX Files | **6 条** | 160 | **2**（分散在 2 条答案里） |
| 9 | `related` | Related converters | 内链一行 | 10 | 0 |
| 10 | `cta` | Convert your OFX file to Excel | title + subtitle + button（锚到 `#converter`） | 20 | 0 |
| | | | **合计（计划 / 实测）** | **960 → 1034** | **8 → 8** |

**标题中的关键词只在 2 个标题里出现**（H1 + howTo H2），占标题总数（10 个）的少数——刻意如此，避免"每个标题都塞关键词"的机器味。

---

## 5. 标题族

| 元素 | 草案 | 长度 | 含关键词 |
|---|---|---|---|
| **H1** | `OFX to Excel Converter` | 22 | ✅ 精确短语 |
| **Meta title** | `OFX to Excel Converter – Free & Private` | 39 **+13 品牌后缀 = 52** | ✅ 精确短语 |
| **Meta description** | `Drop an OFX bank statement here and get a spreadsheet back. This free OFX to Excel converter runs in your browser, so your transactions are never uploaded.` | **155** | — |

- 三者分工：H1 说明"这是什么"；meta title 在结果列表里**靠限定词抢点击**（`Free & Private`，与首页的 `Free & Local` 区分开，避免两页标题雷同）；description 给"结果 + 为什么安全点下去"。
- 均在站内实测区间内（meta title 50–55、description 148–157）。
- ✅ **已批准并实施**：改掉了现行 meta title（原为 `OFX to Excel Converter – XLSX & CSV Export`）。新值解码后实测 **52** 字符（含品牌后缀）。

---

## 6. 关键词计划

- 公式：`y = x · b / c` = `960 × 0.02 ÷ 2.5` = **7.68 → 8 次**
- 允许区间（1%–3%）：**4 – 11 次**
- 分布：H1 `1` · howTo 标题 `1` · hero 副标题 `1` · about 正文 `1` · format 正文 `1` · fieldGuide 正文 `1` · FAQ 答案 `2` —— **合计 8**
- 测量切片：**正文**（hero→excelWorkflow）/ **FAQ** / **整页**
- 承载其余语义的自然变体（**不计入**）：`OFX file`、`bank statement`、`OFX statement`、`transaction rows`、`spreadsheet`、`XLSX`
  （**本版文案刻意不含 `QFX`**；此判断后已作废：工具现在同时接受 `.qfx`，并已有独立页 `/qfx-to-excel`）
- 反堆砌：任一 section 不超过 2 次；FAQ 的 2 次分散在 2 条不同答案。

---

## 7. 链接

**出站（本页正文，实测渲染）：**

| 目标 | 锚文本 | 位置 |
|---|---|---|
| `/` | `QBO to Excel` | `howTo.introLink`（正文段落内） |
| `/qbo-to-xlsx` | `QBO to XLSX` | FAQ 最后一条的 `answerLink` |

> 本页**没有** `related` 区块 —— 全站都没有这个区块。上面两条就是本页全部的正文出站内链；数量由本页内容决定，不与其他页面看齐。

> **约束已更新（2026-09-28）**：格式页现由 `components/qbo/format-page.tsx` 按**每页自己的 `sections` 列表**渲染；正文段落可用 `bodyLink` 直接内嵌链接，**段落数与内链数各页自定**。

> 边界声明：**本页拥有 `ofx to excel`（OFX 银行对账单 → Excel）**；`/qbo-to-xlsx` 拥有 `qbo to xlsx`（QuickBooks 文件 → Excel）。两页互链但**锚文本不同**，避免被当成同一主题。

**入站（爬虫怎么找到它，实测）：**

| 来源 | 链接所在 | 已确认？ |
|---|---|---|
| `/`（首页） | 正文段落内嵌（`bodyLink`） | ✅ |
| `/qbo-to-csv` | 正文段落内嵌（`bodyLink`） | ✅ |
| `/qbo-to-xlsx` | 正文段落内嵌（`bodyLink`） | ✅ |
| `/ofx-to-xlsx` | `howTo.introLink`（正文） | ✅ |
| `/qfx-to-excel` | FAQ 最后一条的 `answerLink`（正文） | ✅ |
| `global-header` / `site-footer` | 导航 / 页脚 | ✅ |
| `sitemap.xml` | 发现（非权重） | ✅ |

**出站 2 条、正文入站 5 条**（均为 2026-09-28 实测）。此前“入站只有页脚式内链、仅 2 条”的说法基于已不存在的 `related` 区块，已更正。

---

## 8. FAQ / HowTo

**HowTo 3 步：**
1. 选择或拖入 `.ofx` 文件
2. 在浏览器里解析（不上传）
3. 下载 XLSX

**FAQ 6 条**（问题直接取自 AI Overview 痛点 + PAA）：

1. **Why won't my OFX file open in Excel directly?** — OFX 1.x 是 SGML 而不是合法 XML，Excel 会把它当纯文本；即使导入也读不出嵌套的 transaction 块。
2. **What is an OFX file?** — Open Financial Exchange，银行/券商导出的对账单格式；1.x 用 SGML，2.x 用 XML。
3. **Is this OFX to Excel converter free?** — 免费、无需账号、单文件无限制。
4. **Is my bank statement uploaded anywhere?** — 不。解析与生成全在浏览器内存里完成。
5. **What exactly do I get in the spreadsheet?** — 7 列，见字段表。
6. **My file is `.qbo`, not `.ofx` — what now?** — 链接到 `/qbo-to-xlsx`。

> ⚠️ FAQ 第 6 条是**唯一提到 QBO 的地方**。原先草稿里提 `.qfx`——**本版删除**；该判断后已作废：工具随后接受 `.qfx`（`extensions.ts` 的 `OFX_EXTENSIONS`），并已有独立页 `/qfx-to-excel`。

---

## 9. 结构化数据

沿用站内格式页约定：JSON-LD `@graph` = **`SoftwareApplication` + `FAQPage`**（FAQ 条目必须与页面 FAQ 一一对应）。
**不输出 `HowTo` schema**：站内现有页面均无，且 Google 已弃用 HowTo 富结果，只给单页加也不一致。（原待决问题 #5 按契约关闭，见 §12）

---

## 10. 验收标准

**机器可验（✅ = 已实测通过）：**

- [x] 正文词数：**不设硬上限**（参考区间约 900–1100）；**实测 1034**，密度与分布均达标
- [x] 关键词命中 **8** 次，密度 **1.93%**（区间 1%–3%）
- [x] 关键词出现在 **H1**（`OFX to Excel Converter`）与 **howTo H2**（`How to Convert OFX to Excel`）
- [x] 任一 section 命中不超过 2 次（实测最大 = hero 2 / faq 2）
- [x] meta title 含品牌后缀后 **52** 字符（50–55）；description **155**（148–157）
- [x] 所有内部链接指向本站（本站只有 en，无跨语言问题）
- [x] 页面有 **2** 条爬虫可见内链（`/qbo-to-csv` + `/qbo-to-xlsx` 的 related 区块）
- [x] `pnpm typecheck` / `pnpm build` / `pnpm test`（22 文件 / 189 测试）全绿
- [x] **渲染产物核对**：预览服务器抓取 HTML，确认 1034 词已渲染、FAQ `<details>` 6 个 = JSON-LD FAQPage 6 条

**人工判断：**

- [ ] 读起来像人写的（无脚手架句式、段落长短不均、承认局限）
- [ ] 每条声明都能在站内自证（尤其"不上传""7 列"，要对得上 `converter.ts`）
- [ ] 读者看完能**当场把 OFX 变成 Excel**，不需要再跳出去找别的工具

---

## 11. 实施清单

| # | 文件 | 动作 |
|---|---|---|
| 1 | `libs/i18n/locales/en.ts` → `formatPages.ofxToExcel` | 补齐 `howTo` / `about` / `useCases` / `format` / `fieldGuide` / `excelWorkflow` / `faq` / `related` / `cta`（**当前只有 metadata + hero + converter**） |
| 2 | `apps/tanstack-app/src/components/qbo/ofx-converter-page.tsx` | ✅ **已新建** `OfxConverterPage`；`related` 只渲染 home/csv/xlsx（排除自身）；hero 的转换器包裹层加了 `id="converter"` 让 CTA 锚点真正生效 |
| 3 | `apps/tanstack-app/src/routes/(root)/ofx-to-excel.tsx` | ✅ 已改用新组件；JSON-LD `@graph` 已补 `FAQPage`（6 条） |
| 4 | `apps/tanstack-app/src/routes/sitemap[.]xml.ts` | ✅ 已有 `/ofx-to-excel`，无需改 |
| 5 | `docs/内容建设/关键词.md` | **登记表只读**（内容建设流程不改；数据与登记行由站主提供）；登记行**已于 2026-09-28 录入**，见 `关键词.md` §3 |
| 6 | 验收 | `pnpm typecheck` → `pnpm build` → `pnpm test`，再核对渲染产物 |

---

## 12. 待决问题 → 决策记录（已全部拍板）

| # | 问题 | 决定 | 影响 |
|---|---|---|---|
| 1 | 组件策略 | **新建 `OfxConverterPage`**（不动 `FormatConverterPage`） | 不改现有线上组件 |
| 2 | meta title | **换成 `OFX to Excel Converter – Free & Private`** | ⚠️ 线上文案改动**已授权** |
| 3 | FAQ 文件类型 | **只提 `.ofx`**；`.qbo` 仅在 FAQ 第 6 条以**文字**提及（站内模板不支持答案内嵌链接）；不扩 `accept` | FAQ 第 6 条按此写 |
| 4 | 首页 `related` 加 OFX | **暂不加**（保持现有 2 条内链） | 首页不动 |
| 5 | HowTo schema | **不加**（契约已禁止） | JSON-LD 仍为 `SoftwareApplication + FAQPage` |

无剩余待决问题。**Gate 2 已批准**，Phase 3 已完成。

---

## 13. Phase 3 验收报告（实测）

预览服务器抓取 `http://localhost:7022/ofx-to-excel` 的 SSR HTML，在 `<main>` 范围内计数。

| 指标 | 目标 | 实测 | 判定 |
|---|---|---|---|
| 正文词数 | 约 900–1100（不设硬上限） | **1034** | ✅ |
| `ofx to excel` 命中 | 8 | **8** | ✅ |
| 密度 | 2.0% | **1.93%** | ✅ 落在 1–3% |
| meta title 长度 | 50–55 | **52** | ✅ |
| meta description | 148–157 | **155** | ✅ |
| JSON-LD 类型 | SoftwareApplication + FAQPage | **两条 | 无 HowTo** | ✅ |
| FAQ `<details>` | 6 | **6** | ✅ 与 JSON-LD 一致 |
| H1 | 1 个 | **1** | ✅ |
| H2 | 8 个（Title Case） | **8** | ✅ |
| 内链（related） | 3 条，排除自身 | **/ , /qbo-to-csv , /qbo-to-xlsx** | ✅ |

**逐段命中分布**（防止堆砌）：hero 2 · howTo 1 · about 1 · useCases 0 · format 1 · fieldGuide 1 · excelWorkflow 0 · faq 2 · cta 0 = **8**，最大单段 2 次。

**待办**：Gate 3（发布）——⚠️ **push 到 `main` 就是生产上线**（站主已确认）；提交与推送均需站主明示同意。
