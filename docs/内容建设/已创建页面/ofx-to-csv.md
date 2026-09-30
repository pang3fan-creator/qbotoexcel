# /ofx-to-csv — 大纲（待审查）

> 状态：**大纲阶段**（页面 → 功能 → 文案三步里的第一步）· 2026-09-30
> 关键词：`ofx to csv`（站主 Planner 实测 **500/月**，100–1K 桶）· 引擎工作量：**零**（`parseStatementFile` + `toCsv` 都已就绪）
> 站主 2026-09-30 拍板开做。

---

## 1. 词与量级

| 词 | 月搜 | 备注 |
| --- | --- | --- |
| `ofx to csv` | **500** | 主词。与 `qbo to excel`、`qif to excel`、`qif to csv` 同为 500 —— **本站常规页大小** |
| `ofx to csv converter` | 未测 | SERP 88 results，与主词同一批结果 |
| `convert ofx to csv` | 50 | 长尾变体，不单独建页 |
| `ofx to qif` | 50 | **不做**（SERP 干净但没人搜） |
| `ofx converter` | 5,000 | **不做**：被 ofx.com（跨境汇款，787K 访问/月）品牌污染 |

---

## 2. SERP 证据（2026-09-30，真浏览器实测，`hl=en&gl=us`）

- **结果数**：`ofx to csv` **About 84 results**；`ofx to csv converter` 88 —— 词盘很小（本家族普遍 80–130）
- **AI Overview：两个词都有** ✓，内容为「把 .ofx 拖进一个 secure online converter → 核对日期/收款人/金额 → 转换 → 下载」，并**点名竞品**：OFX to CSV Converter、FileTailored；第二问还点名 **CapyParse** 并明确说它「in-browser and private」
- **榜单**：

| 站点 | 月访问 | 平均停留 | 建站 | 说明 |
| --- | --- | --- | --- | --- |
| ofxconverter.com | 14.31K | 01:17 | 2022-01 | 一页吃 OFX/QFX/QBO → Excel/CSV；本站登记在册的老对手 |
| **ofxtocsv.com** | 4.73K | **00:00:00** | 2019-11 | **本词 EMD，且停留为 0 —— 脆弱占位者** |
| FileTailored | 132.97K | 00:00:28 | 2025-05 | 「batch / locally / 100% data privacy」，但**限 10 文件 ×10MB** |
| CapyParse | — | — | — | 主张「No Upload Needed」，AI Overview 点它做隐私方案 |
| Microsoft Marketplace | — | — | — | 有一个叫 "OFX to CSV Converter" 的应用页 |

- **PAA 4 问**：How can I convert an OFX file to Excel? / How can I convert a QIF file to CSV format? / **How can I open an OFX file?** / How do I convert my file to CSV?

### ⚠️ 与 `/qif-to-csv` 那轮的关键差异（决定本页人格）

`qif to csv` 那轮的五家**全是上传式** → 楔子是「浏览器本地、不上传」，独占。
这里 **FileTailored 与 CapyParse 已经在喊同一句话** ✗ —— **楔子不再独占**。所以本页不能把"隐私"当唯一卖点，必须靠**别的东西**立住（见 §4）。

---

## 3. 为什么这家 EMD 弱

`ofxtocsv.com` 只有 4.73K 访问/月、**平均停留 00:00:00**（打开即走）——
它的全部文案是「Simply upload your files and get them converted in seconds!」。
本站的对手是 **FileTailored（132.97K/月，但停留仅 28 秒）**，不是它。

---

## 4. 本页的人格：**一份 OFX 变成 CSV 时会丢什么**

`/ofx-to-excel`、`/ofx-to-xlsx` 讲的是 OFX 的字段体系；本页讲**CSV 这份具体产物**：
「OFX 是记录流，CSV 是一张平表；平表保得住什么、保不住什么，以及为什么保不住的部分**不是 bug**」。

这是本站有别于三家竞品的地方 —— 他们只说"快、免费、安全"，我们把**产物的边界**说清楚。

---

## 5. 引擎事实（逐条核自代码，2026-09-30）

**读（`parseStatementFile`，每个 `<STMTTRN>` 块）**：

| 输出列 | 来源 |
| --- | --- |
| `date` | `<DTPOSTED>`（归一化） |
| `type` | `<TRNTYPE>` |
| `amount` | `<TRNAMT>`（`parseAmount` 认文件里的符号，不假设支出为负） |
| `name` | `<NAME>`，没有则 `<PAYEE>` |
| `memo` | `<MEMO>` |
| `transactionId` | `<FITID>`，没有则 `<CHECKNUM>` |
| `account` | `*ACCTFROM` 聚合里的**第一个** `<ACCTID>` |

**两条只有本站能讲清的事实**：

1. **OFX 1.x（SGML）与 2.x（XML）都读得动**：1.x 是 ASCII 头声明 `ENCODING`/`CHARSET`（例如 `CHARSET:1252` = Windows-1252）的 SGML，1.x 的编码取自它自己的声明，2.x 的 UTF-16 由字节判定 —— 站内 fixture 里就有一个 sgml+cp1252 的样本。
2. **账户列不会被"转账对手账户"污染**：`ACCTID` 也出现在转账目标（`*ACCTTO`）里，早期实现会把转账对手的账户写进后面每一行 —— 现在只接受 `*ACCTFROM` 里的第一个 `ACCTID`。这是代码里有注释、有回归记录的一条。

**写（`toCsv`）**：BOM `\uFEFF` + CRLF 换行；只有值里含 `"`、`,` 或换行时才加引号，内部 `"` 写成 `""` —— 即 RFC 4180 的规则。列头用人话（`HEADER_LABELS`）：`Date, Type, Amount, Name, Memo, Transaction ID, Account`。

**注意与 QIF 页的差异**：本页 **有 `Type`、无 `Category`**；`/qif-to-csv` 是**有 `Category`、无 `Type`**（QIF 带类别，OFX 不带）。

---

## 6. 能说 / 不能说（写作红线）

**能说**（代码支撑）：浏览器内完成、不上传 · 7 列如上 · 1.x/2.x 与老编码都读得动 · 金额符号随文件 · 账户列是对账单自己的账户 · `FITID` 落进 `Transaction ID`（缺则用 `CHECKNUM`）· 读不出的行会丢弃并计数。

**不能说**：

- ✗ **有预览表格** —— 共享转换器**没有预览**，只有「Converted N transactions successfully」+ 下载按钮（`/qif-to-csv` 那轮踩过这个坑）
- ✗ 「余额、币种一起导出」—— `<CURDEF>`、`<LEDGERBAL>` 不在行结构里，**就是丢掉的**
- ✗ 「投资账户的股票交易也能转」—— `<BUYMF>`/`<SELLSTOCK>` 等不在 `<STMTTRN>` 里，**纯投资对账单转出 0 行**。
  结果面板会说明「这看起来是一份投资对账单，只有现金交易能转」，页面按这个意思如实写。
  （注意：那句话**不是**复用首页的字符串 —— 每个格式页在自己的 `converter` 块里各写一份，`format-pages/ofx-to-excel.ts:23,27` 就是这么做的，新页要自己写一套。）
- ✗ 「支持所有银行」这类无法验证的承诺
- ✗ **「也能转 .qbo」** —— 本页 `extensions={OFX_EXTENSIONS}`（`['.ofx', '.qfx']`），`.qbo` 会被校验拒掉；那是 `/qbo-to-csv` 的活

---

## 7. 页面结构（`sections`，本页自有顺序）

```tsx
sections={['howTo', 'about', 'format', 'fieldGuide', 'troubleshooting', 'useCases', 'faq']}
```

七个块，与 `/qif-to-csv` 的八个（`howTo, format, fieldGuide, troubleshooting, excelWorkflow, useCases, about, faq`）**既不同序也不同数** ✓

| 块 | 内容计划 |
| --- | --- |
| `howTo` | 3 步：选 **.ofx 或 .qfx**（页面只接受这两种扩展名，与 `/ofx-to-excel` 一致；`.qbo` 是另一页）→ 转换（每个交易记录变成一行）→ **核对它报告的行数**再下载。收尾句说清楚产物：**金额是普通十进制、日期是 `YYYY-MM-DD` 文本**（不是“值”），并点明余额与币种不进 CSV |
| `about` | OFX 是记录流、CSV 是平表；一份对账单里有什么，平表保得住什么。**外链 1** |
| `format` | OFX vs CSV 的本质差别（记录流 vs 网格）：为什么不能直接双击打开 .ofx；为什么币种/余额/投资明细进不了 CSV |
| `fieldGuide` | 7 列对照表：列名 → OFX 标签 → 注意点（`FITID` 缺失时用支票号；`TRNTYPE` 是什么；金额符号） |
| `troubleshooting` | 0 行的三种原因（纯投资对账单 / 没有 `<STMTTRN>` / 编码声明与实际不符）；金额正负号；重复 `FITID`。**外链 2** |
| `useCases` | CSV 拿去干什么：导入别的记账软件、做透视表、跟银行流水对账 |
| `faq` | 先吃 PAA：How do I open an OFX file? / Do I need Excel installed? / Where did the currency and balance go? / Is my file uploaded?（+ `.qbo` 那条，链到 `/qbo-to-csv`） |

**微文案（转换器卡片）**：`Choose your OFX file` / `Drop a .ofx or .qfx here, or click to browse` / `Your file is read in this tab and never uploaded.` 等 —— 与兄弟页措辞区分开，**且不得提 `.qbo`**（本页 accept 列表不含它）。

---

## 8. 外链引用计划（**1 条**）

**只用 FDX / OFX Work Group**（`about` 块），支撑「OFX 是什么、谁在维护」这一句。

**砍掉 RFC 4180** —— 交叉审阅时核过：RFC 4180 §2 里可引的好句子已经被两个页面切完了。

| 页面 | 已占用的规则 |
| --- | --- |
| `/qbo-to-csv` | *"Each record is located on a separate line, delimited by a line break (CRLF)."* |
| `/qif-to-csv` | 含逗号/引号/换行的字段加引号、字段内引号翻倍 |

本页再引就是重复同一句话。CSV 的引号与换行规则本就是常识性描述，**用自家文字写**即可 —— 引用是用来说明「这条主张可查」，不是装饰。

---

## 9. 内链计划

- `→ /ofx-to-excel` 或 `→ /ofx-to-xlsx`：在 `format` 块里点明"要保留格式、公式、多张表就去 XLSX"（一句，位置由写作时决定）
- 首页正文保持 3 条上限，**不加**

---

## 10. 待确认 / 风险

1. **不能与 `/qbo-to-csv` 撞车**（本页最大的写作风险）：那页（他人所建）已经占了
   ①「记录流 → CSV」的叙事 ② RFC 4180 的 CRLF 那一句 ③「为什么列看起来不对」这套讲法。
   本页必须锚在**三条 OFX 专属事实**上：**OFX 1.x SGML 与老编码、账户列取自 `*ACCTFROM`、投资对账单只出金流**。
2. **"隐私"不再是独占卖点**（§2 已证：FileTailored 与 CapyParse 都在喊），所以 `about`/`faq` 里不能把它当唯一理由
3. 密度目标：按 `content-profile.md` §7 的口径（**首次抓取可见文案**），落 1%–3% 带内

---

## 11. 实施清单（**新架构** —— 2026-09-30 的 i18n 拆分之后）

> ⚠️ 页面文案**不在** `en.ts` 里。提交 `593fae0` 把八个格式页的文案拆成了每页两个模块，契约见 `content-profile.md` §1 与 `libs/i18n/AGENTS.md`。

| # | 动作 | 文件 | 忘了会怎样 |
| --- | --- | --- | --- |
| 1 | 新建页面散文模块 | `libs/i18n/locales/format-pages/ofx-to-csv.ts` → `export const ofxToCsv = { ...ofxToCsvHead, converter, howTo, about, format, fieldGuide, troubleshooting, useCases, faq, cta }` | 渲染 `undefined`（响） |
| 2 | 新建 head 模块 | `libs/i18n/locales/format-pages/ofx-to-csv-head.ts` → `export const ofxToCsvHead = { metadata, hero, faq }`（**只有这三样**，`head` 与 `buildJsonLd` 读的就是它们） | `<head>` / JSON-LD 缺内容（响） |
| 3 | 注册类型 | `libs/i18n/locales/format-pages/index.ts` → `FormatPageMap` 加 `ofxToCsv: typeof import('./ofx-to-csv')['ofxToCsv']` | `FormatPageKey` 不含它 → 路由类型报错 |
| 4 | 新建路由 | `apps/tanstack-app/src/routes/(root)/ofx-to-csv.tsx`，照 `/ofx-to-excel` 的写法：`head: () => seoHead('en', () => ofxToCsvHead.metadata, {...})`，`buildJsonLd()` 读 `ofxToCsvHead` | 404（响） |
| 5 | 页面组件 | `<FormatPage format="ofxToCsv" page={ofxToCsv} outputFocus="csv" extensions={OFX_EXTENSIONS} sections={[...]} />` | 渲染不出来 |
| 6 | sitemap | `src/routes/sitemap[.]xml.ts` 的 `paths` 加 `/ofx-to-csv` | **静默**：页面活着但不进 sitemap |
| 7 | 导航与页脚 | `global-header.tsx`（桌面下拉 + 移动菜单）与 `site-footer.tsx` 各加一项，并补 `en.ts` 里对应的三个标签键 | 页面没有站内入口 |
| 8 | llms.txt | `src/routes/llms[.]txt.ts` 加一行 | AI 引擎看不到 |

**不需要写的**：

- ✗ **`parse` prop** —— `QboConverter` 的默认解析器**就是** OFX/QBO statement 解析器（`qbo-converter.tsx:52-53`：「Defaults to the OFX/QBO statement parser」），本页走默认
- ✗ **`copy` prop** —— `format-page.tsx:218` 已把 `page.converter` 自动传给转换器
- ✗ **转换器组件** —— 走共享的 `QboConverter`（本页不是反向工具）

**转换器文案块要齐全**（形状照抄 `format-pages/ofx-to-excel.ts` 的同名块）：
`uploadTitle` · `uploadDescription` · `dropzone` · `fileHint` · `convert` · `converting` · `downloadExcel` · `downloadCsv` · `removeFile` · `privacy` · `success` · `investmentNotice` · `errors{invalidFile, noTransactions, noTransactionsInvestment}` —— **措辞要本页自己的**，不从兄弟页复制。

---

## 12. 验收标准（做完逐条打勾）

- [ ] `pnpm build` **先跑**（新增路由会重生成 `routeTree.gen.ts`），再 `pnpm typecheck`，0 错误
- [ ] 定向测试：`pnpm vitest run tests/unit/qbo tests/unit/seo` 全绿
- [ ] **渲染产物里逐字确认**：H1、7 个列名（`Date, Type, Amount, Name, Memo, Transaction ID, Account`）、FAQ 词条、JSON-LD 的 `FAQPage` 条目数 = 页面 FAQ 条数
- [ ] **实测一份真 `.ofx`**：转出的 CSV 用 `arrayBuffer()` 看头三字节是 `EF BB BF`（BOM），换行是 CRLF；含逗号的收款人名字带引号
- [ ] **反面验证**（红线逐条）：正文里**没有**「预览」「余额/币种一起导出」「投资交易也能转」这三类说法
- [ ] 密度：按 `content-profile.md` §7 口径量，落 1%–3%
- [ ] **已收录页面逐字节比对**：拿上一个提交重新渲染做基线，归一化 SSR 时间戳后，只有新页与 sitemap / llms / 导航应有变化
- [ ] 外链 1 条（FDX）可访问、且确实说了被引用的那句话
- [ ] 文案零硬编码、零 em dash、正文零反引号

---

## 13. 实施记录（2026-09-30，第二步完成）

**建的/改的 12 个文件**：`format-pages/ofx-to-csv-head.ts`（新）· `format-pages/ofx-to-csv.ts`（新）· `format-pages/index.ts` · `routes/(root)/ofx-to-csv.tsx`（新）· `routeTree.gen.ts`（构建自动重生）· `lib/breadcrumbs.ts` · `global-header.tsx`（桌面 + 移动）· `site-footer.tsx` · `llms[.]txt.ts` · `sitemap[.]xml.ts` · `en.ts`（3 个标签键）· 本大纲。

**验证**：`pnpm build` ✓ · tsc 0 错误 ✓ · 定向测试 124/124 ✓ · **13 个已收录页面的 `<main>` 逐字节未变** ✓ · 新页 H1/7 列/FAQ 7=JSON-LD 7/导航 2 处/页脚/sitemap/llms 全部到位 ✓ · meta title 53 含品牌、description 157，均在带内 ✓ · 密度 **1.72%**（10 次命中，脚本判定 ok ✓）。

**审查报回后修正的两处（写下来免得再犯）**：

1. **“dates and amounts written as values”是假话** —— 三处都有（散文 closing / hero 副标题 / meta description），已全部改成
   “金额是普通十进制、日期是 `YYYY-MM-DD` 文本”。已补进 `content-profile.md` §9（CSV 根本没有类型），因为四个兄弟页里三个都说过同一句。
2. **密度 0.76% 跌出下限**（当时只有 4 次命中，且 3 次堆在标题里）—— 补到 10 次、分布到正文各块。

**采纳审查的加分项**：加了那条 `.qbo` FAQ（链到 `/qbo-to-csv`，既接了 PAA 的“我手上是别的格式”困惑，也添一条内链）。

**站主捉到的一个界面 bug（2026-09-30）**：页脚 OFX 列里 `OFX to Excel` 与 `OFX to CSV` 挤在同一行。
根因：插入新链接时只匹配了 `<Link>` 自身，把第二个 `<Link>` 追加到了同一个 `<li>` 里（其他列都是每个链接一个 `<li>`）。
已修为各自一个 `<li>`，并截图确认（无头浏览器 `agent-browser`，`ego-browser` 截图会超时）。
**教训（验证盲区）**：接线新导航项时，不能只数 `href` 出现了几次 —— **必须查列表项包裹**（`<li>` 数 === 链接数），
否则链接存在、位置却错。同类改动以后按这个验。

**站主提出的反向内链（同日）**：新页指向了兄弟页，兄弟页却没有指向它，新页会显得孤立。
选了 **三页**，每句都接在原文已经引出的问题上（不是硬插）：

| 源页面 | 位置 | 锚文本 | 接在什么之后 |
| --- | --- | --- | --- |
| `/ofx-to-excel` | `fieldGuide.introLink` | `a plain CSV file` | “…seven columns taken straight from the OFX record.” → “The same seven columns come out as …” |
| `/ofx-to-xlsx` | `format.bodyLink` | `OFX to CSV` | “write the amounts as real numbers on the way in.” → “If plain text is what the next tool wants instead, …” |
| `/qif-to-csv` | `about.bodyLink` | `the OFX to CSV page` | “…there is no account to make before a QIF to CSV conversion will run.”（前文刚提过 QXF/QIF）→ “如果文件是 .qfx 而不是 .qif …” |

三个锚文本各不相同（一个说产物、一个点名目的页、一个带 page 字），密度复测三页均仍在带内：
**1.75% / 1.82% / 1.61%** ✓（加词但不加自己关键词，所以略降 ✓）。
渲染比对：**只有这三页的 `<main>` 变化** ✓，首页正文仍为 3 条内链、未动 ✓。
