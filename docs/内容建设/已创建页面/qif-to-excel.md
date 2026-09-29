# 新页面大纲：`/qif-to-excel`

> Status: **draft — awaiting approval（Gate 2）**
> Target keyword: **`qif to excel`** — length **2.5**（`to` 作虚词计 0.5）
> Page type: **格式工具页（format/tool page）**
> Language: `en` · URL: `/qif-to-excel`
> Created: 2026-09-28
>
> **页面现状**：Phase 1（建页/接线：路由、面包屑、导航 QIF 分组、页脚 QIF 列、sitemap、llms.txt）+ Phase 2（转换功能：`lib/qbo/qif.ts` 解析/写出、定向测试 99 条）已完成并提交（引擎 `7b9b983`、页面与接线 `e3d8d3a`；登记与待办文档 `254448e`/`6e0fe99`。**均未推送**）。
> 页面当前**只有 hero + 工具**，副标题是占位符 `xxxxxxxxxxxxx`。本大纲覆盖 **Phase 3 文案**（含把页面补成完整的工具页）。

---

## 1. 定位

| 项目 | 内容 |
|---|---|
| 读者 | 手上有一个 **`.qif`**（银行导出，或 Quicken/老版本 Quicken 导出），想拿到能在 Excel / Sheets 打开的表；顺带搞不清 **QIF 到底是什么、Excel 为什么打不开、和 CSV/OFX 有什么不同** |
| 搜索意图 | **给我工具**，一步把 `.qif` 变成表格；并正面回答 "QIF 是什么 / Excel 能直接开吗 / QIF 和 CSV 什么区别 / 现在还用它吗" |
| 本页交付物 | 浏览器内转换工具（**不上传**）+ 单表可排序表格（XLSX/CSV）+ **QIF 是什么** + **你会拿到哪几列、哪些行进不来** |
| Done 的定义 | 页面上线 → 被 Google 收录 → 拿到 impressions → 排名（后续观察，不在本轮验收内） |

### 边界声明（与相邻页分工，避免蚕食）

⚠️ 本站 `/qif-to-excel`、`/qfx-to-excel`、`/ofx-to-excel` 是**三个不同的输入格式**（工具各读各的扩展名，**互不通用**），输出都是"单表 + 可下载 XLSX/CSV"。区分只能靠"读什么格式、回答什么问题"。

| 页面 | 拥有意图 | 内容重心 |
|---|---|---|
| **`/qif-to-excel`（本页）** | `qif to excel`（+ `qif to csv` / `qif to xlsx` 作为**次级意图**，工具的下载按钮本就两者都给） | **QIF 这种格式本身**：caret 记录 + 单字母字段码；你会拿到哪 7 列、哪些行不会进表 |
| `/qfx-to-excel`（兄弟页，不动文案） | `qfx to excel` | **QFX 的身份**（Quicken 对 OFX 的方言）与矩阵补充 |
| `/ofx-to-excel` / `/ofx-to-xlsx`（兄弟页，不动文案） | `ofx to excel` / `ofx to xlsx` | 银行 OFX；拿到数据后的工作流 / 输出文件本身 |
| `/csv-to-qif`（**反向页**，本轮不做） | `csv to qif` | **反方向**：把表格写成 `.qif`。与本页方向相反、关键词不同，**不冲突** |
| `/`（首页） | `qbo to excel` | QuickBooks QBO |

**必读背景**：registry（`关键词家族.md` §六）把 `qif to excel` 定性为**新输入家族**（KD 18.8；站主 Keyword Planner 实测 **100–1000/月、竞争低、年同比 +900%**）。本页按"**补齐矩阵 + 接住 QIF 用户**"来做，不追求大流量；**不宣称"隐私"是本站独占**（见 §3）。

---

## 2. SERP 证据

抓取时间 **2026-09-28**，Google.com，query `qif to excel`，参数 `hl=en&gl=us&num=20`，用 ego-browser（用户真实 profile，headful）。
**注意**：该 profile 装有 AITDK 插件，会往结果注入流量徽章（下表的 Monthly Visits / Domain Created 即来自它，用于判断对手体量，**不当作难度指标**）；页面出现 **AI Mode / AI Overview**。

| # | 站点 | URL | 页面类型 | 如何满足意图 | 备注（结构 / 模式 / 新旧） |
|---|---|---|---|---|---|
| 1 | coolutils.com | `/online/QIF-to-XLS` | 在线工具（**付费套件 $59.90 的引流页**） | 上传 `.qif` → XLS | Domain 2003；**1.31M/月**；服务端上传；页面上直接挂 `$59.90` |
| 2 | financefileconverter.com | `/qif-to-excel-converter` | 工具（专页，**最强专页对手**） | 上传 `.qif` → Excel | Domain **2025-10-04**（很新）；56.71K/月；**有 Pricing/Log in**（免费额度+付费）；🔴 **服务端上传**（原文："end-to-end encryption…**automatically deleted** once complete"）；batch、多币种；配套 YouTube 频道 |
| 3 | *(video pack)* | YouTube / Facebook | 视频 | "Convert QIF to Excel in 30 Seconds"（2025-10-30）、2019 旧视频、ProperSoft（2021） | 引导下载 Windows 软件 |
| 4 | filetailored.com | `…/Excel to Financial` | 工具（专页） | **反方向**（Excel/CSV → QIF） | Domain 2025-05-24；132.97K/月；**浏览器本地**；有 `4.9(7)` 评分徽章 —— 它排在这个 query 上说明**有人也想要反方向**（本站是 `/csv-to-qif`） |
| 5 | excelforum.com | `…/528059-…` | 论坛 | "Converting QIF to XLS" | **2006 年的旧帖**，无有效答案；231.94K/月 |
| 6 | accountingconverter.com | `…/Tools` | 工具（**35+ 格式**的综合站） | "Free XLSX Export" | Domain **2026-02-22**（极新）；9.72K/月；**credit 制**（页面显示 "Credits: 2"）；⚠️ 摘要宣称 **"Typed dates, amounts as numbers"** —— 本站**不能**做这个承诺（见 §11） |
| 7 | apps.microsoft.com | `…/QIFConvert` | **Windows 程序** | QIF → Microsoft Money `.mnydata` | 与"Excel"无关；Microsoft 域 53.53M/月 |
| 8 | pcreview.co.uk | `…/Microsoft Excel Misc` | 论坛 | "Need a QIF to CSV/XLS converter! Is there any??" | **2004 年的旧帖**；83.88K/月 |
| 9 | propersoft.net | `/howto/what-is-qif-format` | 教程（**付费桌面软件**的前置内容） | "What is QIF file/format and how to open it?" | 21K/月；正文是自家软件的操作步骤 |

**SERP 特性**：**AI Overview 存在**（点名 CoolUtils 与 FinanceFileConverter，并直接讲出 "QIF 是一堆单字母文本行、用 `^` 分隔"）；**video pack**；**PAA 4 条**；**3 条结果为 2004–2006 年的死论坛帖**；无购物/图片/本地包。
**PAA（逐字）**：How do I convert QIF to CSV? · **Is QIF still used today?** · **What is QIF vs CSV?** · **How can I open a QIF file?**
**相关搜索**：Qif to excel converter online / Qif to excel online / QIF to Excel Converter free / Qif to excel online free / QIF to CSV / Convert qif to csv free / PDF to Excel / QIF converter

**意图结论**：
> 搜 `qif to excel` 的人手里是一个 `.qif`（多半来自银行导出或 Quicken），要立刻拿到能在 Excel 打开的表；同时**相当一部分人在问基础问题**（PAA 四条里有三条是"这是什么/还用它吗/怎么打开"）。SERP 混着**上传式工具 + 教程 + 死论坛帖**，前 3 名里**两个是上传到服务器**的。→ **页面必须是工具页、转换器置顶**，同时用散文把"QIF 是什么 / 和 CSV、OFX 的关系 / 哪些行进不了表"讲清。AI Overview 已经把格式定义讲完了 ⇒ **光讲定义没有优势，本页要靠"能当场用的工具 + 具体的列与边界"**。

---

## 3. 竞争缺口

**先说不成立的**：不要写"只有本站是免费的 / 只有本站不广告"之类。`filetailored.com`（浏览器本地、免费）已经在榜上（虽然是反方向），`accountingconverter.com` 也自称免费导出。

**实测仍然成立、且排名页没给的**：

1. **前 3 名里两个把账单传到服务器**。CoolUtils 是服务端上传；**FinanceFileConverter 原文自称"加密传输、完成后自动删除"** —— 也就是**上传了**。本站是**浏览器内解析，文件不离开设备**，且这句话在代码层面成立（`lib/qbo/qif.ts` 纯前端解析）。**这是本页可验证的实差异，但要表述为"我们不接收你的文件"，而不是"我们比他们更安全"。**
2. **没人把"QIF 这种格式长什么样"讲清楚**。AI Overview 讲了一句（单字母行 + `^`），而**排名页本身**（CoolUtils / FinanceFileConverter / accountingconverter）基本都是"上传→下载"，正文极薄。PAA 里三条是基础问句。
3. **3/9 的结果是 2004–2006 年的死论坛帖**，说明这个 query 长期没有好答案被沉淀下来。
4. **"反方向"确有需求**：filetailored 的 Excel→QIF 页排在这个 query 上，而本站正好有 `/csv-to-qif` —— 可自然承接（见 §7）。
5. **诚实缺口（本页独有）**：说清**哪些行不会进表**（投资段、无法解析的日期、拆分记录）。排名页一律不提；本站的解析器**确实会丢弃并计数**（见 §11 的事实表），所以这句话只有我们能说、且必须说。

**结论（诚实版）**：缺口比"免费在线"窄得多 —— 那是同质化战场。本页立足点是 **①不接收文件 ②讲清格式 ③讲清边界（哪些行进不来）**，属于"补矩阵 + 靠具体与诚实取胜"，不是靠流量词。

---

## 4. 结构

正文词数目标 **约 1000 词**（站内格式页实测区间 900–1100；`/qfx-to-excel` 1092）。
关键词预算 **8 次**（公式见 §6）。

**区块组合按本页内容决定，不照抄兄弟页**（契约 §7）。本页需要的区块是：

| # | Block id | Heading（**页面语言：英文**） | 覆盖什么 | 词（计划） | 命中 |
|---|---|---|---|---|---|
| 1 | `hero` | **QIF to Excel Converter** | H1 + 副标题 + 转换器组件（已存在） | 30 | **2** |
| 2 | `howTo` | **How to Convert QIF to Excel** | 3 步 + closing（**不放链接**，换格式出口移到 `format` 段，见 §14） | — | **1**（标题） |
| 3 | `about` | **What Is Inside a QIF File** | caret 分隔的记录 + 单字母字段码（`D` 日期 / `T` 金额 / `L` 分类…）；谁还在写它；`citation` → Quicken 官方导出文档（§7） | 140 | **1**（正文） |
| 4 | `useCases` | **What You Get Once It Is a Spreadsheet** | 能立刻做的事：核对余额、按收款人排序、交会计、离开 Quicken 后留档 | 100 | 0 |
| 5 | `format` | **QIF, CSV and OFX: What the Difference Is** | 三者各是什么（PAA 直答）+ **为什么 Excel 打不开 `.qif`**；`citation` → QIF 词条（§7） | 160 | **1**（正文） |
| 6 | `fieldGuide` | **The Letters a QIF Record Uses** | **9 行字段码表**（`D`/`T`/`P`/`M`/`L`/`N`/`^`/`!Type:`/`!Account`）—— 表的对象从“输出列”改为“**输入格式的字母表**”，这是本页独有、别的页不可能有的资产（输出列改由 FAQ 5 与 `howTo.closing` 说明） | — | **1**（intro） |
| 7 | `troubleshooting` | **Rows That Do Not Make It Into the Sheet** | 投资段（`!Type:Invst`）被跳过、无法解析的日期（含**有歧义的点分日期**）、拆分记录不展开 —— 说清会发生、且会在界面上报数 | 120 | 0 |
| 8 | `faq` | **Questions About QIF Files** | **6 条**（§8） | 190 | **2** |
| 9 | `cta` | **Convert your QIF file to Excel** | title + subtitle + button（锚到 `#converter`） | 20 | 0 |
| | | | **合计（计划）** | **1000** | **8** |

**偏离契约 §2 一处，明说**：§2 说变体块"**只选一个**"（CSV 线 → `troubleshooting`+`scenarios`；XLSX 线 → `fieldGuide`+`excelWorkflow`）。本页**同时用 `fieldGuide` 与 `troubleshooting`** —— 理由：QIF 用户同时需要"这 7 列是什么"和"我少了几笔、为什么"。这是本页的实差异点（§3.5），故申请偏离。

**标题里的关键词只出现在 2 个**（H1 + howTo H2），刻意如此。

**重复内容控制**：与 `/qfx-to-excel`、`/ofx-to-excel`、`/ofx-to-xlsx` 必然重叠的只有**事实**（"单表 + 一行一笔"）。本页 `fieldGuide` 的 7 行**与三个兄弟页不同**（有 `category`、无 `type`），**不得**复用共享的 `t.outputSpecs` 块（那个块描述的是 OFX/QBO 的 9 个标签字段，对本页是**错的**）。

---

## 5. 标题族

| 元素 | 草案 | 长度 | 含关键词 |
|---|---|---|---|
| **H1** | `QIF to Excel Converter` | 22 | ✅ 精确短语 |
| **Meta title** | `QIF to Excel Converter – No Upload Needed` | **54**（含 13 字符品牌后缀） | ✅ 精确短语 |
| **Meta description** | `Use this QIF to Excel converter to turn a bank or Quicken .qif file into one sheet you can sort and total up. Nothing is uploaded, and no account is needed.` | **156** | ✅ 精确短语 |

- 三者分工：H1 说"这是什么"；meta title 靠**限定词抢点击**；description 给"拿到什么 + 为什么敢点"。
- **⚠️ H1 加 `Converter` 是有意的**：三个兄弟页 H1 都是 `… Converter`，而本页现在是光秃秃的 `QIF to Excel` —— 这正是 `待办清单.md` 里记的那条命名不一致，**本页顺手修掉**。
- **限定词必须与兄弟页不同**：`/ofx-to-excel` 用 `Free & Private`、`/ofx-to-xlsx` 用 `One Clean Sheet`、`/qfx-to-excel` 用 `For Quicken Users`。本页用 **`No Upload Needed`**，直指 §3 的实差异。
- **⚠️ `metadata.description` 目前缺失**：`seoHead()` 在 description 为空时**整个标签都不输出**（`lib/seo.ts:101`），所以本页现在**没有 meta description**。本页补上。

---

## 6. 关键词计划

**密度定义（与写手、验收共用同一口径）**：**长度加权密度**

```
density = (命中次数 × 关键词长度) / 总词数
keyword_length(qif to excel) = 2.5   （qif=1，to=0.5，excel=1）
```

因此 **8 次 / 1000 词 = 2.0%**；1%–3% 对应 **4–12 次**。技能脚本实测输出：`target hits 8 (band 4-12)`。

**分母口径**：SSR `<main>` 可见文本，剔除 `<script>`/`<style>`、共享 `OutputSpecs` 块与**面包屑导航**，按空白分词；命中 = 完整短语 `qif to excel`（大小写不敏感）。

- 预算：`y = 1000 × 0.02 ÷ 2.5` = **8 次**
- **⚠️ 命中只认完整连续短语**（脚本按 `\s+` 连接，中间插任何词就不算）。实测：
  `How to Convert a QIF File to Excel` → **0 hits**；`How to Convert QIF to Excel` → **1 hit**。
  因此 **H2 与 FAQ1 的措辞不能用 "QIF File to Excel"**。
- **9 次的落点（写完后实测回填）**：
  1. H1 `QIF to Excel Converter`
  2. hero 副标题
  3. `howTo` H2 `How to Convert QIF to Excel`
  4. `about` 正文
  5. `fieldGuide` intro
  6. `format` 正文
  7. `useCases` intro
  8. FAQ 第 1 条**问题**（`How do I convert QIF to Excel?`）
  9. FAQ 第 5 条**答案**
  （原计划 8 次；写作中自然落在 9 处，FAQ 段仅 1→2 次，无单段堆砌）
- **测量切片**：整页 · FAQ · （正文不再单独切；详见 §14 实测）
- **验收命令**：
  ```bash
  node ~/.agents/skills/content-builder/scripts/density.mjs --keyword "qif to excel" \
    --text "page=page-main.html" --text "faq=faq.html" --json
  ```
  抽取口径同 `/qfx-to-excel` 大纲 §6（抽 `<main>` → 删面包屑 `<nav aria-label="breadcrumb">` → 删 `OutputSpecs` 段；**本页不挂该块，最后一步为 no-op**）。
- 承载其余语义的自然变体（**不计入**）：`QIF file`、`Quicken`、`.qif`、`bank statement`、`transaction file`、`the spreadsheet`、`the sheet`
- 反堆砌：任一 section ≤2 次；useCases / troubleshooting / cta 为 0；**不要把关键词塞进每个标题**。

---

## 7. 链接

**原则（站主定稿）**：**按内容自然落点选，不按模板照搬；不合适就不加。**

**出站（内链，2 条）**：

| 目标 | 锚文本 | 位置 | 理由（自然性） |
|---|---|---|---|
| `/qfx-to-excel` | `OFX to Excel` | `format` 段尾（`bodyLink`） | **换格式的真需求恰好出在这里**：这一段刚讲完 OFX 是“银行今天最常给的那个”，读者此时才知道自己手上不是 QIF。链接接在那句话后面，不是页顶的横幅 |
| `/csv-to-qif` | `CSV to QIF` | `troubleshooting.intro`（`introLink`） | 这一段开头在讲“这里只读、不写”，而“反向怎么做”正是它后面的那句话；FAQ 里不再重复 |

**外链（2 条，均实测 200）**：

| 位置 | 来源 | 支撑的话 |
|---|---|---|
| `about.citation` | **Quicken 官方** `https://info.quicken.com/win/export-data-from-quicken` | "Quicken 至今仍把 QIF 作为导出格式"（该页标题即 *Export financial data to a QIF file*，并给出 File → File Export → QIF file 的步骤） |
| `format.citation` | **Wikipedia** `https://en.wikipedia.org/wiki/Quicken_Interchange_Format` | "QIF 比 OFX 更老，且仍然被广泛使用"（原文："Although still widely used, QIF is a format older than Open Financial Exchange (OFX)."） |

> ⚠️ **先例现状（已改正）**：站内实际已用过**两个**外链源 —— `financialdataexchange.org`（各格式页 `about.citation`）与 **`support.microsoft.com`**（`t.outputSpecs.source`，由共享 `OutputSpecs` 在每个格式页与首页渲染）。所以 Wikipedia 作引用源的先例压力比初稿写的更小。仍**需站主确认**（§13 第 5 条）。若不接受，退路是只保留 Quicken 官方那一处，`format` 段改引 Quicken 官方（但这会弱化"QIF vs OFX"那层信息）。

**入站（爬虫怎么找到它，已实测）**：

| 来源 | 类型 | 已确认？ |
|---|---|---|
| `global-header` **QIF 下拉**（桌面）+ 移动端 QIF 分组 | 导航内链 | ✅ 已存在（本轮刚拆出独立分组） |
| `site-footer` **QIF 列** | 页脚内链 | ✅ 已存在 |
| `sitemap.xml` | 发现（非权重） | ✅ 已存在（`lastmod` 待改成实际落地日） |
| `/llms.txt` | AI 引擎可读目录 | ✅ 已存在 |
| 任何线上页的正文 | — | ❌ **本轮不加**（契约：不改线上页文案）。若要，走 §13 第 7 条 |

**定稿：≥4 条爬虫可见入链，远超"非孤儿"底线。**

---

## 8. FAQ

**6 条**（问题取自 PAA + 真实疑虑）：

1. **How do I convert QIF to Excel?** — 3 步（选/拖 `.qif` → 浏览器解析 → 下载 `.xlsx`，想要纯文本就下 `.csv`）。**【命中 1】**
   （此处顺带覆盖 PAA 的 `qif to csv`）。⚠️ **问题必须写成 "QIF to Excel"，不能写成 "a QIF file to Excel"** —— 后者不算命中（§6）。
2. **Can Excel open a QIF file on its own?**（PAA "How can I open a QIF file?"） — 不能：`.qif` 不是表格，是一行行带单字母前缀的文本记录；Excel 打开只会看到原始文本，需要先转换。
3. **What is the difference between QIF and CSV?**（PAA 逐字） — CSV 是通用的表格交换格式（逗号分列、首行标题）；QIF 是 Quicken 的记录格式（`^` 结束一条记录、单字母字段码），**能带分类和支票号**，但不带货币、不带账户余额。
4. **Is QIF still used today?**（PAA 逐字） — 是：**Quicken 至今仍在导出它**（其官方帮助文档就是为导出 `.qif` 而写）。
   ⚠️ **只能写到两处引用支撑得住的为止**：Wikipedia 能支撑"仍然被广泛使用"，Quicken 官方能支撑"Quicken 还在导出"。**不要写"很多银行也提供 `.qif` 下载"** —— 没有可核实的来源。
5. **Which columns will the spreadsheet have?** — 7 列（**产物表头 = 页面字段表用的标签**）：`Date`、`Amount`、`Name`、`Memo`、`Category`、`Transaction ID`、`Account`；**QIF 没有"交易类型"列**，所以不会给你一列空的 Type；**账户列只在文件写明了账户时才出现**。
6. **Can I go the other way — build a QIF from a spreadsheet?** — 可以，用 [CSV to QIF]（`answerLink` → `/csv-to-qif`）。**【命中 2】**
   ⚠️ 命中落在**答案**里，因此答案需自然包含完整短语（例如“…the other way round from QIF to Excel.”）。

> FAQ 标题用 **`Questions About QIF Files`**（不带精确短语），避免 FAQ 段第 3 次命中违反"单段 ≤2"。

---

## 9. 结构化数据

沿用站内工具页约定：JSON-LD `@graph` = **`Organization` + `WebSite` + `WebPage` + `SoftwareApplication` + `FAQPage` + `BreadcrumbList`**（由 `pageGraph()` 生成）。
**本轮要做的一件事**：路由现在**没有把 FAQ 传给 `pageGraph`**，所以即便页面上有 6 条 FAQ，`FAQPage` 节点也不会出现 —— 必须把 FAQ 数组接上（`pageGraph` 的 `faqItems` 已是可选参数，见 `lib/json-ld.ts`）。
**不输出 `HowTo`**；**不加 `aggregateRating`/`Review`/`Product`**（契约 §8）。

---

## 10. 验收标准

**机器可验：**

- [ ] ~~正文词数 900–1100~~ → **词数不设区间**：站主明确要求自然写作，词数是多少就是多少，不以对齐兄弟页为目的；约束改为**密度落在 1%–3% 带内 + 无单段堆砌 + 读起来像人写的**
- [ ] `qif to excel` 命中 **8** 次，且**恰好落在 §6 写死的 8 个位置**；密度（长度加权）≈ **2.0%**（band 4–12）
- [ ] 关键词出现在 **H1** 与 **howTo H2**；任一 section ≤ 2 次
- [ ] meta title 含品牌后缀 **50–55**（目标 54）；**meta description 存在且 ≤157**（目标 156，含精确短语）—— 本页此前**完全没有** description
- [ ] FAQ 渲染出 **6 个 `[data-slot="accordion-item"]`**，且 = JSON-LD `FAQPage` **6** 条（**不是** `<details>`）
- [ ] `fieldGuide` 的 7 行**与 QBO/OFX 页不同**：含 `Category`、**无 `Transaction Type`**；`account` 行写明"仅当文件写明了账户"
- [ ] 页面**不渲染**共享 `OutputSpecs` 块（该块的 9 字段描述对 QIF 是错的）
- [ ] 2 条内链渲染为可点击（`/qfx-to-excel` 在 `howTo.intro`；`/csv-to-qif` 在 FAQ 答案）
- [ ] 2 条外链 HTTP **200**
- [ ] 🔴 **转换链路实测**：上传真 `.qif` → 出结果（迁移后**必验** —— 这正是 §12 第 2 条 `parse` 透传要防的回归）
- [ ] `pnpm typecheck` / `pnpm build` / 全量 `pnpm test` 全绿
- [ ] 渲染产物无 `undefined` / `NaN`
- [ ] `sitemap` 的 `lastmod` = route 的 `datePublished`/`dateModified` = 实际落地日

**人工判断：**

- [ ] 读起来像人写的（无脚手架句式、段落长短不均、承认局限）
- [ ] **逐句对照 §11 事实表**：没有一句超出代码能支撑的范围；**没有 "typed dates" 类声明**
- [ ] 读者看完能当场把 `.qif` 变成表，并知道 **QIF 与 CSV/OFX 的区别**、**哪些行进不了表**
- [ ] 与 `/qfx-to-excel`、`/ofx-to-excel`、`/ofx-to-xlsx` **无成段雷同**（重复仅限"单表 + 一行一笔"这类事实）
- [ ] 编辑内容里 em dash ≤ 3

---

## 11. 事实表（写文案时**只能**照这张表说话）

文案里每一句功能/数据声明都必须能对上下表（来源均为本仓库代码，已实测）：

| 事实 | 值 | 来源 |
|---|---|---|
| 接受的输入 | **仅 `.qif`** | `QIF_EXTENSIONS = ['.qif']` |
| 输出 | **`.xlsx`（默认）与 `.csv`** 两个下载按钮 | `downloadFormats` / `outputFocus='xlsx'` 只影响顺序 |
| 输出列 | **7 列**：`date, amount, name, memo, category, transactionId, account` | `QIF_COLUMNS` |
| **无 `type` 列** | QIF 没有交易类型字段，**不输出全空列** | `QIF_COLUMNS` 注释 + 设计决定 |
| **`account` 列是条件性的** | 仅当文件里有 `!Account` 块写明账户名时输出 | `qifHeaders()` |
| 日期格式 | **`YYYY-MM-DD` 文本**（`t="inlineStr"`），**不是**日期类型 | `toXlsx` |
| 只有金额是数字 | 金额写为数值单元格 | `toXlsx` |
| 投资段 | `!Type:Invst` **跳过**，并在界面上告知 | `parseQif` |
| 拆分记录 | `S`/`E`/`$` **不展开**，保留记录级字段 | `parseQif` 注释 |
| 无法解析的日期 | 该行**被丢弃并计入 "left out" 计数**；**有歧义的点分日期（`03.04.2026`）也会被丢弃** | `qifDateToIso` |
| 隐私 | 解析与生成**全在浏览器内**，文件不上传 | `qbo-converter.tsx` |
| 免费 | 无需账号、无需注册、单文件无限制 | 站点既有事实 |

> 🔴 **不可声明**（对照 §2 第 6 名对手）：**不要说"日期是类型化的 / typed dates"**。对手 accountingconverter 这么写，但本站日期是文本。可以正面说的是：**`YYYY-MM-DD` 文本本身按字典序排就是时间序**，所以排序/筛选照样正确 —— 这句是真的且有价值。

---

## 12. 实施清单

| # | 文件 | 动作 |
|---|---|---|
| 1 | `libs/i18n/locales/en.ts` | 把顶层 `qifToExcel` **移入** `formatPages.qifToExcel`；补 `metadata.description`；写 `hero`（副标题）+ `howTo` + `about`(+`citation`) + `useCases` + `format`(+`citation`) + `fieldGuide` + `troubleshooting` + `faq` + `cta`；`converter` 块随身份顺一遍 |
| 2 | `components/qbo/format-page.tsx` | ①`FormatPageKey` 联合类型加入 `'qifToExcel'`；②🔴 **新增可选 `parse?: (text: string) => ConversionResult` 并原样透传给 `QboConverter`** —— `FormatPage` 现在**没有** `parse`（`format-page.tsx:65-85`），QIF 的解析器是独立页自己传进去的。**漏了这一步，页面会用 OFX 解析器读 `.qif` → 0 行 → 报 "No transactions were found…"** |
| 3 | `components/tools/qif-to-excel-page.tsx` | 改为调用共享 `FormatPage`，传 `format="qifToExcel"`、**本页自己的 `sections` 列表**、`extensions={QIF_EXTENSIONS}`、**`parse={parseQifFile}`**；保留本页的 `qifHeaders` 适配器（动态 Account 列经 `ConversionResult.headers` 自动流过，**前提是 `parse` 通了**）；删除独立实现 |
| 4 | `routes/(root)/qif-to-excel.tsx` | 元数据路径改为 `t.formatPages.qifToExcel.metadata`；**把 FAQ 传给 `pageGraph.faqItems`**（补 `FAQPage`） |
| 5 | `routes/llms[.]txt.ts` | 修**两处已不成立的话**：①第 32 行的字段清单（现在写的是一律 `date/type/amount/…`，对 QIF 页是错的）→ 改为按格式说明；②首段"converts QuickBooks `.qbo` and bank `.ofx`"→ 补上 `.qif` / `.qfx` / CSV→QIF |
| 6 | `routes/sitemap[.]xml.ts` **+** `routes/(root)/qif-to-excel.tsx` | `lastmod` 与 `datePublished`/`dateModified` **一起**改为实际落地日 |
| 7 | `docs/内容建设/关键词家族.md` | Registry 该行状态改为"已上线 + 落地日"（站主授权代录） |
| 8 | `docs/内容建设/待办清单.md` | 勾掉本次关闭的两项（H1 命名、llms.txt 假声明） |
| 9 | 兄弟页文案 / `/csv-to-qif` | ❌ **本轮不动**（`/csv-to-qif` 需要它自己的关键词流程） |

**验收命令**：`pnpm typecheck` → `pnpm build` → 全量 `pnpm test`，再核对**渲染产物**（preview 抓 SSR HTML）。

---

## 13. 待决问题（Gate 2 请逐条拍板）

| # | 问题 | 我的建议 |
|---|---|---|
| 1 | **实现路径**：把本页迁到共享 `FormatPage`（文案移入 `formatPages.qifToExcel`，并给 `FormatPageKey` 加一个键），还是保留现在的独立页面组件、手写区块？ | **迁到共享渲染器**。区块的间距/交替底色/进场动画都由它统一提供；手写一份就是**我上一轮刚修掉的那种版式漂移**。个性来自"本页自己的 sections 列表与文案"，不是来自复制渲染代码 |
| 2 | **偏离契约 §2 的变体块**：本页想同时用 `fieldGuide` + `troubleshooting`（§2 说只选一个） | **批准偏离**。QIF 用户同时需要"7 列是什么"与"为什么少了几笔"，后者是本页唯一无人能抄的差异点（§3.5） |
| 3 | **meta title 限定词** `No Upload Needed`（54 含品牌） | **采用**。直指"两个竞品都上传"这个实差异，且与三个兄弟页的限定词都不同 |
| 4 | **H1 加 `Converter`** → `QIF to Excel Converter` | **确认**。顺手修掉你发现的命名不一致；三个兄弟页都带 `Converter` |
| 5 | **外部引用源允许用 Wikipedia 吗？**（`format` 段引 QIF 词条；`about` 段引 Quicken 官方文档） | **建议接受**。站内此前只用过 financialdataexchange.org；QIF 没有仍在维护的标准机构，Wikipedia 是该格式最稳定的公开参考。若不接受，我删掉 `format` 的引用、只留 Quicken 官方那处 |
| 6 | **文案里要不要明说"日期是 `YYYY-MM-DD` 文本"？** | **建议明说**，并补一句"所以按文本排序就是时间序"。对手宣称 typed dates，我们**不能跟着说**（§11），但把真实情况讲清反而更有用 |
| 7 | **要不要给本页加一条来自线上页的正文内链？**（`/qfx-to-excel` 当初就是后来加的，commit `b6247ca`） | **本轮不加**（要改线上页文案，超出本次授权）。若你要，我另起一次单独做。目前 header/footer/sitemap/llms 已有 ≥4 条入链，不是孤儿 |
| 8 | **`/qif-to-excel` 与 `/csv-to-qif` 的落地关系**：两页文案先后？ | 建议**先本页**（关键词量级更大、且不反向），`/csv-to-qif` 走它自己的关键词流程 |

**无其他待决问题。** Gate 2 批准后进入 Phase 3 写文案。

---

## 14. Phase 3 记录（已写，实测回填 + 与原计划的偏离）

### 14.1 实测数字（口径：SSR `<main>` 可见文本 − `<script>`/`<style>` − 面包屑）

| 指标 | 结果 |
|---|---|
| 词数 | **2029**（定稿时 1963；2026-09-28 修订后 2029，见 §14.4） |
| `qif to excel` 命中 | **9** |
| 密度（长度加权） | **1.11%** ← 带内（1%–3%），脚本 verdict `ok` |
| FAQ 切片 | 355 词 / 2 次 / 1.41% `ok` |
| 单段最大命中 | 2（hero：H1 + 副标题）；FAQ 2 次分在**不同**问答 |
| em dash | **0** |
| meta title | **54** 字符（含品牌后缀） |
| meta description | **156** 字符，含精确短语 |
| FAQ 条数 | **6** = JSON-LD `FAQPage` **6** 条 |
| JSON-LD 节点 | Organization / WebSite / WebPage / SoftwareApplication / FAQPage / BreadcrumbList |
| 共享 `OutputSpecs` | **未渲染**（该块的 9 字段描述对 QIF 是错的） |
| 外链 | 2 条，均实测 **200** |
| 转换链路 | 实测：上传多账户 `.qif` → “Converted 2 transactions successfully”，CSV 输出 `date,amount,name,memo,category,transactionId,account` + 账户名盖章 ✓ |
| 既有页面 | 8 页（首页/定价/5 个格式页/csv 页）**逐字节一致** —— 用「回退到 HEAD 重渲染」对比，非推测 |
| 移动端 390px | 无横向溢出；字段码表两列排布正常 |

### 14.2 与原计划的偏离（逐条说明）

| # | 计划 | 实际 | 原因 |
|---|---|---|---|
| 1 | 目标约 1000 词 | **1963 词**（修订后 2029） | 站主指示：不卡词数、不向兄弟页对齐，按主题自身逻辑写。QIF 这个主题确实有更多可讲的东西（格式解剖 + 字段码表 + 三格式对比 + 边界） |
| 2 | 词数 900–1100 作验收项 | **取消该验收项** | 同上；改为“密度落带内 + 无堆砌 + 读起来自然” |
| 3 | `fieldGuide` = 输出列 | **`fieldGuide` = QIF 字段码表**；输出列改由 FAQ 5 + `howTo.closing` 说明 | 输出列是每个兄弟页都在讲的东西（雷同源），而**字段码表是只有这页能有的资产** |
| 4 | 内链：`howTo.intro` + FAQ 末条 | **`format.bodyLink` → `/ofx-to-excel`；`troubleshooting.introLink` → `/csv-to-qif`** | 站主指出：“连链接位置都抄兄弟页”＝模板化。改成**按本文自己的脉络找落点**：讲 OFX 的地方接 OFX 页；讲“只读不写”的地方接反向工具 |
| 5 | 外链：`about` + `format` | 不变（两条都保留） | 两条支撑的是**不同段落的不同声明**（Quicken 官方仍在导出 / QIF 比 OFX 老且仍被广泛使用），不是为凑数 |
| 6 | 区块顺序 `howTo→about→useCases→format→fieldGuide→…` | **`howTo→about→fieldGuide→format→useCases→troubleshooting→faq`** | 先讲清文件的形状与字母表，再谈三种格式的关系，再谈拿到表能干什么 |
| 7 | 变体块只选一个（契约 §2） | 同时用 `fieldGuide` + `troubleshooting` | 已在 §4 申请偏离并获准 |

### 14.3 顺带发现（**未改，需站主定**）

1. **全站 header 的 `class` 里带一个 `undefined`**（`z-40 undefined`）：`Header` 未传 `className` 时模板字符串直接拼接所致。**每一个页面都有**（首页/兄弟页实测同样），属既有问题。→ **已于 2026-09-28 修复**（一行：`${className ? ` ${className}` : ''}`），验证：9 个页面的 `<main>` 逐字节未变，只有 `<header>` 的 class 变化。
2. **文件表头用的是字段键**（`name`、`transactionId`、`category`），不是人话标签——而 4 个兄弟页（`qbo-to-xlsx` / `ofx-to-excel` / `ofx-to-xlsx` / `qfx-to-excel`）的 field guide 写的是 “Transaction ID”“Name”。→ **已于 2026-09-28 修复**：`toCsv` / `toXlsx` 现在写 `HEADER_LABELS`（`Date` / `Type` / `Amount` / `Name` / `Memo` / `Category` / `Transaction ID` / `Account`），与 4 个页面原本就写着的标签一致；本页 FAQ 的列名答案与 `llms.txt` 那句也同步改了。往返已验证：产物表头喂回 `/csv-to-qif`，**7 个字段映射全部认中**（第 8 个槽位 Money in 在产物里无对应列，正确地保持空）。
3. **`llms.txt` 已修**：原句把字段清单写死为 `date/type/amount/…`（对 QIF 页不成立），已改为按格式分述；首段补上 `.qif`/`.qfx` 与 CSV→QIF。

### 14.4 定稿后修订（2026-09-28，上线后审查发现）

五处文案**声称了代码没有的能力**或**站在已失效的前提上**：

| # | 位置 | 原文 | 事实 |
|---|---|---|---|
| 1 | `howTo.closing` | “Anything … is **left out and counted**” | 共享转换器既不丢行也不计数 |
| 2 | `troubleshooting.intro` | “This one **leaves them out and reports the count**” | 同上 |
| 3 | `troubleshooting` 的日期条目正文 | “Anything else is **left out and counted**” | 同上 |
| 4 | `fieldGuide.intro` | “When a row **does not survive** a QIF to Excel conversion” | 没有行会丢 |
| 5 | `troubleshooting` 的日期条目标题 | “Dates it cannot read **are dropped**” | 与同一条已改的正文自相矛盾 |

均改为事实描述：**读不出的值原样作为文本带过去**；真正被丢的只有投资段，且结果面板会提示。
修订后实测：**2029 词 / 9 次 / 1.11%** `ok`（FAQ 355 / 2 / 1.41%）；FAQ 6 = JSON-LD 6；em dash 0；既有 8 个已收录页 `<main>` 逐字节未变。

> **同日第二件事**：产物表头由字段键改为页面字段表用的标签（`Date` / `Type` / `Amount` / `Name` / `Memo` / `Category` / `Transaction ID` / `Account`）。本页 FAQ 的列名答案随之改为大写标签；`llms.txt` 那句 “the header row uses the field names as written” 也改掉了。8 个页面的 `<main>` 仍逐字节未变（共享转换器不渲染表头）。

---

## 15. 已知输入边界（文案与答疑的硬约束）

全部从代码核实（`qifDateToIso` / `parseAmount` / `toXlsx` / `rowSkipped`），不是估算。

### 15.1 日期（`qifDateToIso`，本页与 `/csv-to-qif` 共用同一个读取器）

**能读：**

- `YYYY-MM-DD` / `YYYY/MM/DD`；后面跟时间戳也照读（`2026-09-28T13:45:00` → 取日期，时间丢弃）
- 英文月份名：`Sep 28, 2026` · `28 Sep 2026` · `Sep. 28th, 2026`（可带时间）
- 数字型，分隔符 `/ - . '` 四选一；两位年份按 Quicken 的切口（`70` 及以上算 1900 年代，以下算 2000 年代，如 `9/28'26`）
- 第一个数字 > 12 时按“日在前”读（`28/09/2026`）

**读不出（原样当文本带过去，不猜）：**

- 点分且两个数字都 ≤ 12：`03.04.2026` → **判为读不出**（与横杠**故意不对称**，见下一条）
- 8 位无分隔：`20260304`
- 其他任何形状
- ⚠️ 横杠或斜杠且两个数字都 ≤ 12：`03-04-2026` / `03/04/2026` → **按美式读**（月在前）

### 15.2 金额（`parseAmount`，同两页共用）

**能读：** `$ € £ ¥ ₹` · 千位逗号 `1,234.56` · **欧式小数逗号** `12,50` / `1.234,56` · 空格千分位 `1 234,56` · 括号负数 `(1,234.56)` · U+2212 负号 · 符号与数字分开写 `- 1,234.56` · **英文** `DR`/`CR` 后缀（不分大小写，可带点）

**读不出：** 非英文的借贷方向词（德语 `Soll`/`Haben` 等）· 其他任何形状

**刻意规则（不是缺陷）：** 逗号后恰好三位按美式千分位读——`12,500` 是 12500，不是 12.5。

### 15.3 读不出之后的后果（⚠️ 两个方向**不一样**，文案严禁混写）

| | `/qif-to-excel`（读 QIF） | `/csv-to-qif`（读 CSV） |
|---|---|---|
| 日期/金额读不出 | **原样作为文本写进表格**（`toXlsx` 只在值是 number 时写数字单元格，否则写 `inlineStr`）—— **不丢、不计数** | **整行丢弃并计数**（`rowSkipped` / `countSkippedRows`），结果面板报 `{count} rows were left out…` |
| 真正被丢的 | 只有投资段（`!Type:Invst`）—— 结果面板出 `investmentNotice` | 读不出日期/金额的行 |
| 计数 | **无任何丢弃计数** | 有，且显示在结果面板 |

**★ 这处差异已经出过一次事故。** 本页的三处文案（`howTo.closing`、`troubleshooting.intro`、`troubleshooting` 的日期条目正文）当初**照抄了 CSV 页**，写成“读不出的行会被丢弃并计数”——与共享转换器的行为不符，于 2026-09-28 修正为“原样作为文本带过去”。**教训：两个方向的失败处理不同，不能互相照抄；写任何“我们不 X”的句子之前，先回代码确认。**

> 同一轮还修了两处**站在已失效前提上**的文案：`fieldGuide.intro` 的 “When a row does not survive a QIF to Excel conversion” 与 `troubleshooting` 的日期条目标题 “Dates it cannot read are dropped”。详见 §14.4。
