# 新页面大纲：`/ofx-to-xlsx`（文案重写）

> Status: **Phase 3 已完成；阻断项 A（日期事实错误）已按方案 1 修复（只改文案），实测验收全过（见 §13）；待 Gate 3 发布批准**
> Target keyword: **`ofx to xlsx`** — length **2.5**（`to` 作虚词计 0.5）
> Page type: **格式工具页（format/tool page）**
> Language: `en` · URL: `/ofx-to-xlsx`
> Created: 2026-09-26
>
> **页面现状**：Phase 1（建页/接线）+ Phase 2（转换功能冒烟）已完成并提交（`f746524`，未推送）。当前文案是 `/ofx-to-excel` 的近似占位。本大纲只覆盖 **Phase 3 文案重写**，实施范围仅 `libs/i18n/locales/en.ts` → `formatPages.ofxToXlsx`。

---

## 1. 定位

| 项目 | 内容 |
|---|---|
| 读者 | 手上有一个从网银/券商导出的 `.ofx`（或 `.qfx`）对账单，想拿到一个**真正的 Excel 工作簿**（.xlsx），能在 Excel、Sheets、LibreOffice 里直接打开的人 |
| 搜索意图 | 我有个 OFX 文件，要变成能用的 .xlsx。**给我工具**，顺带告诉我拿到的文件里到底是什么（列、类型、兼容性） |
| 本页交付物 | 浏览器内转换工具（不上传）+ **输出文件的格式说明**：单 sheet `Transactions`、7 列、金额是真实数字 / 日期是 `YYYY-MM-DD` 可排序文本、在哪些软件能打开 |
| Done 的定义 | 页面上线 → 被 Google 收录 → 拿到 impressions → 排名（后续观察，不在本轮验收内） |

**边界声明（与相邻页分工，避免蚕食）**：

| 页面 | 拥有的意图 | 内容重心 |
|---|---|---|
| **`/ofx-to-xlsx`（本页）** | `ofx to xlsx` | **输出文件本身**：.xlsx 是什么、单元格类型、单表结构、兼容性、与 OFX 的格式差异 |
| `/ofx-to-excel`（兄弟页，不动其文案） | `ofx to excel` | **拿到数据后的工作流**：对账、透视、汇总、交给会计；"为什么 Excel 打不开 OFX"的长解释归它 |

两页 H1/标题/meta 各不相同；本页出站链到兄弟页（锚文本 `OFX to Excel`，与自身标题不同）；兄弟页不回链（契约：不改线上页文案），其入链由 header/footer 覆盖。

---

## 2. SERP 证据

抓取时间 **2026-09-26**，Google.com，query `ofx to xlsx`，参数 `hl=en&gl=us&num=20`（Google 实际每页 9–10 条，取前 2 页），用 ego-browser（用户真实 profile，headful）。
**注意**：profile 装有 AITDK 插件（会往结果里注入流量徽章），且 `hl=en` 下仍出现中文 UI 碎片；第 1–3 名三次加载稳定，4–9 名有重排。难度/流量数据不从此处取，以站主 Keyword Planner 实测（10–100/月）与 `docs/内容建设/关键词.md` 为准。

| # | 站点 | URL | 页面类型 | 如何满足意图 | 备注（结构 / schema / 词数 / 新旧） |
|---|---|---|---|---|---|
| 1 | capyparse.com | `/ofx-to-excel-converter` | 工具（专页） | 拖文件→预览→下载 XLSX | ~1250 词；FAQ 11 问；schema 最全（FAQPage+SoftwareApplication+HowTo+Breadcrumb）；**本地处理**；新站（2025-02） |
| 2 | filetailored.com | `/tools/finance/convert/ofx-to-xlsx` | 工具（专页，唯一精确 slug） | 拖拽→选格式→下载 | ~520 词；FAQ 6 问；SoftwareApplication+Breadcrumb；文案暗示会"上传" |
| 3 | ofxconverter.com | 首页 | 工具（首页） | 上传→转 XLSX/CSV | ~470 词；**零 schema**；Filepond 上传 UI，疑似服务端 |
| 4 | learn.microsoft.com | `/answers/questions/...` | 论坛问答 | 只解释，不解决 | 2019 年帖；被 AI Overview 引用 |
| 5 | infinititecnologia.com.br | `/ofx/`（PT-BR） | 工具（非英文） | 选文件→转换 | ~390 词；FAQPage+SoftwareApplication |
| 6 | smallbusiness.chron.com | `.../convert-xls-file-ofx-file...` | 文章（**反向** XLS→OFX） | 只读步骤 | 旧文；已被 bot-wall 拦截 |
| 7 | accountingconverter.com | `/tools/ofx-to-excel` | 工具（专页） | 上传→下载 XLSX | ~1350 词；schema 全（WebApplication+SoftwareApplication+FAQPage+HowTo+Breadcrumb）；疑似服务端；新域名（2026-02） |
| 8 | github.com | `eduardokimmel/ofx_to_xlsx` | 代码仓库 | 自己跑脚本 | 单 commit，2020 年，僵尸 |
| 9 | filetailored.com | `.../excel-to-ofx` | 工具（**反向**） | 反方向 | 同 #2 模板 |
| 11 | quora.com | OFX→Excel 提问 | 论坛 | 只读 | ~6 年旧帖 |
| 15 | ofxtocsv.com | 首页（CSV，非 XLSX） | 工具（薄页） | 只能转 CSV | **全页 ~70 词**，无 H2、无 FAQ、零 schema |
| 16 | exceltool.io | `/ofx-to-excel` | 工具（专页） | 转换 | ~440 词；SoftwareApplication+Breadcrumb；**本地处理**（"parsed entirely in your browser"） |

**SERP 特性**：**AI Overview 存在**（点名推荐 CapyParse 与 FileTailored，解释 OFX 是 SGML/XML 所以 Excel 打不开，给出 4 步教程）；PAA 4 条；无图片包/视频包/购物/广告；"People also search for" 全部围绕 `ofx to xlsx online / free / converter`。

**PAA（逐字）**：How to convert OFX File to Excel? · How can I convert an ODT File to Excel? · How do I open an OFX file format? · What is an OFX File?

**意图结论**：
> 搜 `ofx to xlsx` 的人已经拿到了 `.ofx`/`.qfx` 对账单，想**立刻**在 Excel 里得到一个能用的表格——不要教程、不要安装包、不要 GitHub 脚本。最短路径是首屏工具一步转换，交回一个日期/金额都是真实类型的 `.xlsx`。→ **页面类型必须是工具页，转换器置顶**；文案要正面回答"为什么双击打不开"，并把"你会拿到什么文件"讲得比竞品具体（列、类型、兼容性）。

---

## 3. 竞争缺口

**排名页没给的东西：**

1. **没人展示输出本身**。没有一页渲染示例表格或字段类型；字段只在正文里一笔带过（CapyParse 提 4 个字段，ExcelTool 提 7 个）。——本页用 `fieldGuide` 7 列表 + `about` 讲单元格类型，正面补上。
2. **格式细节被略过**。只有 accountingconverter 明确说支持 OFX 1.x（SGML）+ 2.x（XML）；`.xlsx` 本身是什么（OOXML、类型化单元格）无人解释。——本页 `about` + `format` 专讲。
3. **一半结果是死重**：2019–2020 的仓库、2019 的论坛帖、6–7 年前的 YouTube、被墙的 Chron 文章、70 词的工具页。——新鲜度与完成度都容易超过。
4. **银行数据隐私供给不足**：只有 CapyParse 与 ExcelTool 明确说本地处理；ofxconverter.com / accountingconverter / ofxtocsv.com 都是上传式或含糊其辞。——本页沿用站内"文件不出浏览器"的真实承诺。
5. **结构化数据参差**：三家零 schema。——本页沿用站内 `SoftwareApplication + FAQPage + BreadcrumbList`（契约禁止 HowTo）。

**本页给什么**：可用的本地转换 + **"你拿到的 .xlsx 到底是什么"**（单表、7 列、金额为真实数字、日期为可排序 ISO 文本）+ 兼容性说明（Excel/Sheets/LibreOffice/Numbers）+ 与兄弟页的清晰分工。

**缺口成立，页面值得做。**

---

## 4. 结构

正文词数：**不设硬上限**（站内格式页参考区间约 900–1100；兄弟页实测 1034）。本页目标 **约 1000 词**。
关键词预算：**8 次**（公式见 §6）。
行文顺序沿用站内格式页模板（`ofx-converter-page.tsx`），变体块为 **XLSX 变体**（`fieldGuide` + `excelWorkflow`）。

| # | Section id | Heading（**页面语言：英文，Title Case**） | 覆盖什么 | 词（计划） | 关键词命中 |
|---|---|---|---|---|---|
| 1 | `hero` | **OFX to XLSX Converter** | H1 + 副标题（格式承诺）+ 转换器组件 | 30 | **2**（H1 + 副标题） |
| 2 | `howTo` | **How to Convert OFX to XLSX** | intro（含兄弟页边界链接）+ 3 步 + closing | 120 | **1**（标题） |
| 3 | `about` | **What Is an XLSX File?** | 输出格式：OOXML/ZIP、自 Excel 2007 起的默认格式、类型化单元格；本工具产出单表 7 列 | 140 | **1**（正文） |
| 4 | `useCases` | **Where the XLSX File Opens** | 兼容性：Excel / Google Sheets / LibreOffice Calc / Numbers、会计交付、记账工具导入、留存副本 | 100 | 0 |
| 5 | `format` | **OFX and XLSX Are Different Kinds of File** | 格式对照 + 为什么双击打不开（短版）+ **4 个 point**（层级 vs 网格 / SGML vs OOXML / **数字 vs 文本**：金额为数字、日期为可排序文本 / **转换丢掉什么**：只保留 7 个字段，表头、余额、券商持仓等均不进入工作簿——照实写并对齐 `converter.ts` 行为） | 170 | **1**（正文） |
| 6 | `fieldGuide` | **What Each Column in the Workbook Means** | `fieldGuide.intro`（**重写**）+ **7 行字段表**（事实沿用，**至少部分 row 描述改写**，避免与兄弟页逐字相同） | 110 | **1**（正文） |
| 7 | `excelWorkflow` | **Using the Workbook After You Download It** | 4 步：直接打开（无导入向导）→ 核对两列类型 → 筛选排序 → 保存/分享 | 110 | 0 |
| 8 | `faq` | **Questions About OFX Files**（原计划 `Questions About OFX to XLSX`；实测该标题会让 FAQ 命中变 3 次、违反 ≤2 规则，故改为不带短语的标题） | **6 条**（见 §8） | 200 | **2**（分散在 2 条答案里） |
| 9 | `cta` | **Convert your OFX file to XLSX** | title + subtitle + button（锚到 `#converter`） | 20 | 0 |
| | | | **合计（计划）** | **1000** | **8** |

**标题中的关键词只出现在 2 个标题里**（H1 + howTo H2），占全部标题的少数——刻意如此，避免"每个标题都塞关键词"的机器味。

**重复内容控制（与 `/ofx-to-excel`）**：两页唯一的必然重叠是事实块——`fieldGuide` 的 7 行 + 两页共享、完全一致的 `OutputSpecs`（约 90–150 词）。其余章节（`about` / `format` / `useCases` / `excelWorkflow` / FAQ）必须重写；`fieldGuide.intro` 重写、部分 row 描述改写；FAQ 与兄弟页重合的 3 条（打不开 / 是否上传 / `.qbo`）换角度。**差异是"缓解"不是"消除"**——上线后在 GSC 盯蚕食，必要时合并。

---

## 5. 标题族

| 元素 | 草案 | 长度 | 含关键词 |
|---|---|---|---|
| **H1** | `OFX to XLSX Converter` | 22 | ✅ 精确短语 |
| **Meta title** | `OFX to XLSX Converter – One Clean Sheet`（**定稿**，见 §12 决策 1/5） | **52**（含 13 字符品牌后缀） | ✅ 精确短语 |
| **Meta description** | `Convert a bank .ofx statement into a real .xlsx workbook: one clean sheet, sortable dates, actual numbers. Free, and the file never leaves your browser.` | **152** | — |

- 三者分工：H1 说明"这是什么"；meta title 在结果列表里靠**限定词抢点击**；description 给"拿到什么 + 为什么敢点"。
- 均在站内实测区间内（meta title 50–55、description 148–157）。
- **限定词必须与兄弟页不同**：`/ofx-to-excel` 用的是 `Free & Private`。本页定稿 `One Clean Sheet`（原 `Numbers, Not Text` 因"日期是类型化数值"不成立而作废，见 §12 决策 5）。

---

## 6. 关键词计划

**密度定义（写死，写手与验收共用同一口径）**：**长度加权密度**

```
density = (命中次数 × 关键词长度) / 总词数
keyword_length(ofx to xlsx) = 2.5   （ofx=1，to=0.5，xlsx=1）
```

因此 **8 次命中 / 1000 词 = 2.0%**（不是朴素定义的 `8 ÷ 1000 = 0.8%`）；1%–3% 对应 **4–12 次**。
**分母口径**：SSR `<main>` 可见文本，剔除 `<script>`/`<style>`、共享 `OutputSpecs` 块与**导航/面包屑**，按空白分词（见 §10）。命中 = 完整短语 `ofx to xlsx`（大小写不敏感）。
**计数范围**：导航与面包屑是 chrome、不是编辑内容，**不计入密度与逐段命中**；"含面包屑"的整页口径仅作透明性记录（见 §13），不作为判定依据。

- 预算公式：`y = x · b / c` = `1000 × 0.02 ÷ 2.5` = **8 次**
- 分布：H1 `1` · hero 副标题 `1` · howTo 标题 `1` · about 正文 `1` · format 正文 `1` · fieldGuide 正文 `1` · FAQ 答案 `2` —— **合计 8**
- **测量切片（三档）**：
  - **整页**：上述分母（≈1000 词）→ 目标 8 次、2.0%
  - **正文**（hero→excelWorkflow，≈780 词）→ 目标 6 次
  - **FAQ**（≈200 词，<300 词小样本）→ **只报命中数（2），不报密度**（技能规定：小切片密度无意义）
- **计数工具**：content-builder 技能自带脚本（不在本仓库，路径固定）：
  ```bash
  node ~/.agents/skills/content-builder/scripts/density.mjs --keyword "ofx to xlsx" \
    --text "page=page-main.html" --text "faq=faq.html" --json
  ```
- **验收执行（写死；脚本只剥 `script`/`style`/标签，不会自己抽 `<main>`、不会删共享块，必须先抽分母再喂）**：
  1. 抓 SSR HTML：`curl -s http://localhost:7001/ofx-to-xlsx > page.html`
  2. 抽分母（`<main>` 可见文本 − 面包屑 − OutputSpecs）：
     ```bash
     node -e '
     const fs = require("fs");
     let h = fs.readFileSync("page.html", "utf8");
     h = h.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
     h = h.replace(/<nav[^>]*aria-label="breadcrumb"[\s\S]*?<\/nav>/, "");
     h = h.replace(/<h3[^>]*>Output Specs<\/h3>[\s\S]*?<\/section>/, "");
     fs.writeFileSync("page-main.html", h);
     '
     ```
     > 面包屑是 `<nav aria-label="breadcrumb">`（`libs/react-shared/ui/breadcrumb.tsx`），**位于 `<main>` 内且含一次 "OFX to XLSX"**，不剔除会虚增命中；OutputSpecs 无独立包裹（`content-blocks.tsx` 里它是 fieldGuide `<Section>` 的最后一个子节点），以 `<h3>Output Specs</h3>` 为锚删到该 Section 的 `</section>`。
  3. FAQ 切片：同法以 FAQ `<h2>` 为锚抽取（只报命中数，不报密度）。
- 手动兜底（脚本不可用时）：对 `page-main.html` 剔除标签后的纯文本以 `/(ofx to xlsx)/gi` 计数，按上面的定义算。
- 承载其余语义的自然变体（**不计入**）：`OFX file`、`bank statement`、`OFX statement`、`.ofx`、`.qfx`、`the workbook`、`spreadsheet`、`typed values`、`Transactions sheet`
- 反堆砌：任一 section 不超过 2 次；FAQ 的 2 次分散在 2 条不同答案；useCases / excelWorkflow / cta 为 0。

---

## 7. 链接

**出站（渲染能力说明）**：`howTo.introLink` 与 FAQ `answerLink` 支持内嵌链接；`about` / `format` 的正文是纯字符串，不能内嵌。

| 目标 | 锚文本 | 位置 |
|---|---|---|
| `/ofx-to-excel` | `OFX to Excel` | `howTo.intro`（边界链接："想先看拿到数据后的工作流？"） |
| `/qbo-to-xlsx` | `QBO to XLSX` | FAQ 第 6 条（`.qbo` 文件） |

> **约束已更新（2026-09-28）**：格式页现由 `format-page.tsx` 按**每页自己的 `sections` 列表**渲染；任意段落可用 `introLink` / `bodyLink` 携带内链，**段落数与内链数各页自定，不必对齐兄弟页**。**刻意不回链到首页。**

**入站（爬虫怎么找到它，已实测）**：

| 来源 | 类型 | 已确认？ |
|---|---|---|
| `global-header` OFX 下拉（SSR 输出含 `href="/ofx-to-xlsx"`） | 导航内链 | ✅ 已存在（Phase 1 已接线） |
| `site-footer` OFX 列（SSR 输出含链接） | 页脚内链 | ✅ 已存在（Phase 1 已接线） |
| `sitemap.xml` | 发现（非权重） | ✅ 已存在（`lastmod: 2026-09-26`） |
| `/ofx-to-excel` 正文 | — | ❌ **本轮不加**（契约：不改线上页文案） |

**定稿：2 条爬虫可见内链，满足"非孤儿"底线。**

---

## 8. FAQ

**FAQ 6 条**（问题取自 PAA + 站内高频疑虑；`answerLink` 支持链接）：

1. **How do I convert OFX to XLSX?** — 3 步简述（选/拖文件 → 浏览器解析 → 下载 .xlsx）。**【关键词命中 1】**
2. **Why won't my OFX file open in Excel directly?** — **换角度**：OFX 是银行导出的交易流（SGML/XML 标记，不是表格），Excel 打开只会看到原始标签；本页的转换就是把交易列表展平成表格列。**顺带一句"OFX 是什么"**（PAA 有 "What is an OFX File?"，本页 `about` 讲的是 XLSX，别完全留白）；不重复兄弟页的 SGML 历史解释。
3. **Is OFX to XLSX different from OFX to Excel?** — 同一件事的两种说法；本页讲输出文件本身，[兄弟页] 讲拿到数据后的工作流。**【关键词命中 2】**（答案以文字提及兄弟页，链接已在 `howTo` 给出，避免同一锚文本堆叠）
4. **Are the amounts in the workbook real numbers, or text?** — 金额是真实数字（可 SUM、排序、图表）；**日期是 `YYYY-MM-DD` 文本**，排序正确但不是 Excel 日期值（阻断项 A 修复后的诚实口径）。
5. **Is my bank statement uploaded anywhere?** — **换角度**：不。工作簿是在浏览器内存里从你选的文件拼出来的，没有任何字节发往服务器；关掉标签页即消失。
6. **I have a .qbo file instead. Can I use this?** — **换角度**：不能——`.qbo` 是 QuickBooks 的方言，本页只读 `.ofx`/`.qfx`。用 [QBO to XLSX]（`answerLink` → `/qbo-to-xlsx`），它专收 `.qbo`。

---

## 9. 结构化数据

沿用站内格式页约定：JSON-LD `@graph` = **`Organization` + `SoftwareApplication` + `FAQPage` + `BreadcrumbList`**（由 `pageGraph()` 生成，FAQ 条目自动与页面 FAQ 一一对应）。
**不输出 `HowTo` schema**：契约明令禁止（与站内其他页一致）。

---

## 10. 验收标准

**机器可验：**

- [ ] **正文词数 900–1100**（口径：SSR `<main>` 可见文本，剔除 `<script>`/`<style>`、**面包屑**与共享 `OutputSpecs` 块，按空白分词；抽取命令见 §6）
- [ ] `ofx to xlsx` 命中 **8** 次；密度按**长度加权定义** = `8 × 2.5 ÷ 总词数` ≈ **2.0%**（区间 4–12 次）；FAQ 切片 <300 词，只报命中数（2）
- [ ] 关键词出现在 **H1** 与 **howTo H2**；任一 section 不超过 2 次
- [ ] meta title 含品牌后缀后 **52** 字符（区间 50–55）；description **152**（区间 148–157）
- [ ] 编辑内容 em dash ≤3（AI 写作特征；实测 **0**，共享错误文案里的 1 个不计）
- [ ] FAQ 渲染出 **6 个 `[data-slot="accordion-item"]`** = JSON-LD `FAQPage` **6** 条（**不是 `<details>`**：组件用 Radix Accordion，见 `libs/react-shared/ui/accordion.tsx:18`）
- [ ] 所有内部链接指向本站（本站只有 `en`，无跨语言问题）
- [ ] 页面有 **≥2** 条爬虫可见内链（header + footer，已实测）
- [ ] `pnpm typecheck` / `pnpm build` / 全量 `pnpm test` 全绿
- [ ] **渲染产物核对**：preview 抓 SSR HTML，用 §6 的 density 脚本（或手动兜底）出数，并核对 FAQ / JSON-LD / 标题长度

**人工判断：**

- [ ] 读起来像人写的（无脚手架句式、段落长短不均、承认局限）
- [ ] 每条声明可在站内自证（"不上传"、7 列、金额为数字 → 对得上 `converter.ts` / `outputSpecs`）；`.xlsx` 格式声明有外链来源（Microsoft）
- [ ] 读者看完能**当场把 OFX 变成 .xlsx**，且知道拿到的文件里是什么
- [ ] 与 `/ofx-to-excel` 的重复只限事实块（`fieldGuide` 7 行 + 共享 `OutputSpecs`）；`about` / `format` / `useCases` / `excelWorkflow` / FAQ 无成段雷同，FAQ 三条已换角度

---

## 11. 实施清单

| # | 文件 | 动作 |
|---|---|---|
| 1 | `libs/i18n/locales/en.ts` → `formatPages.ofxToXlsx` | **唯一改动**：重写 `metadata` / `hero` / `howTo` / `about`（含 citation）/ `useCases` / `format` / `fieldGuide` / `excelWorkflow` / `faq` / `cta` |
| 2 | 路由 / 组件 / header / footer / sitemap / llms.txt | ✅ 已在 Phase 1 完成，**本轮不动** |
| 3 | `/ofx-to-excel` 文案 | ❌ **不动**（契约） |
| 4 | `docs/内容建设/关键词.md` | **登记表只读**（内容建设流程不改；数据与登记行由站主提供）；登记行**已于 2026-09-28 录入**，见 `关键词.md` §3 |
| 5 | 验收 | `pnpm typecheck` → `pnpm build` → 全量 `pnpm test`，再核对渲染产物与密度 |

---

## 12. 待决问题 → 决策记录（已全部拍板）

| # | 问题 | 决定 | 影响 |
|---|---|---|---|
| 1 | Meta title 限定词 | ~~B：`Numbers, Not Text`~~ → **`OFX to XLSX Converter – One Clean Sheet`**（52 含品牌后缀） | 原 B 建立在"日期是类型化数值"的错误事实上（见决策 5），改为描述真实产出：单 sheet、值干净 |
| 2 | `about` 章节重心 | **写成 "What Is an XLSX File?"**（输出格式）；citation 用 Microsoft 文件格式页：`https://support.microsoft.com/en-us/excel/file-formats-that-are-supported-in-excel`（旧 URL 301 至此，实测 200），逐字引文（定义句，不含格式标签 `.xlsx`）：**"The default XML-based file format for Excel 2010 and Excel 2007."** | `about` 与兄弟页的 "What Is an OFX File?" 形成清晰分工 |
| 3 | FAQ 6 条（§8） | **照单通过** | 按 §8 写 |
| 4 | `useCases` / `excelWorkflow` 方向 | **认可**（兼容性 / 下载后四步） | 按 §4 写 |

| 5 | **阻断项 A**（日期非类型化数值） | **方案 1：只改文案**——日期表述改为 `YYYY-MM-DD text that sorts`；金额保留 real numbers；meta title/description/FAQ #4 同步 | 不动 `toXlsx` 与其余 4 个格式页。实测证据（`sheet1.xml`）：`Date` = `t="inlineStr"`，`Amount` = `<v>-12.5</v>` |
| 6 | 密度计数范围（问题 B） | **导航/面包屑不计入**密度与逐段命中；"含面包屑"口径仅作记录 | §6/§13 已写明，数字可复现 |
| 7 | em dash 过量（问题 C） | 编辑内容压到 **0**（站内兄弟页 5） | 共享错误文案 `noTransactionsInvestment` 保留 1 个，不属页面正文 |

无剩余待决问题。**待 pi agent 复审 + 站主 Gate 3 发布批准。**

---

## 13. Phase 3 验收报告（实测，阻断项修复后重测）

preview 抓 `http://localhost:7001/ofx-to-xlsx` 的 SSR HTML，按 §6 口径抽取 `page-editorial.html` 后计数（density 脚本官方口径）。

| 指标 | 目标 | 实测 | 判定 |
|---|---|---|---|
| 正文词数（编辑内容口径） | 900–1100 | **1085** | ✅ |
| `ofx to xlsx` 命中 | 8 | **8** | ✅ |
| 密度（长度加权） | 2.0%（1%–3%） | **1.84%**（band 5–13） | ✅ |
| 关键词在 H1 + howTo H2 | 是 | 两处都有 | ✅ |
| 单段最大命中 | ≤2 | **hero 2 / faq 2** | ✅ |
| meta title 含品牌后缀 | 50–55 | **52**（`One Clean Sheet`） | ✅ |
| meta description | 148–157 | **152** | ✅ |
| FAQ accordion item | 6 | **6** | ✅ |
| JSON-LD FAQPage | 6 条 | **6 条**（Organization + SoftwareApplication + FAQPage + BreadcrumbList，无 HowTo） | ✅ |
| `<details>` | 0（组件用 Radix Accordion） | **0** | ✅ |
| 正文内链 | `/ofx-to-excel` + `/qbo-to-xlsx` | 均渲染（href 各 3 处，含 header/footer） | ✅ |
| 渲染产物无 `undefined`/`NaN`/`[object Object]` | 是 | 是 | ✅ |
| 编辑内容 em dash | ≤3 | **0** | ✅ |
| `pnpm typecheck` / `pnpm build` / 全量 `pnpm test` | 全绿 | ✅（28 files / 246 tests） | ✅ |

**含面包屑口径（仅记录，不判定）**：1089 词 / 9 次命中 / 2.07%——差值即面包屑里的 "OFX to XLSX"，按 §6 的计数范围说明剔除。

**逐段命中分布**：hero 2 · howTo 1 · about 1 · useCases 0 · format 1 · fieldGuide 1 · excelWorkflow 0 · faq 2 · cta 0 = **8**。

**事实修正记录（阻断项 A，方案 1）**：`toXlsx` 实测 `Date` = `t="inlineStr"`（文本）、`Amount` = `<v>`（数字）。文案中所有"日期是类型化数值"表述已清除（meta title/description、hero、about、format point、fieldGuide、excelWorkflow、FAQ #4），改为"金额是真实数字；日期是 `YYYY-MM-DD` 文本，排序正确但不是 Excel 日期值"。转换器代码与其余 4 个格式页未动。

**与计划的偏离（1 处）**：FAQ 标题从 `Questions About OFX to XLSX` 改为 `Questions About OFX Files`——计划标题会产生第 3 次 FAQ 命中并违反"单段 ≤2"，故去掉短语。

**待办**：Gate 3（提交/推送）——push 到 `main` = 生产上线；提交与推送均需站主明示同意。
