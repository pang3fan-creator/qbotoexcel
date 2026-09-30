# `/csv-to-qif` 内容大纲（Gate 2 待批）

> 本文是 Phase 2 交付物。SERP 证据与计划在同一个文件里，便于逐条核对。
> **正文一个字都还没写。** 批准后进 Phase 3。

---

## 1. 关键词与定位

| 项 | 值 |
|---|---|
| 目标关键词 | `csv to qif`（长度 **2.5**：`csv` 1 + `to` 0.5 + `qif` 1） |
| 页面类型 | **工具页**（转换器在页面顶部；文案解释工具替用户做的那一个决定） |
| URL | `/csv-to-qif`（已建、已接线，本轮只写文案） |
| 语言 | 英文（站内唯一语言） |
| 读者 | 手里有一个 **银行导出的 CSV**，要把它导进 Quicken / GnuCash / MoneyDance / YNAB / Banktivity 的人 |
| 注册表状态 | registry：站主 KP 实测 **100–1000/月**、竞争低；同簇 11 个长尾词 |
| 冲突检查 | ✅ 无。全站只有本页认领 `csv to qif`。`/qbo-to-csv` 是**反向**（QBO→表格），`/qif-to-excel` 是**反格式**（QIF→表格），三者互不重叠（边界见 §12） |
| 完成的样子 | 上传 → 映射被猜中 → 预览 → 下载 `.qif`；文案逐条与代码对得上，且**说得清为什么不能直接导 CSV** |

---

## 2. SERP 证据

**抓取方式**：Google `?q=csv+to+qif&hl=en&gl=us&num=20`，**2026-09-28**，ego-browser 有头模式（真实用户 profile，非 headless）。AITDK 流量数据来自抓取时页面上的扩展。

### 2.1 自然结果

| # | 站点 | 类型 | 页面承诺 | 月访问 / 停留 | 建站 |
|---|---|---|---|---|---|
| 1 | community.quicken.com（论坛帖，2023-09） | **论坛** | "我用 ImportQIF / QuicknPerlWiz 转" | 137.46K / 2:15 | 1995 |
| 2 | financefileconverter.com/csv-to-qif-converter | 工具（**服务端上传**） | "Convert CSV files to QIF in seconds" | 56.71K / **0:53** | 2025-10 |
| 3 | accountingconverter.com/tools/csv-to-qif | 工具（服务端） | "Convert CSV to QIF for Quicken … **no column mapping to fill in**" | 9.72K / 0:36 | 2026-02 |
| 4 | filetailored.com（`CSV to Financial`） | 工具（**浏览器内**） | "generates … directly in your browser **without uploading**" | 132.97K / 0:28 | 2025-05 |
| 5 | github.com/fabrizionastri/csv2qif-py | 脚本仓库 | Python 脚本 | — | — |
| 6 | propersoft.net/howto/convert-excel-csv-to-qif | **教程 + 付费桌面软件** | "Convert CSV/Excel to QIF and import into Quicken, Banktivity, MYOB" | 21K / 0:43 | 2008 |
| 7 | tszbookkeeping.com（Conversion Tools） | 工具 | "free CSV to QIF converter tool, no software needed" | 3.75K / **2:30** | 2025-07 |

竞品结构/字数（实测）：financefileconverter **676 词**（H2：How to convert / Why Choose / Who is it For / FAQ）；propersoft **579 词**（H2：Convert transaction CSV files / How To …）；accountingconverter **1440 词**（H2：How It Works / QIF vs QFX vs OFX — What Quicken Actually Imports / What is CSV? / What is QIF? / Why This Tool / When to Use This / How to Import QIF Into Quicken / Common QIF Import Issues / FAQ / Related Tools）。filetailored 的 SERP 链接 404（真实 URL 不同），未能读到正文。

### 2.2 SERP 特征

- **AI Overview 存在**，且**已经把答案讲完了**：它给出四步——准备 CSV（date / amount / payee 表头）→ 上传 → **映射列** → 下载。引用的站点正是上面的 financefileconverter、propersoft、accountingconverter、csvconverter.biz。
- **People also ask（4）**：`Is QIF still used today?` · `What is the difference between CSV and QIF?` · `Can I import contacts from a CSV file?` · `How can I convert a CSV file to an OFX file for free?`
- **论坛块**（r/quicken 三帖，2014–2022）· **视频块**（3 条 YouTube）· 分页 6 页。
- **People also search for**：`Csv to qif python` · `Csv to qif converter free` · `Csv to qif online` · **`Convert CSV to QIF in Excel`** · `ImportQIF` · `CSV to OFX` · `Csv to qif converter open source` · `Convert CSV to OFX Online free`

### 2.3 意图结论

搜的人**手上已经有一个 CSV**（多半是银行导出），要的是一个**能被 Quicken / GnuCash 这类程序读进去的 `.qif`**。最近的路径就是：丢文件 → 确认列映射 → 下载。所以这是**工具页，不是文章**：页面上面就得能干活，文案的职责是解释工具替用户做的那**一个决定**（哪列是哪列）。

注意 AI Overview 里那句 "Map columns" —— **搜索引擎自己都承认这一步是核心**。这正是我们的位置。

---

## 3. 差异化：我们有什么，他们没有

| # | 缺口 | 证据 | 我们的做法 |
|---|---|---|---|
| 1 | **列顺序随便** | Quicken 官方帮助**逐字**：“The file must contain the first seven comma separated columns in **exactly this order** to be processed.”（共十列；表头可选，若用则必须匹配预期列结构） | 我们的映射把任意列序都接受。这是**官方文档级**的论据，盘面上无人引 |
| 2 | **映射是可见、可改的** | accountingconverter 把 "**no column mapping to fill in**" 当卖点（黑箱） | 我们把 8 个映射摆出来、猜好了让你改、旁边就是预览 |
| 3 | **两列式金额**（money out / money in 各一列） | 银行导出最常见的形状之一；竞品与 AI Overview 都只讲"一列金额" | 工具里有独立的 **Money in** 选择项（`amountFor`，见 §5） |
| 4 | **不猜** | — | 读不出日期或金额的行**丢掉并计数**，不写成 Quicken 读不了的 `T$1,234.56` |
| 5 | **不传文件** | financefileconverter / accountingconverter 是服务端上传（前者还用"端到端加密、自动删除"来补偿） | 全程在浏览器里，站内其它页同理 |
| 6 | **诚实讲“直接导 CSV”什么时候不行** | 无人讲 | §4 的 `about` 段，**逐字引** Quicken 官方三条：前七列的固定顺序、**不做重复比对**、**不从 Category 里的 `[Checking]` 建转账** |

审过的判据：**如果只有 1 和 4 成立，这页仍值得存在**（1 是官方文档级缺口，4 是对手普遍在骗的地方）；2、3、5、6 是加分项。

---

## 4. 页面结构

**骨架是按本页的阅读顺序排的，不是照抄 `/qif-to-excel`。** 见 §12 的边界说明与 §13 的差异清单。

| # | 区块 | 标题（英文，直接上页） | 内容 | 估算词数 | 关键词落点 |
|---|---|---|---|---|---|
| 1 | `howTo` | **How to Convert CSV to QIF** | `intro` 一句 + 3 步（选文件 → 核对列映射 → 转换并下载）+ `closing`：诚实契约（能读的行全写，读不出的丢掉并报数）。**不放链接** | ~240 | **1**（H2） |
| 2 | `fieldGuide` | **What Each Column You Match Becomes in the File** | `intro`：**本页的题眼** —— CSV 有表头行，QIF **没有地方保存列名**，所以"哪列是哪列"只能由你来说一次（这就是为什么工具要问）。**8 行映射表**：`columnLabel: "You match"` / `valueLabel: "The record line it becomes"` | ~300 | **1**（intro） |
| 3 | `about` | **Why Not Let Quicken Read the CSV Directly?** | 这是本页的**概念核心**，回答搜的人迟早会问的那句。Quicken 官方帮助说得很具体：CSV 必须凑齐**十列**、其中**前七列按固定顺序**（Date · Payee · FI Payee · Amount · Debit/Credit · Category · Account，后三列 Tag · Memo · Chknum 可选但顺序也算）；导入**不做重复比对**（每条都进账簿，哪怕已有相同的）；**也不会**从 Category 里的 `[Checking]` 建转账。再补一句：GnuCash 手册有独立的 QIF 导入章节（**不能说它只认 QIF**）。落到“所以转换这一步不是多余的，它是把‘哪列是哪列’从猜测变成明说” | ~330 | **1**（正文） |
| 4 | `format` | **What the .qif Looks Like Inside** | 映射**管不到**的那些部分（与兄弟页的字段码表**不重复**：那里讲的是"读进来时的字母"，这里讲的是"我们写出去的固定选择"）：`!Type:Bank`、有账户名时写 `!Account`/`N`/`TBank`/`^`、每条记录的 `D`/`T`/`P`/`M`/`L`/`N`/`^`、日期写成 `M/D/YYYY`、金额两位小数、CRLF 换行、无 BOM。4 个 point。`bodyLink` → `/qif-to-excel`（反向）；`citation` → Quicken 官方 QIF 导入帮助（**导入目标账户必须已存在**） | ~300 | **1**（正文） |
| 5 | `troubleshooting` | **When the Import Does Not Go Right** | 5 条：①导入对话框里找不到目标账户（**QIF 导入的规矩**：账户得先在 Quicken 里存在）；②**少了一行**（读不出日期/金额 → 已在结果里报数，不是丢了）；③**金额正负颠倒**（Money in 选错/没选）；④日期没读出来（斜杠按美式读；点分号只在无歧义时才读）；⑤**投资交易**（我们写出的是一律银行型记录，投资里的证券与动作根本写不出来）。**不把信用卡当故障** —— QIF 导入本就支持任意账户类型，银行型只作描述 | ~360 | **1**（intro 或其中一条） |
| 6 | `faq` | **Questions About CSV to QIF Conversion** | **5 条**（问题原文见 §8） | ~380 | **1–2** |
| — | hero + cta | — | H1 + 副标题 + 底部 CTA | ~60 | **1**（H1）+ **1**（副标题） |

**估算合计 ≈ 1970 词。**

> **长度不是目标。** 这个估算是按 §4 每段"必须说清的事"加出来的，写的时候是多少就是多少，不回头对齐这个数，也不对齐 `/qif-to-excel` 的 1961。
> **不做 `useCases` 段**：本页的"谁用得上"已经落在 `about`（别的程序要 QIF）与 `troubleshooting`（信用卡/投资）里，单开一段就是填充。**这是与 `/qif-to-excel` 故意的结构差异。**

---

## 5. 事实清单（每条都对得上代码或官方文档）

写文案时**只准用这一列**。任何一条对不上，就是缺陷。

| # | 要写进文案的声明 | 来源 |
|---|---|---|
| 1 | 只收 `.csv` | `CSV_EXTENSIONS = ['.csv']`（`lib/qbo/extensions.ts:16`） |
| 2 | 逗号/分号/Tab/竖线**自动判断**；引号内的分隔符不算数 | `detectDelimiter`（`lib/qbo/csv.ts`） |
| 3 | 带 BOM、UTF-16、windows-1252 的文件都能读 | `decodeStatementBuffer`（`lib/qbo/converter.ts`） |
| 4 | 表头行从**前 5 行**里找，且只有当某行能认出的字段 **≥3 个**才离开第一行（所以银行导出前面那几行说明文字不会坏事） | `findHeaderRow`（`lib/qbo/csv.ts`） |
| 5 | 没有表头行的文件，用勾选框告诉工具 | `headerless`（`csv-to-qif-tool.tsx`） |
| 6 | **8 个映射位**：Date / Amount / **Money in** / Payee / Memo / Category / Number / Account，每个都能选"Don't use" | `QIF_COLUMNS`（`lib/qbo/qif.ts:34`）+ 工具里的 `moneyIn` |
| 7 | 映射**先按表头名猜**，再让你改 | `guessMapping` + `HEADER_HINTS` / `MONEY_IN_HEADER`（`lib/qbo/csv.ts`） |
| 8 | 单列金额：**原样使用**，符号照抄 | `amountFor`（`lib/qbo/csv.ts`） |
| 9 | 两列金额：`|money in| − |money out|`；某一侧为空算 0；**两处指到同一列时按单列读**（否则每行都会被抵消成 0） | `amountFor` |
| 10 | 金额里的 `$`、千位逗号、括号负数、`DR`/`CR` 后缀都能读 | `parseAmount`（`lib/qbo/converter.ts`） |
| 11 | 日期用"斜杠＝美式月/日/年；点分号只在其中一个数字 > 12 时按美式读，否则**丢掉而不是猜**" | `qifDateToIso`（`lib/qbo/qif.ts`） |
| 12 | 日期或金额读不出的行**不写进文件**，并在结果里报出条数 | `rowSkipped` / `countSkippedRows`；`toQif` 里的 `continue` |
| 13 | 输出：先 `!Type:Bank`；有账户名时每组前写 `!Account` / `N<名>` / `TBank` / `^` | `toQif` |
| 14 | 每条记录的字段码：`D` 日期、`T` 金额、`P` 收款人、`M` 备注、`L` 分类、`N` 编号、`^` 结束 | `toQif` |
| 15 | 日期写成 `M/D/YYYY`（**不补前导零**）；金额固定两位小数 | `isoToQifDate`、`amount.toFixed(2)` |
| 16 | 产物**开头没有 BOM**（所以第一个字符就是第一行的 `!`）；换行 CRLF。**首行是 `!Type:Bank`；行带账户名时，先以 `!Account` / `N<名>` / `TBank` / `^` 块开头**（只讲我们写出什么，不断言 Quicken 的要求） | `toQif` 里的 `join('\r\n')`；`!Account` 块在 `qif.ts:244-246` |
| 17 | 预览只显示**前 3 行**，并标出会被丢弃的行 | `csv-to-qif-tool.tsx`（`.slice(0, 3)`、`rowSkipped`） |
| 17b | ⚠️ **预览目前不是“写进文件的值”**：日期显示原始文本（不转 `M/D/YYYY`）、单列金额不补两位小数（`$1,234.5` 原样显示，文件里是 `1234.50`）。工具顶部注释也这么声称，**与实现不符** → 见 §13 待决 ② | 单元格直接渲染 `transaction[column]` |
| 18 | 文件不出浏览器 | 全程 `Blob` + `downloadBlob` |
| 19 | **限制**：记录一律是**银行型**（`!Type:Bank`）；**不支持拆分**；投资里的证券与动作**写不出来**。这是**描述**，故障表述见 §4 ⑤ | `toQif` 写死 `TBank` / `!Type:Bank` |
| 20 | Quicken 的 CSV 导入：**共十列，前七列必须按固定顺序**（Date · Payee · FI Payee · Amount · Debit/Credit · Category · Account），后三列可选；表头可选但若用必须匹配预期列结构 | Quicken 官方帮助 `info.quicken.com/win/import-transactions-from-csv-file`（实测 200，**逐字**） |
| 21 | Quicken 的 CSV 导入**不做重复比对**；**不会**从 Category 里的 `[Checking]` 建转账；日期要 `mm/dd/yyyy`（前导零可省） | 同上（逐字） |
| 22 | **QIF** 导入的**目标账户必须已在 Quicken 文件里存在** —— 这是 **QIF 导入**的规矩，**不要和 CSV 导入混** | Quicken 官方帮助 `info.quicken.com/win/what-if-all-my-accounts-aren-t-listed-in-the-qif-i`（实测 200） |
| 23 | QIF 导入支持**任意账户类型**（含信用卡、投资、资产、负债、现金） | 同上（逐字：“You can use QIF files to import data into any account type”） |
| 24 | GnuCash 手册有独立的 QIF 导入章节（“Import QIF Files”）；**该导入会自建账户**（手册：“The New? column indicates if the GnuCash account name will be created by the QIF Import”） | `https://www.gnucash.org/docs/v5/C/gnucash-manual/import-qif.html`（实测 200）。**只说明它有这个功能，不说它只认 QIF**（GnuCash 同样能导 CSV）。**也不要把“账户必须已存在”说成 QIF 的普遍规则**：那是 Quicken 的规则，文案已收窄为 “Quicken's QIF import” |
| 25 | Quicken 官方帮助有**导出** QIF 的页面（支撑 FAQ #2 的“导出和导入”半句） | `info.quicken.com/win/export-data-from-quicken`（实测 200；`/qif-to-excel` 已引同一页）。**本页不挂这个链接**，只在事实表留档 |

**原待补项已解决**：GnuCash 的 QIF 章节地址找到了（§5 第 24 行，实测 200）。但随之要**软化一句**：GnuCash 也支持 CSV 导入，所以只能说“它有 QIF 导入章节”，**不能说“别的程序要的就是 QIF”**。

---

## 6. 关键词分布计划

按公式 `14.8 ≈ 1970 × 2% ÷ 2.5` → **目标 15 次**，1%–3% 带宽 **8–24**。

**计划落点（写作时以自然句为准，实测后如实上报）**：
H1 ×1 · hero 副标题 ×1 · `howTo` H2 ×1 · `fieldGuide` intro ×1 · `about` 正文 ×2 · `format` 正文 ×1 · `troubleshooting` 正文 ×1 · FAQ 问题 ×1 与答案 ×2 → **约 11–15**。

**不做**：不为了凑到 15 往每个 H2 里塞（`fieldGuide`、`about`、`format`、`troubleshooting` 的四个 H2 **故意都不含关键词** —— 这本身就是反堆砌）。

**测量切片**：整页 · FAQ。FAQ 若 <300 词只报命中数，不报密度。

---

## 7. 链接计划

**内链：正文只放 1 条。**

| 目标 | 锚文本 | 位置 | 理由 |
|---|---|---|---|
| `/qif-to-excel` | `QIF to Excel` | `format` 段尾（`bodyLink`） | 刚讲完"你手里这张 .qif 长什么样"，紧接着就是**反方向**的需求（已经有 QIF、想回表格里看）。**刻意只放这一条** —— `/qif-to-excel` 放了 2 条，本页不为了对称补第二条 |

**外链：2 条**（都为支撑**紧邻的那句声明**，不是凑数）：

| 目标 | 在哪 | 支撑哪句 |
|---|---|---|
| Quicken 官方：`import-transactions-from-csv-file` | `about`（`citation`） | **逐字**支撑“十列 / 前七列固定顺序 / 不做重复比对 / 不建转账” |
| Quicken 官方：`what-if-all-my-accounts-aren-t-listed-in-the-qif-i` | `format`（`citation`） | **逐字**支撑“导入的目标账户必须先在 Quicken 里存在”（QIF 导入的规矩） |

两条均为实测 **200**（2026-09-28）。GnuCash 那条例证写在 FAQ #2 的答案里，**不挂链接**（地址与实测状态记在 §5 第 24 行，便于复核）。

**入链**：header 导航（CSV 组）、footer（CSV 列）、sitemap、`llms.txt`（已复核，首段已覆盖 ✅）、以及 `/qif-to-excel` 的 `troubleshooting.intro`（**已上线**，锚文本 `CSV to QIF`）。本页不是孤儿页。

---

## 8. FAQ 问题（写出来，5 条）

1. **What is the difference between CSV and QIF?**（PAA 原问）
   —— 答：CSV 是表格，第一行是列名；QIF 是一串带字母的文本记录，**没有地方存列名**。这正是上面要你选映射的原因。
2. **Is QIF still used today?**（PAA 原问）
   —— 答：是。Quicken 自己至今仍在**导出和导入**它（官方帮助有对应页面），GnuCash 手册也有独立的 QIF 导入章节。**不写“能跨程序搬账的少数格式”这种无出处的话。**
3. **Can I build the .qif in Excel by hand?**（来自 "People also search for: Convert CSV to QIF in Excel"）
   —— 答：能，一条记录是 3–7 行文本（只有 `D`、`T`、`^` 是每行都有）。难的是日期要写成 `M/D/YYYY`、金额要带对符号，而这个工具**只会告诉你哪些行被丢掉了，不会替你判断符号对不对** —— 所以下载前先看预览里的 Amount 列。**（此答要求 §13 ② 选 (a)，预览才真的是写进文件的值）**
4. **Can I script this instead?**（来自 `csv to qif python` / `open source`）
   —— 答：可以，格式是纯文本；**但只有一份文件时，映射与试错的时间比写脚本短**。（不提具体第三方工具名，外链只给官方文档）
5. **My bank's columns are in a strange order — will it still work?**
   —— 答：会。顺序由映射决定，不由文件决定。

**不写的 PAA**：`Can I import contacts from a CSV file?`（与交易无关）· `How can I convert a CSV file to an OFX file for free?`（**我们没有 CSV→OFX 工具**，不编造能力）。

---

## 9. 结构化数据

| 节点 | 说明 |
|---|---|
| Organization · WebSite · WebPage · BreadcrumbList | 与其他格式页一致（走 `lib/json-ld.ts`） |
| SoftwareApplication | 工具页标准节点 |
| FAQPage | **5 条 = 页面 FAQ 实际 5 条**（必须相等） |
| HowTo | ⛔ 不输出（站内其它页也没有） |
| `OutputSpecs` 区块 | ⛔ **不渲染**：那个块描述的是 CSV/XLSX 的九列，而本页的产物是 `.qif`，挂上去就是错的 |

---

## 10. 验收标准

### 机器可查

- [ ] `pnpm typecheck` 0 错误；`pnpm build` 通过；**定向**测试（`tests/unit/qbo/`，99）全绿 —— 站主规矩：**不跑全量**
- [ ] 密度：整页落在 **1%–3% 带内**，脚本 verdict `ok`；FAQ 切片单报
- [ ] 实测词数/命中数/密度**如实上报**（不与 §4 估算或兄弟页比较）
- [ ] H1 = `CSV to QIF Converter`；meta title **50–55**（含品牌后缀）；meta description **148–157**（契约区间，不是 ≤60/≤160）
- [ ] FAQ 渲染条数 == JSON-LD `FAQPage` 条数（5）
- [ ] `OutputSpecs` 区块**不存在**于渲染结果
- [ ] em dash 计数 = 0。**实际有 3 处**：`en.ts` 的 `mapDescription`、`skipped`，以及预览空单元格的 `—` 占位符（`csv-to-qif-tool.tsx`）
- [ ] 两条外链实测 200，且引文**逐字**支撑的那句话就在同一段
- [ ] 内链 `/qif-to-excel` 在渲染结果里指向正确的同语言 URL
- [ ] **端到端实测，三个 fixture**：单列金额、两列金额、**带 Account 列**（验 `!Account`/`N`/`TBank`/`^` 分组输出 —— 本页独有功能，§5 #13 有声明）；下载的 `.qif` 打开后字段与 §5 表格逐条吻合
- [ ] `hero.subtitle` 不再是 `xxxxxxxxxxxxx`；`metadata` 有 description
- [ ] 既有 8 个已收录页面 **逐字节一致**（基线 = 回退 HEAD 重渲染）—— **本轮动了 `format-page.tsx`，此项必做**
- [ ] 无硬编码字符串：所有文案出自 `libs/i18n/locales/en.ts`

### 人判断

- [ ] 读起来像人写的：无"首先/其次/总之"式连接词堆砌，无每段等长的节奏
- [ ] 每一条声明都能在 §5 表里找到出处（尤其 §5 第 19 条的限制，必须说，不能藏）
- [ ] 没有任何段落是为了承载关键词而存在的
- [ ] 骨架确实与 `/qif-to-excel` 不同（不是换了词的同一篇）

---

## 11. 实施清单

| 文件 | 动作 |
|---|---|
| `libs/i18n/locales/en.ts` | **归属写死**：`formatPages.csvToQif` = `metadata` + `hero` + `cta` + 六个内容段落（`format-page.tsx:201/214` 从 `t.formatPages[format]` 读 `page.hero` 与 `page.cta`，放错位置会直接崩）。`t.csvToQif` **只留 `tool`**（工具专属文案，形状是 `CsvToQifCopy`，与共享的 `ConverterCopy` 不同，所以走插槽传）。另有 3 处 em dash 要清 |
| `apps/tanstack-app/src/components/qbo/format-page.tsx` | **本页唯一动到的共享组件**：(1) `FormatPageKey` 加 `'csvToQif'`；(2) 新增可选 `converter?: ReactNode` 插槽，给了就用它、不给仍渲染 `<QboConverter/>`；(3) `outputFocus?` 直接透传即可 —— `QboConverter` 自身已可选且默认 `'both'`（`qbo-converter.tsx:47/57`），**不要加“只在存在时渲染”的条件**，那会改行为。既有 6 个路由都传了 `outputFocus`（已核），输出不变 |
| `apps/tanstack-app/src/components/tools/csv-to-qif-tool.tsx` | （若 §13 ② 选 (a)）预览的日期列改为显示 `isoToQifDate` 的值（转不出则显示原文 + `Left out`），金额列改为按 `toFixed(2)` 显示 —— 字符串字段本来就是原样写出，不用动。`isoToQifDate` 已导出 ✓；`toNumericAmount` 目前是 `qif.ts` 私有（`:272`），**需导出**（或加一个 `writtenAmount` helper）供预览复用，保证“预览的判断”与“写出的判断”是同一套 |
| `apps/tanstack-app/src/routes/(root)/csv-to-qif.tsx` | 改走共享 `FormatPage`（同 `/qif-to-excel` 做法）：`sections={['howTo','fieldGuide','about','format','troubleshooting','faq']}`、`converter={<CsvToQifTool copy={t.csvToQif.tool} />}`、`faqItems` |
| `apps/tanstack-app/src/components/tools/csv-to-qif-page.tsx` | **删除**（被孤立的独立页组件，迁完就成孤儿 —— 同 `/qif-to-excel` 上一轮的做法） |
| `docs/内容建设/关键词.md` | 把 `csv to qif` 那行状态改为已写文案；**顺带修 `qif to excel` 那行**（还写着“文案待做”，实际已完成） |
| `docs/内容建设/待办清单.md` | 勾掉本页；记录新发现 |
| `apps/tanstack-app/src/routes/llms[.]txt.ts` | ✅ **已复核，无需改**（首段已覆盖 `.qif`/CSV→QIF） |

---

## 12. 与 `/qif-to-excel` 的边界

| | `/csv-to-qif`（本页） | `/qif-to-excel`（已上线 2026-09-28） |
|---|---|---|
| 拥有 | `csv to qif`；**列映射**；QIF 是怎么被**写出来**的 | `qif to excel`；QIF 字段码是怎么被**读进来**的；三格式对比 |
| 不碰 | 不复述字段码表（在 `fieldGuide` 里以"你选的列 → 写出的记录行"的形式出现一次，角度不同） | 不写列映射 |

互相内链的**锚文本不同**：本页 `QIF to Excel` / 对页 `CSV to QIF`。

---

## 13. Gate 2 待决问题（请逐条拍板）

| # | 问题 | 我的建议 / 状态 |
|---|---|---|
| 1 | **H1 用 `CSV to QIF Converter`？** | 建议是（审查同意；顺便清掉当前 H1 与占位副标题） |
| 2 | **本页不做 `useCases` 段（6 块 vs 对页 7 块）** | 建议是（审查同意） |
| 3 | **可以引 Quicken 官方帮助吗？** | 建议是（审查强烈同意），但**必须逐字引**，不拼接 |
| 4 | ~~GnuCash 无出处~~ | ✅ **前提已过时**：地址找到了（`gnucash-manual/import-qif.html`，实测 200）。**但随之软化**：GnuCash 也支持 CSV 导入，只说“它有 QIF 导入章节”，不说它只认 QIF。已按此改写 §3 / §5 #24 / §8 #2 |
| 5 | **em dash 实为 3 处**（`mapDescription`、`skipped`、预览空单元格 `—`） | 建议 3 处一起清（页面未上线，零风险）。§10 验收口径已同步改 |
| 6 | **内链只放 1 条**（`format` 段尾 → `/qif-to-excel`） | 建议是（审查同意） |
| **7** | **①FormatPage 扩展 + 迁移**：现行 `format-page.tsx:202` 写死 `<QboConverter>`，`CsvToQifTool` 塞不进去 | **建议批准**。方案见 §11（`converter` 插槽 + `outputFocus` 可选 + `FormatPageKey` 加一项）。这是本页**唯一**动到的共享组件，契约要求：改完必须**回退 HEAD 重渲染 8 个既有页面并逐字节对比** |
| **8** | **②预览选 (a) 修实现 还是 (b) 软文案？** | **建议 (a)**。本页的卖点就是“把你要拿到的东西摆出来给你看”，而 `previewTitle`（“as they will be written”）现在名不副实；(a) 只需日期转 `M/D/YYYY`、金额按 `toFixed(2)` 显示，字符串字段本就原样写出。页面未上线，零风险 |
| **9** | **③推送时机** | **建议等 Phase 3 完成再推**。现在推会把 hero 还是 `xxxxxxxxxxxxx`、无 `sections`、无 description 的 `/csv-to-qif` 一起带上线 |

**无其他待决问题。** ① ② ③ 拍板后进 Phase 3。

---

## 14. Phase 3 记录（已写，实测回填 + 偏离）

### 14.1 实测数字（口径：SSR `<main>` 可见文本 − `<script>`/`<style>` − 面包屑）

| 指标 | 结果 |
|---|---|
| 词数 | **1754**（§4 估算 1970；差在文风比估算紧，不为凑数补段） |
| `csv to qif` 命中 | **9**：H1 · hero 副标题 · howTo H2 · howTo intro · fieldGuide intro · about 正文 · FAQ H2 · **FAQ Q1 答** · **FAQ Q5 答**（`troubleshooting` 与 `cta` 均不含短语，已逐字符串核对） |
| 密度 | **1.28%** → `ok` |
| FAQ 切片 | 346 词 / 3 次 / **2.17%** → `ok` |
| 合计 | 2100 词 / 12 次 / **1.43%** → `ok` |
| 单段最大命中 | 按段落 **1**；**按区块**：hero 2 · howTo 2 · fieldGuide 1 · about 1 · format 0 · troubleshooting 0 · FAQ 3（总数 9 不变） |
| meta title / description | **52** / **150**（均在契约区间 50–55 / 148–157；description 已含精确短语） |
| em dash | **0**（含工具微文案与预览占位符，共清 3 处） |
| FAQ | 渲染 **5** = JSON-LD `FAQPage` **5** |
| 内链 | **1**（`format.bodyLink` → `/qif-to-excel`） |
| 外链 | **2**，均实测 200，逐字支撑同段声明 |
| 共享 `OutputSpecs` | **未渲染** |
| 既有 8 个已收录页 | **逐字节一致**（基线 = 回退 HEAD 重渲染，非推测） |
| 定向测试 | `tests/unit/qbo/` **99/99** ✓（`!Account` 分组三种情形均有覆盖） |

### 14.2 端到端实测（预览 = 写出的值）

| fixture | 预览 | 结果 |
|---|---|---|
| 单列金额 | `9/28/2026` / `-12.34` | Wrote 1 |
| **两列 Debit/Credit** | Debit→`-12.34`、**Credit→`99.00`**（符号来自列）、`N/A` 行→`Left out` 且显示原文 | Wrote 2 + 1 left out |
| **带 Account 列（两账户）** | Checking / Savings 分列；`(99.00)`→`-99.00` | Wrote 4 |

### 14.3 与原计划的偏离

| # | 计划 | 实际 | 原因 |
|---|---|---|---|
| 1 | ~1970 词 | **1754** | 内容说完了；**没为对齐估算或兄弟页补任何一段**（定稿前两次小改后由 1737 变为 1754） |
| 2 | 关键词 ~11–15 次 | **9 次** | 四个 H2 故意不含关键词；首测 FAQ 只有 1 次（判 TOO LOW），在 FAQ #1/#5 各补**一处自然落点**后到 3 次 |
| 3 | `format` 段带 1 个落点 | **0 个** | 硬塞不自然；保留空格，密度仍在带内 |
| 4 | 预览选 (a) 修实现 | 已做 | 新增 `writtenValue`，复用 `isoToQifDate` / `toNumericAmount`（已导出），保证“预览的判断”与“写出的判断”同一套；被丢弃的行显示原文 + `Left out` |
| 5 | hero/cta 归属 | 按审查意见写死 | `formatPages.csvToQif` = metadata + hero + cta + 六段；`t.csvToQif` 只留 `tool` |
| 6 | `outputFocus` 改可选 | 直接透传 | `QboConverter` 自身已可选且默认 `'both'`，不需要条件渲染 |
| 7 | — | **审查后修正** | `format` 点 5 与 `troubleshooting` ① 原写成“QIF 不建账户”——**对 GnuCash 是错的**（其手册：“the GnuCash account name will be created by the QIF Import”）→ **收窄为 Quicken**；`format` 点 3 的符号措辞改为 “keeps whatever sign it was given”；`fieldGuide` 标题去掉拗口的 “Column”；description 改为含精确短语 |

### 14.4 流程教训（已犯一次）

量密度前必须**先 grep 一句刚写的新文案出现在渲染里**，否则可能量到陈旧产物——本轮就量到过一次（1711 vs 真实 1737，定稿后为 1754）。

---

## 15. 已知输入边界（文案与答疑的硬约束）

全部从代码核实（`qifDateToIso` / `parseAmount` / `toXlsx` / `rowSkipped`），不是估算。
本页是下表里 **CSV 那一列**；QIF 那一列列在这里是因为两页共用同一个读取器，容易混。

### 15.1 日期（`qifDateToIso`，本页与 `/qif-to-excel` 共用同一个读取器）

**能读：**

- `YYYY-MM-DD` / `YYYY/MM/DD`；后面跟时间戳也照读（`2026-09-28T13:45:00` → 取日期，时间丢弃）
- 英文月份名：`Sep 28, 2026` · `28 Sep 2026` · `Sep. 28th, 2026`（可带时间）
- 数字型，分隔符 `/ - . '` 四选一；两位年份按 Quicken 的切口（`70` 及以上算 1900 年代，以下算 2000 年代，如 `9/28'26`）
- 第一个数字 > 12 时按“日在前”读（`28/09/2026`）

**读不出（预览会标 `Left out`，整行丢弃）：**

- 点分且两个数字都 ≤ 12：`03.04.2026` → **判为读不出**（与横杠**故意不对称**）
- 8 位无分隔：`20260304`
- 其他任何形状
- ⚠️ 横杠或斜杠且两个数字都 ≤ 12：`03-04-2026` / `03/04/2026` → **按美式读**（月在前）

### 15.2 金额（`parseAmount`，同两页共用）

**能读：** `$ € £ ¥ ₹` · 千位逗号 `1,234.56` · **欧式小数逗号** `12,50` / `1.234,56` · 空格千分位 `1 234,56` · 括号负数 `(1,234.56)` · U+2212 负号 · 符号与数字分开写 `- 1,234.56` · **英文** `DR`/`CR` 后缀（不分大小写，可带点）

**读不出：** 非英文的借贷方向词（德语 `Soll`/`Haben` 等）· 其他任何形状

**刻意规则（不是缺陷）：** 逗号后恰好三位按美式千分位读——`12,500` 是 12500，不是 12.5。

### 15.3 读不出之后的后果（⚠️ 两个方向**不一样**，文案严禁混写）

| | `/qif-to-excel`（读 QIF） | `/csv-to-qif`（读 CSV）← **本页** |
|---|---|---|
| 日期/金额读不出 | **原样作为文本写进表格**（`toXlsx` 只在值是 number 时写数字单元格，否则写 `inlineStr`）—— **不丢、不计数** | **整行丢弃并计数**（`rowSkipped` / `countSkippedRows`），结果面板报 `{count} rows were left out…` |
| 真正被丢的 | 只有投资段（`!Type:Invst`）—— 结果面板出 `investmentNotice` | 读不出日期/金额的行 |
| 计数 | **无任何丢弃计数** | 有，且显示在结果面板 |

**★ 这处差异已经出过一次事故。** `/qif-to-excel` 的**五处**文案（其中三处**照抄了本页**，另两处站在同一错误前提上）写成“读不出的行会被丢弃并计数”——但那个页用的是共享转换器，行为是“原样作为文本带过去”，2026-09-28 已全部修正。**教训：两个方向的失败处理不同，不能互相照抄；写任何“我们不 X”的句子之前，先回代码确认。**
