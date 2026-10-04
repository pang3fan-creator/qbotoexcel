# `/qbo-to-pdf` 内容大纲（Gate 2 待批）

> 创建：2026-10-04。前置调研（关键词 ✓ SERP ✓ 竞品功能实测 ✓ 引擎事实 ✓）已备齐下方各节。
> 三步流程：**本文档（大纲）→ PDF 写出器（引擎）→ 页面 + 文案**。
> 本页尚不存在：无 route、无 copy、无引擎能力 —— 一切从零。

---

## 1. 关键词与定位

| 项 | 值 |
| --- | --- |
| 主词 | `qbo to pdf` |
| 美国口径 | **500/月**（`关键词.md` §9；2026-10-01 站主 Planner，美国 / 2025-09→2026-08 均值）|
| 全位置口径 | 500/月 |
| 家族同级 | `qfx to pdf` 500 ✓ `qif to pdf` 500 ✓ `ofx to pdf` **仅 50 ✗（放弃）** |
| 本页补齐的行 | `/` 主词 QBO 家族：excel ✓ / csv ✓ / xlsx ✓ / **pdf ✗ → 本页补上** |
| 定位（本页的人格） | **「一份能读能印能存档的副本 —— 不是一张能算的表」**。PDF 没有单元格、排序不了、求和不了 ✗；要算的人被指去 `/qbo-to-csv` / `/qbo-to-xlsx` ✓。 |

**为什么先做这一页而不是 `qfx/qif to pdf`**：三词同为美国口径 500 ✓ —— 但 `/qbo-to-pdf` 与首页同族（首页吃 `qbo to excel` ✓）**内链最顺**，且 QBO 行只差这一格 ✓。另外两个词等引擎就绪后补页即可（成本低 ✓ 已列入 `待办清单.md`）。

---

## 2. SERP 证据（全部 2026-10-04 前后用真浏览器实测）

### 2.1 `qbo to pdf`（主词）

- **About 87 results** ✓（本家族正常词盘 80–130 ✓）
- **AI Overview** 该词出现 ✓，点名 FinanceFileConverter（"QBO to PDF statement converter"）与桌面工具 ✓
- 自然结果前排：

| 排名 | 谁 | 实测数据（AITDK） | 页面 |
| --- | --- | --- | --- |
| 1 | **FileTailored** | 132.97K 访问/月 · 停留 00:00:28 · **2025-05-24 建** | 专属页 `/tools/finance/convert/qbo-to-pdf` ✓ |
| 2 | **FinanceFileConverter** | 56.71K 访问/月 · 停留 00:00:53 · **2025-10-04 建** | 专属页 `/qbo-to-pdf-converter` ✓ |
| 3 | Intuit 社区帖子 | 12.15M（QuickBooks 论坛 ✓）| "qbo file downloads as pdf" —— **客服意图混入** ✗ |

其余：DocuClipper（`pdf to qbo`，65.96K，2019 建）在榜内 ✓（反向方向 ✗）。

### 2.2 `qfx to pdf` / `qif to pdf`（同族，交叉印证）

| 词 | 结果数 | 前排 |
| --- | --- | --- |
| `qfx to pdf` | 93 | FinanceFileConverter ✓ FileTailored ✓ Microsoft Store 桌面应用（53.53M 站 ✓）；AI Overview 点名 "Statement Extract"（实为 **PDF→Excel 反向工具** ✗ 说明 AI 摘要在混家谱 ✗）|
| `qif to pdf` | 87 | FinanceFileConverter ✓ CoolUtils（1.31M ✓）Microsoft Store ✓ |
| `ofx to pdf` | 86 | **CoolUtils 1.31M 第 1 ✗** + reaConverter 227K ✗ —— 双巨无霸 ✓（这就是它放弃的第二条理由 ✓）|

### 2.3 意图分裂（本页必须避开的坑）

AI Overview 的推荐语里混着两类非转换意图 ✗：①"我的 QBO 文件**下载下来变成** PDF"（客服问题 ✓）；②"从 PDF 对账单转成 QBO"（反向 ✓）。本页从头到尾只做 **QBO → PDF 一个方向** ✓。

### 2.4 竞品功能实测（从产品文案与 FAQ 原话扒出 ✓）

| 能力 | FileTailored | FinanceFileConverter | 本页怎么办 |
| --- | --- | --- | --- |
| 转换位置 | "performed locally… never transmitted"（FAQ 原话 ✓）| "converted in your browser and never stored"（自述 ✓ 但它拒收我方探测文件 ✗ 差异化存疑 ✗）| 本地转换 ✓（照实说 ✓ 但**不用它当主打** ✗ 两家都喊过了 ✗）|
| 账户/余额 | 未提 | **期初 + 期末 + 每行 running balance（自己算的 ✓）** | **跟进** ✓ 引擎扩展读 `LEDGERBAL` ✓（见 §3.4）|
| 币种 | 未提 | 读 `CURDEF` | 表头透传 ✓ 或列名旁注 ✓（写文案时定 ✓）|
| 批量 | 10 文件/会话 · **逐个单独 PDF** | 批量 · 可**合并成一份** | 单文件（与全站一致 ✓ 不虚张 ✗）|
| 限额 | "No file size or transaction limits. 50 或 5,000 笔，免费" ✓ | 有 pricing 门 ✓ | 免费 ✓ 无额度 ✓（照实 ✓ 不点名对手 ✗）|
| 年轻度 | 2025-05 | 2025-10 | —— 两家都是新站 ✓ 说明这个市场**刚被打开** ✓ |

---

## 3. 引擎事实（逐条对代码核实过 ✓ 才允许写进正文）

### 3.1 现状：没有任何 PDF 能力

- 写出器只有三个：`toCsv` / `toXlsx`（`lib/qbo/converter.ts`）/ `toQif`（`lib/qbo/qif.ts`）✗
- `toXlsx` 连 **ZIP 容器都手拼**（`[Content_Types].xml`、`_rels/.rels` 等字节数组 ✓）→ **手写 PDF 与本仓风格一致 ✓ 零依赖 ✓**

### 3.2 数据形状

- `QboTransaction` = `date/type/amount(number|string)/name/memo/category?(仅 QIF)/transactionId/account`
- `DEFAULT_HEADERS` = 7 列 ✓（statement 方向无 category ✓）
- `HEADER_LABELS`（人话表头 ✓）：Date/Type/Amount/Name/Memo/Transaction ID/Account —— PDF 直接复用 ✓
- 日期：`normalizeDate` → **`YYYY-MM-DD` 文本** ✓；金额：`parseAmount` 给数字或原文本 ✓

### 3.3 `parseStatementFile` 不丢行（已核 ✓）

纯 map ✓ 每个 `<STMTTRN>` 都成一行 ✓（`content-profile.md` §9 三分法 ✓）→ PDF 页可以说「**每行一笔** ✓」✓

### 3.4 余额：现在根本没解析 —— 方案已定（A：新函数 + 可选字段）

**OpenCode 复审后修订（2026-10-04）**：一审稿写的「`parseStatementFile` 增益式扩展、多返回字段」在签名上不成立
（它返回 `QboTransaction[]`；app 源码 4 处 + 测试 23 处把它当数组用 ✗）—— 一审写法作废 ✓ 对方推荐的 A 方案正确，
且仓里本就有对象返回的先例（`parseQif : QifParseResult` 返回 `{transactions, investment}` ✓）。最终采纳 A，细化如下：

1. `parseStatementFile` **一个字符不动** ✓（26 处调用方零改动 ✓）
2. 新增 `parseStatementMeta(source: string): StatementMeta`（同文件 ✓）：读 `CURDEF` / `LEDGERBAL><BALAMT` / `DTSTART` / `DTEND`，
   四个字段全部可选 ✓ —— 文件没给就缺省 ✓ 不猜 ✓（与 `parseQif` 同一模式 ✓）
3. `ConversionResult` 增加可选字段 `meta?: StatementMeta` —— 纯类型级改动 ✓：`defaultParse` 不设它 ✓ 既有页面运行时零变化 ✓ 测试零改动 ✓
4. **PDF 页路由传自己的 `parse` prop**（本仓本来就允许每页传 ✓）：内部复用与 defaultParse 相同的组合，再附上 meta ✓
   —— meta 坐着现有链条进组件 ✓ **QboConverter 无需新增 prop** ✓
- [ ] **接线后：14 个已收录页面的 `<main>` 逐字节不变**（`PAGE_PATHS` 13 项 + 首页 ✓ 基线 = 渲染上一提交 ✓）+ `sitemap.xml` / `llms.txt` **允许且只允许** +1 行（新页自己的登记 ✓）—— 这两条清单的ChCh变化是预期结果，不算改动
6. 期初 = 期末 − Σ(数值金额) ✓ 纯计算 ✓ 不编造 ✓；余额列金额读不出数字 → 显示原文本 ✓ 文件没给余额就不显示余额行 ✗

### 3.5 写出器规格（第 2 步的实施蓝图）

| 项 | 决定 | 依据 |
| --- | --- | --- |
| 纸 | **Letter（612×792pt）** | 需求是美国口径 ✓（调研无法从竞品拿到此项 ✗ 站主知情 ✓ 可随时翻案 ✓ 值 2 个数字 ✓）|
| 字体 | 基础 CJK 外字体：Helvetica + Helvetica-Bold（base-14 ✓ 不嵌入 ✓）| 不嵌字体 = 不带二进制大文件 ✗ |
| 编码 | **WinAnsiEncoding**（Latin-1 全保 ✓）| 探测实验证实：CP1252 的 QBO 装不下中文 ✗（真实文件少见 ✓）é/ü/ñ 能活 ✓ |
| 非 Latin-1 字符 | **替换**（如 `中文户名` → `?`…策略：去音译尽可能保留 ✓） + **页面如实说明** | 竞品装作没这回事 ✗ 我们说真话 ✓（这是本页人格的一部分 ✓）|
| 内容流 | **不压缩** | 可验证性 ✓：字节里直接断言文本 ✓ |
| 抬头 | 账户 + 期间（`DTSTART/DTEND` ✓）+ 笔数 + 期末余额（有才显示 ✓）| FFC 印证的需求 ✓ 全部来自文件本身 ✓ 不编造 ✓ |
| 行序 | **按日期重排（旧→新 ✓）**，同日保持文件序 | running balance 的唯一合理顺序 ✓ 称"chronological"✓ 页面写明 ✓ |
| 余额列 | **Running balance**（`toNumericAmount` 复用 ✓）；金额读不出数字 → 显示原文本 ✓ | 与 XLSX/CSV 诚实观一致 ✓ |
| 分页 | 行满换页 ✓ + 每页可读的 "Page X of Y" ✓ | —— |
| 转义/宽度 | `\``(`\``\``)` 转义 ✓ 列宽预算 ✓ 超宽折行 ✓ | 实施细节 ✓ 测试覆盖 ✓ |

---

## 4. 结构（本页自己的组合 —— 长度和块数由本页话题决定，写作时落定 ✓）

候选块（`FormatPage` 已支持的语汇 ✓）：`howTo` / `about` / `format` / `fieldGuide` / `useCases` / `troubleshooting` / `faq`。

- 必须承担的**页面独有论点**：① PDF 与 CSV/XLSX 的本质差别（能读 vs 能算）② 字符替换的诚实说明 ③ 余额/期间从哪来（`LEDGERBAL` ✓）④ 行序重排。
- **不锁块数、不锁长度** ✗（content-profile §7：长度由话题决定 ✓ 不抄兄弟页 ✓）。

---

## 5. 标题家族（全部待文案阶段定稿 ✓ 测试会逼长度 ✓）

- **H1**：`QBO to PDF Converter`（与 title 主词一致 ✓ 站主既有规矩 ✓）
- **title 尾巴候选**（产物属性 ✓ 不是站点属性 ✓；主词+` – `+` | QBOtoExcel` 已占 36 字 → 尾巴 ≤24 字 ✓ 贴近 60 ✓）：
  1. `Rows Ready to Print`（55 字 ✓）
  2. `Print It or File It`（55 字 ✓）
- **description 草案**（≤160 且贴近 ✓，文案阶段定稿）：倾向覆盖「statement、printable、local、balance」语汇 ✓

---

## 6. 关键词计划

- 主词：`qbo to pdf`（美国 500 ✓ 全位置 500 ✓ —— **双口径同档** ✓ 见 `关键词.md` §9）
- 次词候选（**未量 ✗ 不许在文案里写任何数字**）：`qbo file to pdf` / `convert qbo to pdf` / `qbo to pdf converter` —— 下次跑 Planner 顺带补 ✓

---

## 7. 链接（写作决定 ✓ 不是模板 ✓ 只记已有约束）

- 内链：正文把"要算的人"指去 `/qbo-to-csv`（枚举版 ✓）、`/qbo-to-xlsx`（真数字列 ✓）—— 位置在正文的哪些句子，文案时按"读者下一问"落 ✓
- 外链（权威引用，1–2 条 ✓）：**PDF Association / ISO 32000-1** —— 用于"PDF 是什么"的事实句 ✓ **不能复用任何兄弟页的引用句** ✗（RFC 4180 两句已被占 ✗ FDX 已被占 ✗）✓ 必须可达 + 真说这件事 ✓
  - 可达性已实测（2026-10-04，真浏览器 ✓）：`pdfa.org/what-is-pdf/` 与 `iso.org/standard/51502.html` 都可达 ✓ —— **文案阶段仍要核对具体句子** ✓ 引用句落定前重读正文 ✓

---

## 8. FAQ 候选（每条都要能被代码或文件事实复核 ✓ 定稿时挑 5–7 条 ✗ 不是全收 ✓）

1. Is my QBO file uploaded anywhere?（本地转换 ✓ 照实说 ✓ **不当主打** ✗）
2. Can I sort or total inside the PDF?（**不能** ✓ —— 指去 CSV/XLSX ✓ 本页人格句 ✓）
3. What characters survive into the PDF?（Latin-1 ✓ 其余替换 ✓ 诚实 ✓）
4. Where do the balances and the date range come from?（`LEDGERBAL/DTSTART/DTEND` ✓ 有才显示 ✓）
5. Why are rows in chronological order?（running balance 的需要 ✓ 文件顺序是反的 ✗ 说明 ✓）
6. What does the PDF look like? / columns?（7 列 + balance ✓）
7. ~~Why did QuickBooks export a PDF instead of a QBO file?~~（**暂缓** ✗ Intuit 的行为没核实 ✗ 见 §12 开放问题 ✓）

---

## 9. 结构化数据

SoftwareApplication + FAQPage + Breadcrumb（全站既有模式 ✓）✓ `datePublished` = 上线日 ✓（sitemap lastmod 同步 ✓）

---

## 10. 验收标准

- [ ] `pnpm build` ✓ `tsc` 0 ✓ 定向测试全绿（新计数以当时基线为准 ✓）
- [ ] **全部已收录产物逐字节不变**：**14 个 html 页**（`PAGE_PATHS` 的 13 项 + 首页，不再写死会过期的数字 ✓）+ `sitemap.xml` + `llms.txt` = **16 个产物**，基线 = 渲染上一提交 ✓（含接线后的共享组件改动 ✓）
- [ ] 新页：H1 ✓ 7+1 列 ✓ FAQ = JSON-LD 条数 ✓ 导航 2 处 ✓ 页脚 ✓ 面包屑 ✓ sitemap ✓ llms.txt ✓
- [ ] title ≤60（含品牌）且贴近 ✓ description ≤160 且贴近 ✓ —— **测试自动强制** ✓
- [ ] 密度带词数+命中数 ✓（信号不是闸门 ✓ 出现堆词/写空才回头 ✓）
- [ ] **PDF 产物验收** ✓：a) 真浏览器打开生成的 PDF 看排版 ✓ b) 从字节断言关键文本 ✓ c) **造一份 120 笔的 fixture → 3 页 ✓ 分页/页码/余额列正确** ✓ d) 重音字符存活 ✓ 非 Latin-1 按策略替换 ✓
- [ ] **严格解析器验收**：`pypdf strict=True` 读取不报错 ✓ 文本抽取正常 ✓ —— **容错工具（file/浏览器）不算数** ✗ 凭它们会放过坏产物 ✗（2026-10-04 首版 xref 偏移整体错位一格 ✗ file 与浏览器都“能开” ✗ 严格解析器当场掀翻 ✗）
  - **CI 守门 = 逐对象真值断言**（纯 TS ✓ `pnpm test` 会跑 ✓）；pypdf **不在仓库依赖** ✓ 不进 CI ✓ —— 它是人工复核工具（产物级验收时手跑 ✓）；fixture 的金额符号已随 type 配对 ✓ 产物不再出现自相矛盾的演示数据
- [ ] 每条正文叙述都能对上 §3 的引擎事实 ✗（余额、期间、行序、字符替换 —— 一个字不许超出实现 ✓）

---

## 11. 实施清单（顺序严格 ✓）

1. **引擎**：`lib/qbo/pdf.ts` —— `toPdf(transactions, {headers, curDef, ledgerBalance, period}) : Blob` ✓（§3.5 规格 ✓）
2. **解析器增益**：`parseStatementFile` 返回增加 `curDef/ledgerBalance/startDate/endDate`（**纯增量 ✓** 现有调用方不受影响 ✓ 跑全量已有测试 ✓ + 13 页渲染基线比对 ✓）
3. **测试**：`tests/unit/qbo/pdf.test.ts` —— 结构（magic/xref/页对象数 ✓）、内容（文本断言 ✓）、分页（fixture ✓）、字符策略 ✓、余额计算 ✓
4. **接线**：route / `-head.ts` / 文案模块 / `format-pages/index.ts` / `en.ts` 纯新增（`home.footer.qboToPdf`、
   `breadcrumbs.qboToPdf`、`header.navigation.qboToPdf`）/ `PAGE_PATHS` / sitemap / llms.txt / `routeTree.gen.ts`（build 生成）

   **共享组件改动的逐行判据（OpenCode 复审要求，不写"条件渲染"四字了事）**：
   - `QboOutputFocus` 联合类型加 `'pdf'`（纯类型）
   - `ConversionResult` 加可选 `meta?`（纯类型，见 §3.4）
   - `ConverterCopy` 加**可选** `downloadPdf?` 等新字符串（纯类型；旧 copy 对象照常满足）
   - 组件内两处分叉**把新分支放在最前**（老值得到的是同一份返回 ✓；表达式的语序与类型注解有重排 ✗ → 行为证据不是“逐字符”而是 §10 的 14 页 `<main>` 比对 ✓ —— **别再把“一个字符不变”当卖点写过汇报与提交信息** ✗ 2026-10-04 复审纠正）：
     行 ~136：`outputFocus === 'pdf' ? ['pdf'] : outputFocus === 'csv' ? ['csv','xlsx'] : ['xlsx','csv']`
     行 ~136 的类型注解同步放宽：Array 这处注解从只含 xlsx/csv 放宽为还含 pdf（只改表达式不改注解会直接类型报错）
     行 ~193：`format === 'pdf' ? toPdf(...) : format === 'xlsx' ? toXlsx(...) : toCsv(...)`
   - 渲染：PDF 按钮只因数组含 `'pdf'` 而出现 → 现有三值的渲染树不动
   - 兜底：全部已收录产物的渲染比对（§10）
5. **文案**：最后 ✓ 按本文档各节 ✓
6. **验证**：§10 全清单 ✓ → 站主 + OpenCode 审 → 提交推送 ✓ → GSC 提交 ✓

## 12. 开放问题（需要站主或调研后才能定）

1. ~~纸张 Letter vs A4~~ ✅ 站主已批 Letter ✓（可随时翻案 ✓）
2. ~~抬头要素~~ ✅ 已定：账户 + 期间 + 笔数 + 期末余额（有才显示 ✓）✓
3. ~~非 Latin-1 处理~~ ✅ 已定：去音译保留 + 页面如实说明 ✓
4. FAQ-7（Intuit 把报告导出成 PDF 的客服解释）—— Intuit 行为未核实 ✗ **上线版不带** ✓ 若日后核实再补 ✓
5. `acceptAttribute` 是否补 MIME（`application/vnd.intu.qbo` 等 ✓）—— 可选 ✓ 与本页主流程无关 ✓
6. `qfx to pdf` / `qif to pdf` 两页何时跟上 —— 引擎就绪后成本低 ✓ 待站主排期 ✓

## 13. 与相邻页的边界（写进正文 ✓ 避免同类相食）

| 邻页 | 边界句（倾向）|
| --- | --- |
| `/qbo-to-csv` | "要计算、要筛选 → CSV/表格才是工具 ✓ PDF 是给人读的副本 ✓" |
| `/qbo-to-xlsx` | "真数字列的那个版本 ✓" |
| `/qif-to-pdf`（未来）| 各写各的 ✓（QIF 页谈 Quicken 与 category 列 ✓ 本页谈余额与期间 ✓）|

## 14. 修订记录

- 2026-10-04：大纲初版。调研含三家竞品功能实测（§2.4 ✓ 源自他们页面的原话 ✓）+ 引擎逐条核对（§3 ✓）+ 站主拍板三件（纸张/抬头/字符 ✓）。
- 2026-10-04（第二次修订）：按 OpenCode 审查改四处 —— §3.4 换为**方案 A**（`parseStatementFile` 零改动 ✓ 新
- 2026-10-04：第 ② 步（引擎）交审被 OpenCode 破 ✗：**xref 表多一行**（`offsets[0]` 的占位 0 被当成对象 0 又写了一遍，
  `slice(0, count)` 之外还手写了一条 free 行 ✗）每个对象偏移前移一格 ✗ pypdf strict=True 拒读 ✗ —— 已修（`slice(1, count)` ✓）
  并补**逐对象真值断言**（每个偏移必须指向它声称的 `N 0 obj` ✓ /Size 与条数一致 ✓）；死代码 draw / void text 已清；
  CHAR_W 注释补「近似可能溢出」说明。教训进 content-profile §5：**容错读者不是裁决者** ✓。
- 2026-10-04（成稿两轮复审）：①接线/文案复审通过（16 产物比对 ✓）②文案专项（AI 味/链接/锚文本/密度 4 项 ✓）全过。
  唯一采纳的可选优化：about.body 末句与 ISO 引用的 lead 语义重复，删掉那半句（-25 词 ✓ 密度 1.59%→1.47% 仍在带内）。
  外链 = ISO 32000-1:2008（iso.org/standard/51502 ✓ 原句摘要实测存在 ✓ 转述未照抄 ✓）。
  `parseStatementMeta` ✓ `ConversionResult.meta?` 可选 ✓ meta 走既有 parse prop 链 ✓）；§11.4 条件渲染细化到行级判据；
  §10 计数改为按产物集合描述（14 页 + sitemap + llms = 16）；§7 引用可达性实测记录。
