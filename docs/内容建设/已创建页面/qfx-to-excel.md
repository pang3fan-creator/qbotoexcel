# 新页面大纲：`/qfx-to-excel`（文案重写）

> Status: **修订版（awaiting approval）**
> Target keyword: **`qfx to excel`** — length **2.5**（`to` 作虚词计 0.5）
> Page type: **格式工具页（format/tool page）**
> Language: `en` · URL: `/qfx-to-excel`
> Created: 2026-09-26
>
> **页面现状**：Phase 1（建页/接线）+ Phase 2（转换功能冒烟）已完成并提交（`ebef7be`，未推送）。当前文案是 `/ofx-to-excel` 的占位克隆。本大纲只覆盖 **Phase 3 文案重写**，实施范围仅 `libs/i18n/locales/en.ts` → `formatPages.qfxToExcel`。

---

## 1. 定位

| 项目 | 内容 |
|---|---|
| 读者 | 手上有一个 **Quicken 导出的 `.qfx`**（或同类 `.ofx`）对账单，想拿到能在 Excel / Sheets 打开的表；同时搞不清 QFX 到底是什么、Excel 为什么打不开 |
| 搜索意图 | **给我工具**，一步把 `.qfx` 变成表格；并正面回答"Excel 能不能直接开 QFX / 用什么程序打开 / QFX 和 OFX 什么关系" |
| 本页交付物 | 浏览器内转换工具（不上传）+ **QFX 是什么、和 OFX/QBO 的关系** + 你会拿到什么（单表 7 列） |
| Done 的定义 | 页面上线 → 被 Google 收录 → 拿到 impressions → 排名（后续观察，不在本轮验收内） |

### 边界声明（与相邻页分工，避免蚕食）

⚠️ 本站 **`/ofx-to-excel`、`/ofx-to-xlsx`、`/qfx-to-excel` 共用同一个转换器**（都收 `.ofx` + `.qfx`，输出相同）。所以**三页的区别只能靠"读什么格式、回答什么问题"，不能靠功能**。

| 页面 | 拥有意图 | 内容重心 |
|---|---|---|
| **`/qfx-to-excel`（本页）** | `qfx to excel` + Quicken 专属问句（`open qfx file in excel`、`what opens a qfx file`） | **QFX 的身份**：Quicken 对 OFX 的方言；与 OFX / QBO 的区别；为什么 Excel 打不开；本地不上传 |
| `/ofx-to-excel`（兄弟页，不动文案） | `ofx to excel` | 银行 OFX；**拿到数据后的工作流**（对账、透视、汇总） |
| `/ofx-to-xlsx`（兄弟页，不动文案） | `ofx to xlsx` | **输出文件本身**（单表、列、兼容性） |
| `/`（首页） | `qbo to excel` | QuickBooks QBO |

**必读背景**：registry（`关键词.md`）把 `qfx to excel` 定性为**品牌衍生词**（KD 21.7，Keyword Planner 实测 **10–100/月**、竞争低）——"截流 Quicken 用户"，不是正面争的通用头部词。**本页按"补矩阵 + 接住 Quicken 用户"来做，不追求大流量。**

---

## 2. SERP 证据

抓取时间 **2026-09-26**，Google.com，query `qfx to excel`，参数 `hl=en&gl=us&num=20`，用 ego-browser（用户真实 profile，headful）。
**注意**：该 profile 装有 AITDK 插件，会往结果里注入流量徽章（已剔除）；页面出现 **AI Mode 概览块**。

| # | 站点 | URL | 页面类型 | 如何满足意图 | 备注（结构 / schema / 新旧） |
|---|---|---|---|---|---|
| 1 | financefileconverter.com | `/qfx-to-csv-converter` | 工具（专页） | 上传 .qfx → 转 CSV | 标题 "Convert QFX files to CSV in seconds"；疑似上传式 |
| 2 | ofxconverter.com | 首页 | 工具（首页） | OFX/QFX → excel/csv | **零 schema**；Filepond 上传 UI，疑似服务端 |
| — | *(AI Mode / AI Overview)* | — | AI 概览 | 直接给出"为什么 Excel 打不开 QFX"+"4 步转换" | **点名 "QFX Converter" 与 CapyParse**；"QFX Converter" 极可能就是 **qfxconverter.com**（见下行） |
| — | **qfxconverter.com** | 首页 | 工具（专页，**直接竞品**） | QFX → CSV / Excel / PDF **外加反向**（CSV→QFX、Excel→QFX）+ bulk | **浏览器本地、免费、no sign-up、works offline**（页面原文实测）；AI Mode 点名；⚠️ **本次两次抓取（num=20 / num=30）的 top-9 有机 h3 未见它**，有机位次待确认 |
| 3 | filetailored.com | `.../QFX Suite` | 工具（专页） | "Convert QFX to Excel" | 文案暗示会"上传" |
| 4 | reddit.com | `r/quicken` 帖 | 论坛 | "best quicken to Excel converter tool?" | 10+ 评论；只给商业/桌面方案 |
| 5 | excelforum.com | `excel-general/472000-...` | 论坛 | "Importing Quicken QFX files into Excel" | 只读，旧帖 |
| 6 | whiterocksoftware.com | `.../qfx-file...` | 桌面软件 | qfx viewer/converters excel,csv,pdf,xlsx | **Windows 程序**，非浏览器 |
| 7 | capyparse.com | `/ofx-to-excel-converter` | 工具（专页） | "Free OFX to Excel Converter, No Upload Needed" | **本地处理**；OFX 主题、非 QFX 专页 |
| 8 | financefileconverter.com | `/qfx-to-excel-converter` | 工具（专页） | "The fastest way to convert QFX files to Excel" | 同站第 2 页 |
| — | YouTube | FinanceFileConverter / ProperSoft | 视频 | "Convert QFX to Excel in 30 Seconds"（2025-11）；QFX2CSV（2018/2019） | video pack；引导买 Windows 软件 |

**SERP 特性**：**AI Mode / AI Overview 存在**；**PAA 5 条**；**video pack**（YouTube）；论坛结果（reddit、excelforum）；无购物/图片包。
**PAA（逐字）**：What is the best quicken to Excel converter tool? · How to convert Quicken to Excel? · **Can Excel open a Quicken file?** · **What program opens a QFX file?** · How can I convert a .qbo file to a CSV file?
**相关搜索**：Qfx to excel converter online / csv / online / online free / free / converter free。

**意图结论**：
> 搜 `qfx to excel` 的人手里是 **Quicken 的 `.qfx`**，要立刻变成能在 Excel 打开的表；同时又困惑"Excel 打不开 / 用什么程序打开 / QFX 是什么"。SERP 混着**工具页 + YouTube 教程 + 论坛**，说明工具供给不饱和、且大量人在找"怎么打开这个文件"。→ **页面必须是工具页、转换器置顶**，并正面回答 PAA 的"能不能直接开 / 用什么开 / QFX 是什么"。

---

## 3. 竞争缺口

> ⚠️ **重要更正（pi agent 复核 OpenCode 审查后）**：本页的"本地 / 不上传"**不是独有卖点**。

- **qfxconverter.com**（`https://qfxconverter.com`，**实测 200**）是**直接的 QFX 专页竞品**：`QFX → CSV / Excel / PDF` **外加反向**（CSV→QFX、Excel→QFX）、bulk、**纯浏览器本地**（页面原文："No uploads / 100% free / no sign-up / works offline"）。它也是 SERP **AI Mode 点名 的 "QFX Converter"**（极可能就是它）。
- 因此原稿的"**只有 capyparse 本地**"、"**没有免费浏览器方案**"两句**不成立，已删除**。
- 有机位次未确认：本次两次抓取的 top-9 有机 h3 里没有它（可能在第 10 位后，或主要靠 AI Mode 被引用）。如需，Phase 3 前可再抓一次确认；**不改变下面的结论**。

**仍然成立、且排名页没给的：**

1. **没人讲清 QFX ↔ OFX ↔ QBO 的关系**。QFX 是 **Quicken 对 OFX 的方言**；多数用户以为自己的格式"特殊"。→ 本页 `about` + `format` 讲清"大家族"。**这是本页最实的差异点。**
2. **论坛只给"买桌面软件"**：reddit / excelforum 的建议是 QFX2CSV（Windows 付费），不是浏览器方案。
3. **whiterocksoftware 是桌面程序**，不是在线工具。
4. **结构化数据参差**（ofxconverter 零 schema）。→ 沿用站内 `SoftwareApplication + FAQPage + BreadcrumbList`。

**本页给什么**：一步把 `.qfx` 变成 `.xlsx` + **"QFX 是什么 / 和 OFX、QBO 什么关系 / 你会拿到什么"** + 正面回答 PAA。

**结论（诚实版）**：缺口**比原稿描述得窄**——**"免费 + 本地"已被 qfxconverter.com 占据**。本页的立足点是**词簇补充（registry 定性）+ QFX 身份科普**，不是隐私独占。页面仍值得做，但**别指望靠"隐私"取胜**；优先级仍是"补矩阵 / 截流"（见 §1）。

---

## 4. 结构

正文词数：**不设硬上限**（站内格式页参考区间约 900–1100；`/ofx-to-xlsx` 实测 1085）。本页目标 **约 1000 词**。
关键词预算：**8 次**（公式见 §6）。
行文顺序沿用站内格式页模板（`ofx-converter-page.tsx`），变体块为 **XLSX 变体**（`fieldGuide` + `excelWorkflow`）。

| # | Section id | Heading（**页面语言：英文，Title Case**） | 覆盖什么 | 词（计划） | 关键词命中 |
|---|---|---|---|---|---|
| 1 | `hero` | **QFX to Excel Converter** | H1 + 副标题（Quicken 承诺）+ 转换器组件 | 30 | **2**（H1 + 副标题） |
| 2 | `howTo` | **How to Convert QFX to Excel** | intro（含兄弟页边界链接）+ 3 步 + closing | 120 | **1**（标题） |
| 3 | `about` | **What Is a QFX File?** | QFX = Quicken Financial Exchange = **Quicken 对 OFX 的方言**；里面是什么；谁导出它（`citation` → FDX OFX Work Group，见 §7） | 140 | **1**（正文） |
| 4 | `useCases` | **What You Get Once It Is a Spreadsheet** | 能立刻做的事：核对 Quicken 余额、分类、交会计、留存副本 | 100 | 0 |
| 5 | `format` | **QFX, OFX and QBO: Same Family, Different Names** | 家族图 + **为什么 Excel 打不开 QFX** + **4 个 point**（QFX≈OFX / 都是交易流不是表格 / 文本标记 vs 网格 / 转换保留什么、丢弃什么） | 170 | **1**（正文） |
| 6 | `fieldGuide` | **What Each Column in the Workbook Means** | `fieldGuide.intro`（**重写**）+ **7 行字段表**（事实沿用，**至少部分 row 描述改写**） | 110 | **1**（正文） |
| 7 | `excelWorkflow` | **Using the Workbook After You Download It** | 4 步：直接打开 → 核对类型列 → 筛选排序 → 保存/分享（**角度偏 Quicken**：与 Quicken 的 running balance 对账） | 110 | 0 |
| 8 | `faq` | **Questions About QFX Files** | **6 条**（见 §8） | 200 | **2**（分散在 2 条答案里） |
| 9 | `cta` | **Convert your QFX file to Excel** | title + subtitle + button（锚到 `#converter`） | 20 | 0 |
| | | | **合计（计划）** | **1000** | **8** |

**标题中的关键词只出现在 2 个标题里**（H1 + howTo H2），刻意如此，避免机械堆砌。

**重复内容控制（与 `/ofx-to-excel`、`/ofx-to-xlsx`）**：三页共用同一转换器，必然重叠的是**事实块**——`fieldGuide` 的 7 行 + 共享 `OutputSpecs`（约 90–150 词）。其余章节必须重写，且**重心按 §1 的边界分工**：本页讲"QFX 的身份与家族关系"，`/ofx-to-xlsx` 讲"输出文件本身"，`/ofx-to-excel` 讲"拿到数据后的工作流"。**上线后必须在 GSC 盯这三页的 query 归属**。

---

## 5. 标题族

| 元素 | 草案 | 长度 | 含关键词 |
|---|---|---|---|
| **H1** | `QFX to Excel Converter` | 22 | ✅ 精确短语 |
| **Meta title** | `QFX to Excel Converter – For Quicken Users`（**已定稿**） | **55**（含 13 字符品牌后缀） | ✅ 精确短语 |
| **Meta description** | `Use this free QFX to Excel converter to turn a Quicken .qfx statement into one clean Excel sheet in your browser. No upload, no account, and nothing to install.` | **160** | ✅ 精确短语 |

- 三者分工：H1 说"这是什么"；meta title 靠**限定词抢点击**；description 给"拿到什么 + 为什么敢点"。
- meta title **55** 落在站内区间 50–55 内；**description 160 字符，比站内 148–157 约定多 3 个字符——按站主要求（必须含 `qfx to excel` 且 ≤160）执行，本页例外。**
- **限定词必须与两个兄弟页不同**：`/ofx-to-excel` 用 `Free & Private`，`/ofx-to-xlsx` 用 `One Clean Sheet`。本页定稿 **`For Quicken Users`** —— 突出"这是 Quicken 的文件"这一本页独有差异点。
- **description（站主定稿）**：必须含字面 `qfx to excel` 且 **≤160 字符**；定稿 160 字符、含精确短语。
- ⚠️ **description 里不得写 `typed columns` / 类型化日期**：`toXlsx` 里日期是 `YYYY-MM-DD` 文本、只有金额是数字（见 §10 人工判断）。

---

## 6. 关键词计划

**密度定义（写死，写手与验收共用同一口径）**：**长度加权密度**

```
density = (命中次数 × 关键词长度) / 总词数
keyword_length(qfx to excel) = 2.5   （qfx=1，to=0.5，excel=1）
```

因此 **8 次命中 / 1000 词 = 2.0%**（不是朴素定义的 `8 ÷ 1000 = 0.8%`）；1%–3% 对应 **4–12 次**。
**分母口径**：SSR `<main>` 可见文本，剔除 `<script>`/`<style>`、共享 `OutputSpecs` 块与**导航/面包屑**，按空白分词（见 §10）。命中 = 完整短语 `qfx to excel`（大小写不敏感）。

- 预算公式：`y = x · b / c` = `1000 × 0.02 ÷ 2.5` = **8 次**
- 分布：H1 `1` · hero 副标题 `1` · howTo 标题 `1` · about 正文 `1` · format 正文 `1` · fieldGuide 正文 `1` · FAQ 答案 `2` —— **合计 8**
- **测量切片（三档）**：
  - **整页**：上述分母（≈1000 词）→ 目标 8 次、2.0%
  - **正文**（hero→excelWorkflow，≈780 词）→ 目标 6 次
  - **FAQ**（≈200 词，<300 词小样本）→ **只报命中数（2），不报密度**
- **计数工具**：content-builder 技能脚本（不在本仓库，路径固定）：
  ```bash
  node ~/.agents/skills/content-builder/scripts/density.mjs --keyword "qfx to excel" \
    --text "page=page-main.html" --text "faq=faq.html" --json
  ```
- **验收执行（写死；脚本只剥 script/style/标签，不会自己抽 `<main>`、不会删共享块）**：
  1. 抓 SSR HTML：`curl -s http://localhost:7001/qfx-to-excel > page.html`
  2. 抽分母（`<main>` 可见文本 − 面包屑 − OutputSpecs）：同 `/ofx-to-xlsx` 大纲 §6 的 node 片段（面包屑 `<nav aria-label="breadcrumb">` 在 `<main>` 内且含一次 "QFX to Excel"；OutputSpecs 以 `<h3>Output Specs</h3>` 为锚删到该 Section 的 `</section>`）
  3. FAQ 切片：同法以 FAQ `<h2>` 为锚抽取（只报命中数）
- 承载其余语义的自然变体（**不计入**）：`QFX file`、`Quicken`、`Quicken file`、`.qfx`、`bank statement`、`transaction file`、`the workbook`、`spreadsheet`
- 反堆砌：任一 section 不超过 2 次；FAQ 的 2 次分散在 2 条不同答案；useCases / excelWorkflow / cta 为 0。

---

## 7. 链接

**链接原则（站主定稿，贯穿本页）**：**按内容自然落点选链接，不按模板照搬。** 合适的位置放合适的内链/外链；不合适就不加，或换成更合适的。**不为"每个格式页都要有某条内链"而硬凑。**

**出站**：

| 目标 | 锚文本 | 位置 | 理由（自然性） |
|---|---|---|---|
| `/qbo-to-xlsx` | `QBO to XLSX` | `howTo.intro` | 沿用站内最自然的写法："如果文件其实是 QuickBooks `.qbo` 而不是 Quicken `.qfx`"——这是**换工具**的真需求，不是兄弟页互跳 |
| `/ofx-to-excel` | `OFX to Excel` | FAQ（"I have an `.ofx` file instead"） | 问题本身就问 `.ofx`，链到 OFX 页最自然；同时讲清"QFX 就是 Quicken 的叫法" |

**外链**：`about` 的 `CitedSource`（**组件要求必填**）→ **Financial Data Exchange 的 OFX Work Group 页**（`https://financialdataexchange.org/about-fdx/ofx-work-group/`，**实测 200**）。QFX 是 Quicken 对 **OFX 标准**的方言，引标准机构最贴题。**不为了"外链好看"再塞别的外链。**（注：该 URL 与 `/ofx-to-excel` 同源——因为引的就是同一个 OFX 标准；如实且已验证，比编一个没核实的 Quicken 文章链接稳。）

⚠️ **`ofx-converter-page.tsx` 无条件读取 `howTo.introLink.lead`** → 本页 **`howTo.introLink` 必填**，不能省略。

> **约束已更新（2026-09-28）**：格式页现由 `components/qbo/format-page.tsx` 按**每页自己的 `sections` 列表**渲染；任意段落可用 `introLink` / `bodyLink` 携带内链，**段落数与内链数各页自定，不必对齐兄弟页**。本页链接按内容落点自行安排。**不刻意链首页。**

**入站（爬虫怎么找到它，已实测）**：

| 来源 | 类型 | 已确认？ |
|---|---|---|
| `global-header` OFX 下拉（桌面）+ 移动端 OFX 分组 | 导航内链 | ✅ 已存在（Phase 1 已接线） |
| `site-footer` OFX 列 | 页脚内链 | ✅ 已存在（Phase 1 已接线） |
| `sitemap.xml` | 发现（非权重） | ✅ 已存在（`lastmod` 待第 3 步改成实际日期） |
| `/ofx-to-excel` 正文 | — | ❌ **本轮不加**（契约：不改线上页文案） |

**定稿：2 条爬虫可见内链，满足"非孤儿"底线。**

---

## 8. FAQ

**FAQ 6 条**（问题取自 PAA + 站内高频疑虑；`answerLink` 支持链接）：

1. **How do I convert QFX to Excel?** — 3 步简述（选/拖 `.qfx` → 浏览器解析 → 下载 `.xlsx`）。**【FAQ 内第 1 次命中】**
2. **Can Excel open a QFX file on its own?**（PAA 逐字） — 不能：QFX 是带标签的交易流（SGML/XML），不是表格；Excel 打开只会看到原始标签，需要先转换。
3. **What program opens a QFX file?**（PAA 逐字） — Quicken 本身、或能读 OFX 家族的工具；本页在浏览器里读它。
4. **Is QFX the same as OFX?** — 是的，QFX 是 **Quicken 对 OFX 的方言**；同一套交易记录，只是名字不同。**【FAQ 内第 2 次命中】**
5. **Is my QFX file uploaded anywhere?** — 不。解析与生成全在浏览器内存里完成。
6. **I have an .ofx file instead. Can I use this?** — 可以：QFX 就是 Quicken 对 OFX 的叫法，本页读 `.ofx`/`.qfx`。想看 OFX 格式的详解，用 [OFX to Excel]（`answerLink` → `/ofx-to-excel`）。

> 说明：FAQ 标题用 **`Questions About QFX Files`**（不带精确短语），避免 FAQ 段第 3 次命中违反"单段 ≤2"。
> 说明：第 6 条由 `.qbo` 改为 `.ofx`——`.qbo` 的换工具导流已放到 `howTo.intro`（§7），两处不重复，各放各的自然落点。

---

## 9. 结构化数据

沿用站内格式页约定：JSON-LD `@graph` = **`Organization` + `WebSite` + `WebPage` + `SoftwareApplication` + `FAQPage` + `BreadcrumbList`**（由 `pageGraph()` 生成；FAQ 条目自动与页面 FAQ 一一对应）。
**不输出 `HowTo`**；**不加 `aggregateRating`/`Review`/`Product`**（契约 §8）。Phase 1 已就位，本轮不改。

---

## 10. 验收标准

**机器可验：**

- [ ] **正文词数 900–1100**（口径：SSR `<main>` 可见文本，剔除 `<script>`/`<style>`、`OutputSpecs` 块与导航/面包屑）
- [ ] `qfx to excel` 命中 **8** 次；密度按长度加权 = **≈2.0%**（band 4–12 次）；FAQ 切片 <300 词，只报命中数（2）
- [ ] 关键词出现在 **H1** 与 **howTo H2**；任一 section 不超过 2 次
- [ ] meta title 含品牌后缀后 **50–55**；description **≤160**（本页定稿 160，站主授权越过站内 148–157 约定）
- [ ] FAQ 渲染出 **6 个 `[data-slot="accordion-item"]`** = JSON-LD `FAQPage` **6** 条（**不是 `<details>`**）
- [ ] `howTo.introLink` 与 FAQ `answerLink` 渲染为可点击内链，目标为站内路径
- [ ] 所有内部链接指向本站（本站只有 `en`）
- [ ] 页面有 **≥2** 条爬虫可见内链（header + footer，已实测）
- [ ] `sitemap[.]xml.ts` 的 `/qfx-to-excel` `lastmod` 改为**落地当天日期**
- [ ] `pnpm typecheck` / `pnpm build` / 全量 `pnpm test` 全绿（**注意：新增路由后先 `build` 再 `typecheck`**——`routeTree.gen.ts` 由 build 生成）
- [ ] **渲染产物核对**：preview 抓 SSR HTML，确认词数、命中、FAQ、JSON-LD、标题长度

**人工判断：**

- [ ] 读起来像人写的（无脚手架句式、段落长短不均、承认局限）
- [ ] 每条声明可在站内自证（"不上传"、7 列、单表、文件字段 → 对得上 `converter.ts`）
- [ ] 读者看完能**当场把 `.qfx` 变成 `.xlsx`**，且知道 QFX 和 OFX/QBO 的区别
- [ ] 与 `/ofx-to-excel`、`/ofx-to-xlsx` 的重复只限事实块（`fieldGuide` 7 行 + 共享 `OutputSpecs`）；其余章节无成段雷同
- [ ] **文中不出现"日期是类型化数值"这类与 `toXlsx` 不符的说法**（日期是 `YYYY-MM-DD` 文本，金额才是数字）

---

## 11. 实施清单

| # | 文件 | 动作 |
|---|---|---|
| 1 | `libs/i18n/locales/en.ts` → `formatPages.qfxToExcel` | **唯一改动**：重写 `metadata` / `hero` / `howTo` / `about` / `useCases` / `format` / `fieldGuide` / `excelWorkflow` / `faq` / `cta`（`converter` 块随身份一起顺一遍：`convert` 按钮等） |
| 2 | `apps/tanstack-app/src/routes/sitemap[.]xml.ts` **+** `routes/(root)/qfx-to-excel.tsx` | ✅ 已完成：`lastmod`（sitemap）**和** `pageGraph` 的 `datePublished` / `dateModified`（route）**一起**改为落地日 `2026-09-28`，schema 与 sitemap 一致 |
| 3 | 路由 / 组件 / header / footer / llms.txt / breadcrumbs | ✅ 已在 Phase 1 完成，**本轮不动** |
| 4 | `/ofx-to-excel`、`/ofx-to-xlsx` 文案 | ❌ **不动**（契约） |
| 5 | `docs/内容建设/关键词.md` | **登记表只读**（内容建设流程不改；数据与登记行由站主提供）；登记行**已于 2026-09-28 录入**，见 `关键词.md` §3 |
| 6 | 验收 | `pnpm build` → `pnpm typecheck` → 全量 `pnpm test`，再核对渲染产物与密度 |

---

## 12. 决策记录（已拍板）

| # | 问题 | 决定 |
|---|---|---|
| 1 | Meta title 限定词 | **`For Quicken Users`**（55 含品牌后缀，§5） |
| 2 | 内链/外链原则 | **按自然落点选，不套路**：`howTo.introLink` → `/qbo-to-xlsx`；FAQ → `/ofx-to-excel`；`about` 外链 → FDX OFX Work Group（§7） |
| 3 | Meta description | **必须含 `qfx to excel` 且 ≤160 字符**；定稿 160 字符（§5） |
| 4 | FAQ 6 条 | 照单通过；**第 6 条按链接自然性由 `.qbo` 改为 `.ofx`**（§8） |

**无剩余待决问题。** 待 pi agent 审查 + 站主 Gate 2 批准后进入 Phase 3 写文案。

> **更正记录（2026-09-26，复审后）**
> - OpenCode 复审指出 §3 的"隐私独占"结论与 **qfxconverter.com** 不符 → 已实测核实并在 §2/§3 改写（"免费+本地"非本页独有）。
> - 补：route 的 `datePublished`/`dateModified` 与 sitemap 的 `lastmod` **一起**改落地日（§11）。
> - 修正两处笔误：§11 注册表路径、§8 "命中 2"的歧义措辞。
> - `qfx to excel` 的 Keyword Planner 量（**10–100/月、竞争低**）**已由站主截图实测确认**（见 §1），不是推测。

---

## 13. Phase 3 验收报告（实测）

preview 抓 `http://localhost:7010/qfx-to-excel` 的 SSR HTML，按 §6 口径抽取 `page-editorial.html` 后计数。

| 指标 | 目标 | 实测 | 判定 |
|---|---|---|---|
| 正文词数（编辑内容口径） | 900–1100 | **1092** | ✅ |
| `qfx to excel` 命中 | 8 | **8** | ✅ |
| 密度（长度加权） | ~2.0%（band 4–12） | **1.83%**（band 5–13） | ✅ |
| 关键词在 H1 + howTo H2 | 是 | 两处都有 | ✅ |
| 单段最大命中 | ≤2 | **hero 2 / faq 2** | ✅ |
| meta title 含品牌后缀 | 50–55 | **55** | ✅ |
| meta description | ≤160 且含精确短语 | **160**、含短语 | ✅ |
| FAQ accordion item | 6 | **6** | ✅ |
| JSON-LD FAQPage | 6 条 | **6 条**（6 节点，`@id` 无悬空） | ✅ |
| `<details>` | 0 | **0** | ✅ |
| 正文内链 | `/qbo-to-xlsx`（intro）+ `/ofx-to-excel`（FAQ） | 均渲染（各 3 处，含 header/footer） | ✅ |
| 编辑内容 em dash | ≤3 | **0** | ✅ |
| "类型化日期"假声明 | 无 | **无** | ✅ |
| 渲染产物无 `undefined`/`NaN` | 是 | 是 | ✅ |
| `pnpm build` / `pnpm typecheck` / 全量 `pnpm test` | 全绿 | ✅（29 files / 251 tests） | ✅ |

**逐段命中分布**：hero 2 · howTo 1 · about 1 · useCases 0 · format 1 · fieldGuide 1 · excelWorkflow 0 · faq 2 · cta 0 = **8**。

**落地日**：**2026-09-28**（实际推送日）。`sitemap` 的 `lastmod` 与 route 的 `datePublished`/`dateModified` 均已改为 `2026-09-28`。本文档初稿曾误把 09-26 当成"今天"，已修正。

**待办**：Gate 3（提交/推送）——push 到 `main` = 生产上线；提交与推送均需站主明示同意。
