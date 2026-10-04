# `/qfx-to-pdf` 大纲（动笔前耐审版 —— 内容门 🔴 站主未批不写正文）

## 1. 头部参数

| 项 | 值 |
| --- | --- |
| 目标词 | `qfx to pdf` —— **美国 500/月 · 竞争低 · 索引值 4**（关键词.md §9 ✓） |
| 页型 | 转换工具页（FormatPage 模板 ✓） |
| URL | `/qfx-to-pdf` |
| 语言 | en（唯一发布语言 ✓） |
| 读者 | 银行在网上给了他一个 `.qfx`（Quicken 的 Web Connect 下载），这台机器上没有 Quicken 也没有任何能打开它的东西 —— 他要的是**一份能打印、能装订、能存档的对账单**，而不是再装一个软件 |
| 完成态 | 上线 ✓ 站主亲测 ✓ 出现在 footer/导航/sitemap/llms ✓ 被索引 ✓ |
| 使命（领唱，站主已批 ✓） | **"银行给你 .qfx，机器没东西开它 —— 零安装，印出对账单"**（痛点带路 ✓）|

## 2. SERP 证据（Google · hl=en · gl=us · 2026-10-04 · 站主真浏览器；`About 6,550 results` 按规矩不作难度信号）

| # | 占位者 | 页型 | 要点 |
| --- | --- | --- | --- |
| 1 | financefileconverter.com `/qfx-to-pdf-converter` | 工具页 | **718 词**；营销腔（Trusted by / 四个人群 / FAQ 3 问）；页面提及 sign up/account/upload |
| — | AI Overview | — | 已点名 FFC、FileTailored、MS Store 桌面 app → 信息面有人回答，页必须给摘要抄不走的**可用工具**与亲手细节 ✓ |
| 2 | filetailored.com（QFX Suite）| 工具页 | **693 词**；How It Works 三步；无 FAQ |
| 3 | apps.microsoft.com「QFX to PDF Converter Tool」（桌面 app）| 应用商店页 | 副文案点破痛点："Your bank hands you a **.qfx** when you press Download, and **Windows has nothing to open it with** … prints a **plain PDF statement** you can read, staple and ..." |
| 4 | **qfxconverter.com**（⚠ 在 OpenCode 2026-10-04 的 SERP 里排 **#1**；在我同日 gl=us 口径前 10 未出现 ✗ 两场并存 = 个性化差异，两者都记 ✓）| **首页单页应用**：无 `/qfx-to-pdf` 独立 URL（站内 "QFX to PDF" 锚 = `href="/"` 本身 ✓ 我实测三种路径全 404 ✓）| 全站 **622 词**，PDF 区仅一句（"A formatted transaction report for record-keeping, sharing, or printing"）；输出样例 = Date/Payee/Amount 三列，**无对账头/无 running balance/无日期序/无字符交代**；主张 no account/no watermark/no row limits/**works offline**；accept 收 `.qfx`+`.ofx`（同 §11.3 提案 ✓）；FAQ 里 QFX 全称 = "Quicken Financial Exchange"，与 Quicken 官方页的 "Quicken File eXchange" 冲突 → 我们引官方 ✗ 不引三方 ✓ |
| 5 | statementextract.com / accountingconverter.com / dataconverter.io / YouTube（FFC 自家）/ Glimpse / DocHub | 泛工具与 API 页 | **未逐一实测** ✗（仅在我第二场快照里在场 ✓ 未开页验字数/结构 ✓ 标注为低证据行 ✗ 不与实测行混档 ✓）

无 PAA。判读（成文）：**搜这个词的人手里就有那个 `.qfx`，要立刻把它变成可打印的 PDF —— 页型 = 转换工具页，主线 = "装都不用装"**。词量与竞争低（同 `qbo to pdf` 档 ✓ 该页已在站内验证此打法可跑 ✓）。

## 3. 竞争缺口（这页给他们没有的；判断基线含 qfxconverter.com ✗ 不在无研究下论证）

1. **对账单级 PDF 输出（主缺口 ✗ 对全场成立）**：对账头四要素（账户+期间+笔数+[期末余额，LEDGERBAL 有才显示]）+ **Running balance 列** + **按日期升序**（余额链需要 ✓）—— FFC/FileTailored（700 词级工具页）与 qfxconverter（首页卡 60 词、样例只 Date/Payee/Amount 三列）**没有一家把这些说清或做全** ✓ 每一条都能被自己引擎复核 ✗ 不指名对手、不替对手说话 ✓
2. **专页深度（次缺口）**：qfxconverter 的 PDF = 首页一张卡（⚠ 它首页锚 = `/` 本身 = 可能只是营销锚 ✗ 写作时**不得**断言“他们做不了 PDF” ✗ 只陈述自己输出的事实 ✓）；FFC/FT = 短工具页无对账细节
3. **入场门槛主张**（零安装/无账号/不上传/本地解析）：对 qfxconverter **不成立为独门**（它也有，还带 works offline ✓）；对 FFC/FileTailored 仍成立 ✓ —— 降级为正常交代，不作差异化主打
4. **诚实的字符交代**（Latin-1 保留 / 其余替换 `?` ✗ 不粉饰 ✓）：全场无一家提
5. 引擎即 `toPdf`（2026-10-04 已上线并经 mutation 测试 ✓）→ 本页**零新引擎代码**，质量免费继承 ✓

## 4. 结构（本页自己的组合 ✗ 不抄 qbo-to-pdf 的七块）

| id | 标题（写作时全英 ✗ 中文只作审稿用） | 为这读者解决什么 | 预算词 | 词命中 |
| --- | --- | --- | --- | --- |
| tool-hero lead | —（既有组件 ✓）| 痛点领唱：银行却给 .qfx / 机器没东西开 / 零安装即印 | ~40 | 0（标题自查带 ✓）|
| howTo | How to Convert a QFX File to PDF | 三步 ✓ 零安装强调再敲一次 | ~90 | 2 |
| about | What Is a QFX File — and What Does This Page Turn It Into? | **QFX = Quicken File eXchange（引用站主源 ✓）**；本页把对账行印成对账单 | ~170 | 1 |
| format | What the Printed Statement Contains | 对账头四要素（有才显示 ✓）/ 7 列 + Running balance / 按日期排（为余额链 ✓）/ 字符策略一句带过（详见 troubleshooting）| ~140 | 1 |
| useCases | When a Printout Is the Point | 存档给会计师 / 装订记事 / 银行对账眼见 / 不装 Quicken 的应急手持设备阅读 | ~150 | 1 |
| troubleshooting | When the PDF Doesn't Look the Way You Expected | `????` 字符 ✓ 无余额列（文件没带 `LEDGERBAL`）✓ 没解析出行（旧 OFX 声明/空文件）✓ 诚实交代 ✓ | ~260 | 1 |
| faq | Frequently Asked Questions | 下表 5–6 条定稿 | ~270 | 2 |
| cta | —（既有组件 ✓）| 既有模板 ✓ | ~20 | 0 |
| **合计** | | | **≈1,140** | **≈8** |

密度预算：keyword 词长 = `qfx`(1) + `to`(0.5 功能词) + `pdf`(1) = **2.5**；2% 档 → 1,140×0.02/2.5 ≈ **9 hits**；当前计划 ≈8–9 ✓ 落在带内（信号不是闸门 ✓ 文案后用脚本复测并**带词数+命中数**如实报 ✓ 不以百分比回卡拉页 ✓）
**与兄弟页长度不齐**（qbo-to-pdf 1,704 ≠ 本页 ~1,140 ✓ 由话题决定 ✓ 每页自持 ✓）

## 5. 标题家族（🔴 站主拍板后进文案阶段定稿；`– `与` | QBOtoExcel` 占 16 字 → 主题 ≤44 字 ✓）

- **H1**：`QFX to PDF Converter`（主词在 ✓ 与站点规矩一致 ✓）
- **title 候选**（都贴近 60 ✓ 主词带 ✓）：
  1. `QFX to PDF Converter – Quicken Not Required`（59 字 ✓）
  2. `QFX to PDF Converter – Print It, No Quicken`（59 字 ✓）
- **description 草案**（≤160 贴近 ✓ 文案阶段定稿）：覆盖 qfx 银行下载 / printable statement 属性 / 本地不在 / 不装 Quicken ✓ 数字零写入 ✗（不知量 ✗ 规矩 ✓）

## 6. 链接

- **内链 2 条**（锚文案不与任何兄弟页同句 ✓ 位置按"读者下一问"落 ✓）
  1. `/qfx-to-excel` —— "要在里面排序/求和就去 Excel 那边"（本站唯一qfx 兄弟 ✓）
  2. `/qbo-to-pdf` —— "如果文件是 QuickBooks 的 `.qbo` 而不是银行的 `.qfx`，那边的页管那个"（**边界锚** ✓ §13）
- **外链 1–2**（🔴 文案阶段核对句子后落定 ✓ 已实测可达 ✓ 全站引用零重复 ✗ RFC4180 / pdfa / iso / FDX 均被占 ✓）
  - 主选择：`info.quicken.com/win/importing-files-from-your-bank/` —— 原句 "**QFX stands for Quicken File eXchange. It is used by many financial institution websites to transfer information from their website**"（Quicken 官方 ✓ 2026-10-04 实抓 ✓）
  - 备用：`quicken.com/support/web-connect-troubleshooting/` —— 原句含 "(known as a QFX file)" 的 Web Connect 定义 ✓
  - 同发布者二连 = 允许但倾向只发 1 条（复制阶段按句子顺手插一句就加 ✓）

## 7. FAQ 候选（每条都能被代码/文件事实复核 ✗ 5–6 条定稿 🔴 站主挑）

1. Do I need Quicken installed to convert a QFX file?（**不装** ✓ 本页差异化主打句 ✓）
2. What is a QFX file?（勘件官方口径 ✓ 引用同句源已备 ✓）
3. Where do the header facts — account, period, closing balance — come from?（仅文件自带才显示 ✗ 不脑造 ✓ `LEDGERBAL` ✓）
4. Why are the transactions in date order?（running balance 链需要 ✓）
5. Why does a payee name show question marks?（Latin-1 以外 → `?` ✗ 诚实局限 ✓ 读者眼见症状入口 ✗ 不与 qbo 那页"哪些字符能活"同问法 ✓）
6. Can I sort or total inside this PDF?（不能 ✓ 这是 PDF 的本质 ✗ 指去 `/qfx-to-excel` ✓ = 本页人格句 ✓）
7. Is my file uploaded anywhere?（不是 ✓ 但不做主打 ✗ 千页皆有 ✗ 这页的战斗别再重复 ✓）

## 8. 结构化数据

SoftwareApplication + FAQPage + BreadcrumbList（全站既有模式 ✓）✓ FAQPage 条数 = 页面 FAQ 实条数 ✓ `datePublished` = 上线日 ✓

## 9. 验收标准

**机器可查 ✗ 不以截图工具当证 ✓**
- [ ] `pnpm build` ✓ `tsc` 0 ✓ `pnpm vitest run tests/unit` 全绿（基线 336 ✓）—— metadata-length 的守门测试**不是“自动覆盖”而是“强迫手工”** ✓：加 `PAGE_PATHS.qfxToPdf` 的**同一提交**必须同步补 `formatPages` 数组一行 + 导入 `qfxToPdfHead`（漏补 = CI 红 ✓ 好机制 ✗ 不是魔法 ✓）
- [ ] title ≤60 且贴近 ✓ description ≤160 且贴近 ✓（测试自动卡 ✓）
- [ ] **全部已收录产物逐字节不变**：15 个 `<main>`（`PAGE_PATHS` 14 项 + 首页 — **基线 = 实施开始时的 `origin/main`**（2026-10-04 即 `d911492`，**含拖拽组件 ✓**：它是拖拽 feat `ff35144` 之子，拖拽的 DOM 改动已在新常态基线内 ✓ 措辞不钉死 hash ✗ 实施时先在 `gitignore/testfile/mains-vs/` 抓基线快照再动工 ✓））+ `sitemap.xml` + `llms.txt` = 17 产物 ✓
- [ ] 新页接线齐件：H1 ✓ footer（QFX 列 ✓）✓ sitemap ✓ llms.txt ✓ 面包屑 ✓ JSON-LD 三种 ✓ 导航 ✓（导航侧若有惯例位置则进位 ✓ 若unchanged则说明）
- [ ] 人物检收 PDF 产物：真浏览器 + `pypdf strict=True` 读 `/qfx-to-pdf` 生成的 PDF ✗ qfx fixture 端到端 ✓（qfx 的 fixture 已在 `gitignore/testfile/` ✓ `qbotoexcel-test-1.qbo` 恰为 OFX 方言名 hmm ✗ **要一份以 `.qfx` 后缀命名的 fixture**（= 同语句不同扩展 ✓ 走与 qbo 页同一引擎链路 ✓ 免一份重定义）✗ 或直接复用现 fixture 改扩展名 ✓ 免新增 ✗ 上线验收时定 ✓）

**人工判断 ✗ 与机器不混**
- [ ] 每条正文叙述对得上引擎实现 ✗（余额列/期间/日期序/字符策略 ✗ 一句不超出实现 ✓ 与 qbo 页同镜检 ✓ 但**文字零复用** ✗）
- [ ] 大声读一遍：像人写的 ✗ 有主张的 ✗ 有诚实的局限交代 ✗ 无 AI 腔（高密度教训：concrete verbs / 无空话 ✓）
- [ ] 密度带词数+命中数如实报 ✓（信号 ✗ 出现堆词/写空才回头 ✓）

## 10. 实施清单（顺序严格 ✓）

1. （零新引擎 ✅ `toPdf` 现成 ✓ parseWithMeta 现成 ✓）
2. **接线**：`routes/(root)/qfx-to-pdf.tsx`（`outputFocus="pdf"` ✓ `extensions={OFX_EXTENSIONS}` ✓ `parse={parseWithMeta}` ✓ sections 数待定稿灌入 ✓）· `format-pages/qfx-to-pdf.ts` + `qfx-to-pdf-head.ts`（先建**空骨架即与 qbo 同名模式**，文案在最后填 ✓）· `format-pages/index.ts` 注册 ✓ · `en.ts` 纯新增（footer.qfxToPdf / header.navigation.qfxToPdf / breadcrumbs.qfxToPdf ✓）· `PAGE_PATHS` 补 `qfxToPdf` ✓ · `sitemap.xml.ts` ✓ `llms[.]txt.ts` ✓ · **registry 行由我直接写** ✓ · `routeTree.gen.ts` 走 build 生成 ✗ 不得手写 ✓
3. **构建**：`pnpm build` 先跑（routeTree 生成 ✓）→ tsc 0 → 定向 vitest ✓
4. **比对**：15 个 `<main>` 逐字节 ✗（基线 = **实施开始时的 `origin/main`**，与 §9 同口径 ✓ 动工前先在 `gitignore/testfile/mains-vs/` 抓基线快照 ✓）
5. **文案**：最后 ✓ 本大纲 §4–7 各节 ✗ 每词不超出实现 ✗ 引用句重读原文核对 ✓
6. **验收**：§9 全清 ✓ → 站主 + OpenCode 复审 → 提交推送（= 部署）✓ → 站主亲测 ✓

## 11. 开放问题（须站主或进一步调研拍板 ✗ 不许静默自答）

0. 🔴 **竞品在场性**：qfxconverter.com 在我 gl=us 口径的前 10 **未出现**、在 OpenCode 的 SERP 排 #1 —— 进文案阶段**再抓一场**（未登录、无引号、num=20）复核它在场与否 ✗ 两种结果都不改方向（§3 缺口已按“它在场”写 ✗ 它不在场只会更好 ✓）但要在 registry 行记下当日的 SERP 快照 ✓

1. 🔴 **title 尾巴**：① `– Quicken Not Required`（59 ✓）或 ② `– Print It, No Quicken`（59 ✓）—— 本大纲按拟态写两者校验，进文案前请您点名 ✓
2. 🔴 **FAQ 定稿 5–6 条**：7 候选中您的挑选表（默认收 1/2/4/5/6 = 五条，3/7 备用 ✓）
3. **accept 范围**：默认跟 `qfx-to-excel` 同款 = `.ofx` 一起收 ✓（文案如实写清 ✓ "QFX（以及其 OFX 方言）" — 因 OFX 页族已收 `.qfx` ✓ 一致性即体验 ✓）—— 若您坚决只收 `.qfx`，文案与 accept 就都改窄（引擎零感 ✓）
4. `.qfx` fixture 命名策略：改现可直接 `qbotoexcel-test-1.qfx`（复制 + 扩展名 ✗ 内容同源 ✓ 引擎链路同验证 ✓）✗ 或另造专 fixture —— 倾向复制改尾（零新数据 ✓）
5. 导航条（header 的 tools 下拉）要不要加本页 —— qbo-to-pdf 当时进了导航 ✓ 同款跟进为默认 ✓（✗ 若您有别的收位思路请说 ✓）

## 12. 与相邻页的边界（正文里以不同锚句呈现 ✗ 站不动谁的地盘）

| 相邻页 | 本页独占 | 彼页独占 |
| --- | --- | --- |
| `/qbo-to-pdf` | 银行给的 `.qfx`（Quicken Web Connect 下载）+ "不装 Quicken 也能开" | QuickBooks 的 `.qbo` 导出（会计软件房 ✓）|
| `/qfx-to-excel` | "打印/存档/呈递" 的 PDF 使命 | "抹去格式取值去算" 的 Excel 使命 |
| `/ofx-to-*` 族 | `.qfx` 为主词/主诉说 | OFX 直下走（ofx 命名页 ✓）—— 本页**不**主张 `ofx to pdf`（现无此页 ✓ 且竞争硬 ✗ 决定不建 ✓）—— 但 accept 收 `.ofx` = 仅格式兼容 ✗ 不是关键词主张 ✓ |
| `/qif-to-pdf`（未来·待排期）| Quicken 家系下另一头（QIF 历史）| |

## 13. 参考事实账簿（复核事实用 ✗ 文案不得超出 ✗）

- 引擎 = `lib/qbo/pdf.ts` 的 `toPdf`（Letter ✓ 表格线 ✓ 对账头 = 账户 + 期间 + 笔数 + [期末余额(有 LEDGERBAL 才有)] ✓ 行按日期升序 ✓ Running balance 列（链账：期末 − Σ = 期初 ✓）/ Latin-1 保留 + 余下字符替换为 `?` ✓ CJK 也是这样 ✓）—— 所有§4/§7 叙事仅限这些事实 ✓
- `parseStatementFile` 只读 OFX 结构（`.qfx` = 同 StringBuilder/约束的 Intuit 方言 ✓ = 解析零差异 ✓）
- `OFX_EXTENSIONS = ['.ofx', '.qfx']`（现 `qfx-to-excel` 同款 ✓）
