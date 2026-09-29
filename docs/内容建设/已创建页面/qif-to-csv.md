# `/qif-to-csv` 内容大纲（Gate 2 待批）

> 本文是 Phase 2 交付物。SERP 证据与计划在同一个文件里，便于逐条核对。
> **正文一个字都还没写。** 批准后进 Phase 3。
> 上一轮（`/qbo-to-qif`）因 KP 实测 0~10 被否，本页是依 KP 数据重新选题的结果（见 §1 注册表状态）。

---

## 1. 关键词与定位

| 项 | 值 |
|---|---|
| 目标关键词 | `qif to csv`（长度 **2.5**：`qif` 1 + `to` 0.5 + `csv` 1） |
| 页面类型 | **工具页**（转换器在页面顶部；文案解释工具替用户做的判断，以及表格装不下的东西） |
| URL | `/qif-to-csv`（**新建**） |
| 语言 | 英文（站内唯一语言） |
| 读者 | 手里有一个 `.qif`（多数是 Quicken 导出，也有 Microsoft Money / GnuCash 的），要立刻拿到一个能在 Excel / Sheets / Numbers 里打开的表格的人 |
| 注册表状态 | 站主 KP 实测 **100–1000/月**；同族已上线页 `qif to excel`、`csv to qif`、`qbo to csv` 同为 100–1000 档 |
| 冲突检查 | ✅ 无。`qif to csv` 在 i18n、sitemap、登记表里均未出现。`/qif-to-excel` 是同输入异输出，`/csv-to-qif` 是反向，三者边界见 §13 |
| 完成的样子 | 页面能真的把一个 `.qif` 变成 CSV（含引号、BOM、CRLF 逐字节可验），文案每条都能对着代码复核，且**说清了哪些 QIF 字段没有对应列** |

---

## 2. SERP 证据

**抓取方式**：Google `?q=qif+to+csv&hl=en&gl=us&num=20`（先取第 1 页，再取 `&start=10`），**2026-09-29**，ego-browser 有头模式（真实用户 profile，非 headless）。同一查询连抓两遍，结果一致。

**本轮证据的已知缺口**（诚实标注）：未取 AITDK 的月访问/停留/建站年份（上一轮用到了，本轮没跑）；因此对手的**流量规模无法比较**，只能比较页面结构与承诺。SERP 对已登录 profile 有个性化偏差。

### 2.1 自然结果（两页合并，去重）

| # | 站点 | 类型 | 页面承诺 |
|---|---|---|---|
| 1 | financefileconverter.com/qif-to-csv-converter | 工具（**服务端上传**） | "The easiest way to convert QIF files to CSV" |
| 2 | apps.microsoft.com | 应用商店 | 桌面工具上架页 |
| 3 | accountingconverter.com/tools/qif-to-csv | 工具（**上传**） | "Convert QIF to CSV for Spreadsheets & Migration" |
| 4 | reddit.com/r/AccountingFiles | 论坛 | "Best way to convert QIF to CSV?"（4 条回复） |
| 5 | autymate.com/tools/qif-to-csv-converter | 工具（**上传**） | "Free QIF to CSV Converter Online" |
| 6 | statementextract.com/convert/qif-to-csv | 工具（**上传**） | "QIF to CSV Converter Free Online \| Quicken to Excel Export" |
| 7 | financefileconverter.com（首页） | 工具 | 同上站点的入口页 |
| 8 | linkedin.com（CPA 的帖子） | 社交 | "How to convert QIF to CSV in under a minute" |
| 9 | jpg2go.com/qif-to-csv | 工具（**上传**） | "QIF to CSV Converter Online" |
| 10 | justanswer.com | 付费问答 | "How to Convert QIF File to CSV?" |
| 11 | csvall.com/qif-to-csv | 工具 | "QIF to CSV Converter, Free, Quicken Export to Excel" |
| 12 | bankconvert.com/convert/qif-to-csv | 工具 | "Convert QIF File to CSV" |
| 13 | windley.com（2009 年博客） | 教程 | "Converting QIF Files to CSV"——教你自己写脚本 |
| 14 | community.tiller.com | 论坛 | "QIF to CSV conversion for **ex-Quicken users**" |
| 15 | sanctumpdf.com/qif-to-csv | 工具 | "Read & Export QIF Files Online" |
| 16 | qif2csv.software.informer.com | **下载目录** | QIF2CSV 桌面版（v4.0） |
| 17 | community.quicken.com | 论坛 | "Convert from QIF or QFX to CSV"（**已关闭**的官方社区帖） |
| 18 | apps.microsoft.com（第二次出现） | 应用商店 | 同上 |

### 2.2 SERP 特征

- **AI Overview：有。** 它的答案原文是"upload 到 FinanceFileConverter 这类免费在线工具"，步骤里写的是"Click the upload button and select your exported .qif file"，并在结尾按**来源程序**（Quicken / Microsoft Money / GnuCash）和**目标程序**（Excel / QuickBooks / Xero）追问。
- **PAA：4 条** —— "How can I convert a QIF file to Excel?" / "**Is QIF still used today?**" / "**What is QIF vs CSV?**" / "How can I open a QIF file?"
- **论坛与社区密集**：官方 Quicken 社区（帖子已关闭）、Reddit、Tiller 社区各占一席 —— 说明真实使用者的疑问集中在"这东西还在用吗""和 CSV 差在哪""怎么打开"。
- 全场**没有 EMD 专站**（没有 `qiftocsv.com`），也没有任何平台型大站（无 Intuit 帮助页、无 Microsoft 文档）。

### 2.3 对手页面实测（逐个打开量的）

| 站点 | 类型 | 正文词数 | 上传框 | FAQ | 结构化数据 | 主要 H2 |
|---|---|---|---|---|---|---|
| financefileconverter.com | 专页 | 600 | **有** | 有 | **无** | "Trusted by industry leaders" / "Built for Busy Professionals" / "Why Choose…" / "How to convert QIF to CSV" / FAQ |
| accountingconverter.com | 专页 | 1173 | **有** | 有 | WebApplication | How It Works / **What's Inside a QIF File** / **Supported QIF Account Types** / **What is QIF?** / **What is CSV?** / When to Use This |
| autymate.com | 专页 | **1789** | **有** | 无 | BreadcrumbList+WebApplication+FAQPage | **A QIF Is Not One Table** / What Comes Back / **Fix the Category Column First** / **The Columns Are Not the Same Every Time** |
| statementextract.com | 专页 | 744 | **有** | 有 | SoftwareApplication+FAQPage | Why Use Our Free… / Who Uses This / Common Use Cases / **Best Free QIF to CSV Converter** |
| jpg2go.com | 专页 | 575 | **有** | 有 | **无** | How to Convert / Why Choose / More Tools / FAQs |
| qif2csv.software.informer.com | 下载目录 | 288 | 无 | 有 | SoftwareApplication+VideoObject | 桌面软件（4.0） |
| community.quicken.com | 论坛 | 659 | 无 | 无 | DiscussionForumPosting | 帖子已关闭 |

**意图结论**：搜 `qif to csv` 的人手里已经有一个 QIF 文件，要的是**立刻可用的表格**，不是原理 —— 所以页面类型必须是工具页（顶部就是转换器）。但 AI Overview 已经把"怎么做"答完了（上传 → 下载），且点名了 5 个**上传型**工具；同时 autymate 已经在讲"QIF 不是一张表""列不是每次都一样"。因此**本页的竞争点不是"能转"，而是两件别人没说的事**：文件不必上传，以及**具体哪些列、哪些东西没有列**。

---

## 3. 竞争空白（本页存在的理由）

排名页面没有给出的，本页给：

1. **不上传**：实测的 5 个工具页**全部**是上传型（`input[type=file]` + 服务端处理），AI Overview 的答案原文也是"Click the upload button"。本页在浏览器内完成，文件不离开设备 —— 对银行/账单文件这是实质差异，不是修辞。
2. **完整列清单**：没有人公布"QIF 的哪个字段变成哪一列"。只有 autymate 用两个 H2 碰了这个话题（"A QIF Is Not One Table"、"The Columns Are Not the Same Every Time"），但没有给出对应关系。本页能给出**代码级**的对应表。
3. **列为什么变**：`Account` 列只在文件**明确写了账户**（有 `!Account` 段）时才出现 —— 这条现在没人讲，而它正是"为什么这次多了一列"的答案。
4. **CSV 自身的规则**：收款人或备注里带逗号/引号/换行时字段会被正确加引号（RFC 4180）；文件开头带 UTF-8 BOM（Excel 双击不乱码）；行尾是 CRLF。**没有一个对手页提到过**，而朴素转换器恰恰在这里让整行错列。
5. **有什么装不下**：对账状态（`C`）、分录拆分（`S`/`E`/`$`）、账户类型（`!Type:`）都没有对应列；投资账户段（`!Type:Invst`）整段不读。诚实写明，并说明哪些是刻意的设计。
6. **金额与日期的落法**：金额写成数字（整元会显示成 `99` 而不是 `99.00`），日期写成文件里的原样文本，随后 Excel 可能重新识别 —— 这决定了读者打开后要做什么。

---

## 4. 结构

**正文预算 ≈ 1,750 词**（自下而上估：每段先写清它必须说什么，字数从内容落出来，不是从兄弟页抄来的）。**关键词预算 9 次**（见 §6）。本页段数 9，`/qif-to-excel` 是 7 段、`/csv-to-qif` 是 6 段 —— 段数、顺序、各段内容均不同，这是有意的（§7 铁律）。

> **成稿实测（2026-09-29）**：正文 **1,587 词 / 10 次 / 1.58%**（带 1–3%）。初稿 1,284 词，经交叉审查补入「两种格式」一节与两处权威引用后升至 1,587。六项竞争空白全覆盖；竞争者正文 575–1,789 词、中位约 744。

| # | 区块 id | 标题（页面语言，原样写出） | 覆盖什么 | 词 | 命中 |
|---|---|---|---|---|---|
| 1 | hero | `QIF to CSV Converter` | H1 + 副标题（这一步在浏览器里做完，文件不发出）+ 转换器 | 55 | 1 |
| 2 | howTo | `How to convert QIF to CSV` | intro + 3 步（选文件 → 按下 Convert 后核对它报出的**行数** → 下载 CSV）+ closing。⚠️ 共享转换器**没有预览表格**（只渲染 `Converted {count} transactions successfully` 与下载按钮），初稿写的“在预览里核对行与列”是假声明，成稿已改 | 210 | 2 |
| 3 | fieldGuide | `What each column holds` | **7 列、没有 Type**：Date / Amount / Name / Memo / Category / Transaction ID / Account（各自来自哪个 QIF 字段、缺失时是什么；`Account` 条件性出现） | 250 | 1 |
| 4 | troubleshooting | `What the table leaves behind` | 4 项：对账状态（`C`）、分录拆分（`S`/`E`/`$`）、账户类型（`!Type:`）、投资账户段（`!Type:Invst`）—— **只写格式本身装不下的东西**，不写解析器实现与约定的分歧（见 §12.3） | 290 | 0 |
| 5 | excelWorkflow | `Opening the CSV in a spreadsheet` | intro + 4 步（**成稿重排**：逗号不会把行拆散（已加引号、内部引号翻倍） / BOM 让重音字符不乱码 / Excel 可能重解析日期列，需用 Data → From Text/CSV 控制 / 金额列是数字所以求和直接可用） | 230 | 0 |
| 6 | useCases | `Who converts a QIF file to CSV` | 3 项：离开 Quicken 的人、要交给会计的人、把旧 Money/GnuCash 记录搬进新工具的人 | 190 | 1 |
| 7 | about | `Where the conversion happens` | 浏览器内读取与生成；文件不经过服务器；与隐私页口径一致 | 160 | 1 |
| 8 | faq | `QIF to CSV questions` | 6 条（见 §8） | 330 | 2 |
| 9 | cta | — | 锚到 `#converter` | 35 | 0 |

合计 ≈ **1,750 词 / 9 次**（密度 ≈ **1.29%**，落在 1%–3% 带内；全量脚本报出的目标是 2% 档 14 次、带 7–19 次 —— 本站已上线两页实际落在 1.11% 与 1.28%，本页随行文走，不凑数）。

---

## 5. 标题家族

| 元素 | 定稿 | 长度 | 关键词 |
|---|---|---|---|
| H1 | `QIF to CSV Converter` | 20 | ✅ 精确短语 |
| Meta title | `QIF to CSV Converter, Nothing Uploaded` | 38 → **共 51**（含 ` \| QBOtoExcel`） | ✅ |
| Meta description | `Convert a Quicken .qif file into a CSV table in your browser. See the columns you get, what the file keeps, and what it cannot carry, with nothing uploaded.` | **156** | — |

三个界面各司其职：H1 说这是什么；meta title 给的是"不用上传"这个点击理由；description 给结果、限定条件与安全性，不做摘要。

---

## 6. 关键词计划

- 公式：`y = x · b / c` = `1,750 × 0.012 ÷ 2.5` ≈ **8.4 → 取 9 次**
- 分布：H1 `1` · hero 副标题 `1` · howTo 标题 `1` · howTo closing `1` · fieldGuide intro `1` · useCases intro `1` · about 正文 `1` · FAQ `2`（§8 第 2 与第 6 条）
- 切片测量：body（1–8 区块） / FAQ（第 8 区块） / 整页；FAQ 与单区块都不足 300 词时只报次数、不报百分比
- 携带其余语义的自然变体（不计入）：`a QIF file`、`the Quicken file`、`the table`、`comma-separated`、`the export`、`the account column`

---

## 7. 链接

**出站（外部）**：**不预设**。按站点规则，外部链接只在该句需要它才放（引文要能被点开验证）。若成文时有句子涉及**Quicken 自身的行为**（而非本工具的行为），要么配一个可打开的权威来源，要么删掉那句话。候选来源：Quicken 官方关于 QIF 导入/导出的帮助页（需实际打开确认它说了所引之事）。

**入站（爬虫怎么到这一页）**：

| 来源 | 类型 | 状态 |
|---|---|---|
| `global-header` 桌面下拉 + 移动菜单 | 手写列举 | **本轮要加**（QIF 列） |
| `site-footer` QIF 列 | 手写列举 | **本轮要加** |
| `sitemap.xml` | 列举 | **本轮要加** |
| `llms.txt` | 列举 | **本轮要加** |
| `/qif-to-excel` 正文 | 内文链接 | ✅ **站主已授权 2026-09-29** —— 锚文本随文案一并过目 |
| `/csv-to-qif` 正文 | 内文链接 | ✅ **站主已授权 2026-09-29** —— 同上 |

新页自身在成文时向外链：`/qif-to-excel`（当读者其实想要带格式的工作簿）、`/csv-to-qif`（当读者发现还得导回 Quicken）。锚文本会与去向页的入口锚文本不同。

---

## 8. FAQ（6 条，全部可由代码复核）

1. **What is the difference between QIF and CSV?** — QIF 是带字段码和账户分段的记录流；CSV 是平表。本页做的是把前者摊成后者，摊的过程有取舍（接第 2 条）。
2. **Does converting a QIF file to CSV lose anything?** — 会：对账状态、分录拆分、账户类型、投资账户段都没有列。**这一条是诚实性的核心**，也是密度预算第 2 次命中的落点。
3. **Why does my CSV have more columns than the last one I converted?** — `Account` 列只在文件写了账户时才出现（`!Account` 段）；单账户导出没有这一列是正常的。
4. **Are the dates and amounts text or numbers?** — 日期写成文件里的原样文本；金额写成数字（所以整元是 `99` 而非 `99.00`）。打开后如何显示由表格软件决定。
5. **Can I use this with a file I did not export myself?** — 能，只要它用标准字段码（`D`/`T`/`P`/`M`/`L`/`N`）和标准账户段；不认识的字段被忽略，不会让转换失败。
6. **Does the file leave my computer?** — 不会。读取与生成都在浏览器里完成（这一条同时是 meta title 的落点，因此 hero 与 about 里的同类表述会保持简短，避免同一句话在页内反复出现）。

---

## 9. 结构化数据

`pageGraph()` 输出：`Organization` + `WebSite` + `WebPage` + `SoftwareApplication` + `FAQPage` + `BreadcrumbList`，以 `@id` 互链。

**不加** `HowTo`（§8 决策：Google 已撤掉该富结果，步骤本身是语义化的 `<ol>`）；**不加** `aggregateRating` / `Review`（没有真实评价）；**不加** `Product`（不卖东西）。

---

## 10. 验收标准

**机器可核**

- [x] 正文词数 **1,587** —— 落在 1,400–2,100 区间内（初稿 1,284 未达，补引文与格式解释后达标）
- [ ] 关键词 **9 次**（±2），整页密度在 **1%–3%** 带内；切片数与百分比按脚本原样记录
- [ ] 关键词出现在 H1，且**至多 3 个小节标题**中；单区块不超过 2 次
- [ ] meta title 含品牌后 **50–55**；description **148–157**
- [ ] 页面内的内链全部解析到**同语言**页面
- [ ] 该页至少有 1 条可爬入站链接（header / footer / sitemap 三项已保证）
- [ ] `pnpm build` 与 `pnpm typecheck` 通过；`tests/unit/qbo/` 定向测试通过（引擎不改，预期 104 条不变）
- [ ] **产物逐字节验证**：`.qif` → CSV 的字节流确认 ①首字节为 UTF-8 BOM ②行尾 `\r\n` ③收款人含逗号时该字段被引号包住、内部引号翻倍 ④多账户文件出现 `Account` 列、单账户文件不出现 ⑤投资段文件不产出记录
- [ ] 新页渲染后，其余页面除 **header / footer 两处（本轮刻意新增导航项）** 外无任何变化；以**重渲上一提交**为基线比对，不用截图

**需要人判断**

- [ ] 读起来像人写的：段落长短不齐、没有脚手架句（"In today's fast-paced world"之类）、敢于写下一个限制
- [ ] 每一条声明都能对着代码或站点事实复核（尤其 §8 第 4、5 条）
- [ ] 读者不离开本页就能完成"把 QIF 变成能用的表格"这件事
- [ ] 与 `/qif-to-excel`、`/csv-to-qif` 读起来是三个不同的页面，而不是换皮

---

## 11. 实施清单

1. `libs/i18n/locales/en.ts` → 新增 `formatPages.qifToCsv`（全部文案）+ `header.navigation.qifToCsv`（导航标签）
2. `apps/tanstack-app/src/components/qbo/format-page.tsx` → `FormatPageKey` 增加 `'qifToCsv'`
3. `apps/tanstack-app/src/routes/(root)/qif-to-csv.tsx` → 新建（`parse={parseQifFile}`、`outputFocus="csv"`、`extensions={QIF_EXTENSIONS}`、`sections` 按 §4）
4. `apps/tanstack-app/src/components/global-header.tsx` → QIF 列（桌面下拉 + 移动菜单）
5. `apps/tanstack-app/src/components/site-footer.tsx` → QIF 列
6. `apps/tanstack-app/src/routes/sitemap[.]xml.ts` → 路径 + `lastmod: 2026-09-29`
7. `apps/tanstack-app/src/routes/llms[.]txt.ts` → 一行页面说明
8. `docs/内容建设/关键词家族.md` → 登记一行（站主授权代录）
9. **引擎零改动**：`parseQif` / `qifHeaders` / `toCsv` 均已存在，本页不碰 `qif.ts`、`converter.ts`

---

## 12. 开放问题（需要你决定）

1. ✅ **已决定（站主 2026-09-29）：加。** `/qif-to-excel` 正文与 `/csv-to-qif` 正文各加一条内文链接（自然位置：前者讲"输出格式"处，后者讲"反向"处）。锚文本由我拟、随文案一起过目；这两页的改动同样要按 §10 的"重渲基线逐字节比对"验证。
2. ✅ **已决定（站主 2026-09-29）：首页不加。** 首页正文维持 3 条不变（首页讲 QBO→Excel，与本页关系不够强）。
3. ⚠️ **重复字段码：已查证，结论与初稿相反（2026-09-29 修订）**
   - **查证来源**：`en.wikipedia.org/wiki/Quicken_Interchange_Format`，本次逐句读取原文。① *"If a single transaction block contains several detail items with same code, **the last row is used for import**."* ② 同一页另一处更直接：*"if the same field is included twice in the detail item, **the second one will just overwrite the first one**."* ③ *"If the line immediately following an **XS** record does not begin with ^ or X, that is considered a continuation of the XS record."* —— 续行只属于 `XS`（发票行项目）。④ *"**A** Address of Payee. Up to 5 address lines are allowed."* —— 多行字段是 `A`，不是 `M`。
   - **结论**：`M` 不存在"长备注拆多行"这回事，初稿"可能静默丢备注"的担心**不成立**；**选项 (c)（拼接多行 `M`）作废**，那等于发明格式里没有的行为。
   - **真正存在的分歧**：`qif.ts:207` 取**第一条**（`if (fields[code] === undefined)`），导入约定取**最后一条**。代码注释只论证了"不拼接"，对"第一条还是最后一条"没有论证 —— 更像未被审视的默认值，而非决定。
   - **本页的处理**：**不在本页改解析器，也不在页面文案里写这条**。把与约定不一致的行为当"特性"写出来是错的，而且改完解析器那句话立刻过期。§4 第 4 区块只写格式本身装不下的字段。
   - **修复**：**另立一轮**，一行改动 + 一条测试（`tests/unit/qbo/qif.test.ts` 现有 26 条可扩）。影响面已核实：只影响"重复字段码"的文件，合法 QIF 输出**逐字节不变**，各页预渲染 HTML 也不变 —— 但它确实是已上线 `/qif-to-excel` **工具行为**的改变，按站点规则必须刻意、单独地做，不搭内容轮的车。做不做、何时做，站主定。
   - **✅ 已执行（2026-09-29，站主批准，单独立一轮）**：`qif.ts` 改为**最后一条生效**（`fields[code] = line.slice(1)`），注释同步改写（保留"重复码不是续行"的论证，补上"按导入方的方式读"的理由）。`qif.test.ts` 新增 `describe('QIF repeated field codes')`（该文件 26 → **27** 条，定向套件 106 → **107**）。
     **实测影响面**：全部 **14 个渲染产物（12 页 + `sitemap.xml` + `llms.txt`）与上一个提交 `34e3946` 的产物逐字节一致** ✓ —— 预渲染页面零变化，变的只是"带重复字段码的文件"转换出来长什么样；对不带重复码的文件，新旧代码路径结果完全相同。

---

## 13. 与相邻页的边界（写进正文，避免同类相食）

| 页面 | 它拥有什么 | 本页拥有什么 | 各自的锚文本 |
|---|---|---|---|
| `/qif-to-excel` | QIF → **带格式的 XLSX 工作簿**（列宽、数字格式、筛选） | QIF → **纯 CSV 文本表**（逗号分隔、任何表格软件都能开） | 走"Excel 工作簿"这一侧的说法 |
| `/csv-to-qif` | **表格 → QIF**（反向：把数据送回 Quicken） | **QIF → 表格**（本页） | 走"导回 Quicken"这一侧的说法 |
| `/qbo-to-csv` | **QBO → CSV**（输入是 QuickBooks 文件） | **QIF → CSV**（输入是 Quicken 文件） | 输入格式不同，互不重叠 |

三者共享"表格"与"Quicken 文件"这两个词，但输入/输出/产物各不相同；上一轮已确认全站无页面认领 `qif to csv`。

---

## 14. 修订记录

| 日期 | 改动 | 原因 |
|---|---|---|
| 2026-09-29 | 初稿 | KP 实测 100–1000，SERP 细查后成稿 |
| 2026-09-29 | §12.3 重写；§4 第 3、4 区块订正；§7 内链状态更新；§12.1 / §12.2 落定 | 交叉审查（OpenCode）指出初稿把"重复 `M` 行"当成潜在的静默丢数据。我逐句核对来源原文后确认审查成立，并补上同页更直接的那句（*the second one will just overwrite the first one*）。初稿的担心源于把臆测当事实 |

### 14.1 附带发现（不属于本页，留待日后）

同一份 QIF 参考写明 `N` 字段的含义是：**"Number of the check. Can also be 'Deposit', 'Transfer', 'Print', 'ATM', 'EFT'."**
而本站的 QIF **写出器**（`toQif`）把 `transactionId`（来自 OFX 的 `<FITID>` 或 `<CHECKNUM>`）写进 `N`。
对用户自己映射的列没问题（`/csv-to-qif` 的 `N` 列由用户决定），但**若日后做 OFX/QFX → QIF 这类页面**，"把 FITID 写进 `N`"与这条约定不一致，届时需先想清楚再写文案。

### 14.2 成稿阶段对大纲的修正（2026-09-29）

| 项 | 大纲原计划 | 成稿实际 | 原因 |
|---|---|---|---|
| howTo 第 2 步 | “在预览里核对行与列” | “按下 Convert 后核对它报出的行数” | **共享转换器没有预览表格**（`qbo-converter.tsx` 只渲染成功行 + 下载按钮）。原计划站在不存在的能力上，写文案时才发现 |
| 列对应表措辞 | 日期为“原样文本” | 日期“可读时写成 `YYYY-MM-DD`，读不出才保留原文” | `qifDateToIso` 会把可识别日期**规范化**，原计划把两种处理混为一谈 |
| excelWorkflow 四步 | 引号 / 日期类型 / 货币格式 / 多工作表 | 引号 / BOM / 日期重解析 / 金额是数字 | 按“读者打开后真正会遇到的四件事”重排 |
| 正文长度 | 1,750 词 | **1,284 词** | 预算按每段上限估；成稿按每段实际需要写。六项空白全覆盖，不补凑数字句 |
| 关键词次数 | 9 次 | **10 次**（1.95%） | 成文后自然落点比计划多一处；在带内（1–3%），分散于 8 个不同区块，无单区块超过 2 次 |
| 链接 `tail` 写法 | — | 三条 tail 全部改为以**单词**开头 | `Prose` 在链接与 tail 之间插一个 JSX 空格，tail 若以逗号开头会渲染成 `mapping , because`。站内既有链接一律如此写 |
| 内链落点 | 拟在 useCases 处 | 落在 `troubleshooting.intro`（新页 → `/csv-to-qif`）与 `excelWorkflow.intro`（新页 → `/qif-to-excel`）；`fieldGuide.intro`（`/qif-to-excel` → 新页）与 `howTo.intro`（`/csv-to-qif` → 新页） | 按“读者读到哪一句会产生下一个问题”决定，四句彼此不重复 |

**刻意不写的**：PAA 里的 *"Is QIF still used today?"* 未作答 —— 回答它要断言 **Quicken 厂商的行为**（还导出、还支持），本站自身事实无法自证，按“不得声明无法核实的事实”留白。

### 14.3 交叉审查后的补齐（2026-09-29，站主指出“漏了权威外链”）

初稿 **0 条外链**，而站内其余 7 个工具页各带 1–2 条（RFC 4180 / ECMA-376 / OFX 标准 / Quicken 帮助）。补齐：

| 所在区块 | 引用 | 支撑的声明 | 核实方式 |
|---|---|---|---|
| `format`（新增区块） | **RFC 4180** 第 2 节 | “字段含逗号/引号/换行时加双引号，引号翻倍” | 逐条读过原文（第 1、6、7 条）✓ |
| `troubleshooting` | **QIF 格式参考** | 对账标记、分录拆分、账户类型、投资段都是格式自身的属性 | 逐句读过原文 ✓ |

同时：新增「Two formats, one flat table」一节（补上初稿缺的“两种格式是什么”解释），并加实了 `fieldGuide` 的 Name/Memo 行、`useCases` 三条、`troubleshooting` 四条。正文 **1,284 → 1,587 词**。

**附带发现（未处理）**：`/qif-to-excel` 的 about 引用了 `info.quicken.com/win/export-data-from-quicken`，句子为“Quicken's own help still documents exporting data to a QIF file”。该站是**客户端渲染**（Scroll Sites），`curl` 抓不到正文，**本次无法证实**；该站导航里 QIF 只出现在**导入**侧，导出侧条目是 **QXF**。需一次真浏览器核实后再定。

---

### 14.4 成稿验证（2026-09-29）

- 定向测试 **106 条通过**（新增 2 条：CSV 引号规则、BOM 与 CRLF 字节级断言）
- `pnpm build` ✓ · `tsc --noEmit` **0 错误**
- 其余 **12 个页面 `<main>` 逐字节一致**；仅 `/qif-to-excel`（1.11%→**1.10%**）与 `/csv-to-qif`（1.28%→**1.27%**）按授权变化，差异正是追加的那句话
- 新页外链 **2 条**（均已逐句核实原文）、内链 2 条（`/qif-to-excel`、`/csv-to-qif`）
- 每页均有 **2 条**可爬入站链接（移动菜单 + 页脚）；两个被改页各多出 1 条正文内链
- JSON-LD：`Organization / WebSite / WebPage / SoftwareApplication / FAQPage / BreadcrumbList`，FAQ **6 条**与页面可见数量一致，无 `HowTo`、无评分
- 正文 em dash **0** · 反引号 **0**

---

### 14.5 全站外链审计（2026-09-29，站主授权）

**方法**：ego-browser 有头模式（真实用户 profile），逐条打开站内 8 条外链，取**渲染后正文**并按所引声明做探针。
⚠️ **方法教训**：`info.quicken.com` 是客户端渲染（Scroll Sites），`curl` 只能拿到导航壳、拿不到正文 —— 本次因这一点误判过一次（见下）。纯静态页（RFC 4180、Wikipedia、Microsoft、ECMA）用 `curl` 即可。

| 页面 | 来源 | 核实结果 |
|---|---|---|
| `/qbo-to-xlsx` | ECMA-376 | ✅ "ECMA-376 Office Open XML file formats" |
| `/ofx-to-xlsx` | Microsoft 文件格式支持页 | ✅ 逐字命中 ".xlsx — The default XML-based file format for Excel 2010 and Excel 2007" |
| `/ofx-to-excel`、`/qfx-to-excel` | FDX OFX Work Group | ✅ "OFX Work Group" + "Open Financial Exchange is an open standard"（注："QFX 是 Quicken 对 OFX 的方言"一句该页并未写，属毗邻陈述，链接挂在其后一句来源上） |
| `/qbo-to-csv` | RFC 4180 | ✅ 第 1、6、7 条逐字命中 |
| `/qif-to-excel` | Quicken 帮助 · 导出数据 | ✅ **正文原文："Export financial data to a QIF file — QIF (Quicken Interchange Format) is a legacy file format…"** |
| `/csv-to-qif`（about） | Quicken 帮助 · CSV 导入 | ✅ 两句警告逐字命中（重复检测与转账识别） |
| `/csv-to-qif`（format） | Quicken 帮助 · QIF 导入对话框 | ✅ 页面标题即所引之问题 |
| `/qif-to-excel`、`/qif-to-csv` | Wikipedia QIF | ✅ 英文版含 "last row is used for import"（注：浏览器 profile 会把 en 链接重定向到中文版，正文同源） |

**审计中推翻的一个判断**：此前据该站导航（QIF 只出现在"导入"侧、导出侧条目是 QXF）推断 `/qif-to-excel` 的引用可能不实。取得正文后确认**引用成立**，推断作废 —— 与 §12.3 同源的一条教训：**侧边导航不是正文，不能据它下结论**。

**顺带获得的权威表述**（同一页）：*"QIF is being replaced over time by new QXF (Quicken Transfer Format) file format."* —— 厂商自己说明该格式正在被取代，可用于回答 PAA "Is QIF still used today?"。

**三项待办处理结果（2026-09-29 完成）**：

| 项 | 结果 |
|---|---|
| 新页第三条引用 + PAA 答案 | ✅ `about` 区块重命名为 **"About QIF, and where the conversion runs"**，写入 Quicken 原话并挂上 `info.quicken.com/win/export-data-from-quicken`（第 3 条外链）；FAQ 新增第 3 条 **"Is QIF still used today?"**（6 → 7 条，JSON-LD 同步为 7）。新页 1,583 → **1,683 词 / 10 次 / 1.49%** |
| `/qif-to-excel` 的 "not abandoned" | ✅ citation 的 `tail` 补为 ", while noting that QIF is a legacy format being replaced over time by QXF."（仅此一处，+14 词）。该页 2,054 → **2,068 词 / 9 次 / 1.09%** ⚠️ 离 1% 下限只剩 0.09，**此后动这页前必须先量** |
| `/csv-to-qif` 的 "ten columns" | ✅ **证实为真，未改**。Quicken 原文：*"The file must contain the first seven comma separated columns in exactly this order to be processed. The last three comma-separated columns are optional…"* → 7 + 3 = 十列。该页所以 1,777 词 / 9 次 / 1.27% 不变 |

验证：与上一版比对，**仅** `qif-to-csv.html` 与 `qif-to-excel.html` 变化；`tsc` 0 错误；定向测试 106/106。
