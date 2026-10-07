# `/qif-to-pdf` 大纲（动笔前耐审版 —— 内容门 🔴 站主未批不写正文）

## 1. 头部参数

| 项 | 值 |
| --- | --- |
| 目标词 | `qif to pdf` —— **美国 500/月 · 竞争低 · 索引值 6**（关键词.md §9 ✓）|
| 页型 | 转换工具页（FormatPage 模板 ✓）|
| URL | `/qif-to-pdf` |
| 语言 | en ✓ |
| 读者 | 手里有 `.qif` 的人：**一些银行和不少程序仍在产出它**（qif-to-excel FAQ 口径 ✓ Wikipedia 亦未支持“银行已停供” ✗ 文案不写绝对句 ✓）：老的 Web Connect 下载、Mint 时代的导出管线、第三方工具的产出。他要一份能打印的流水账，且**身边多半没有 Quicken** |
| 完成态 | 上线 ✓ 站主亲测 ✓ 全清单在位 ✓ 被索引 ✓ |
| 使命（候选 🔴 站主批；措辞纪律见下）| **"QIF 只给你行，不给你账 —— 印出来就该是一份干净的流水账，一行不多写"**（诚实牌 ✓ PDF 家族三页三种性格 ✓）**⚠ 措辞纪律（OpenCode 阻断一 ✓）**：“不给你账”只能指向**转换器不印也不算**（"the converter prints no balance and computes none" / "no running balance in the rows" —— 行集不带 running balance ✓ 姊妹页既有口径 ✓）✗ **不得写 "the format has no balance"**：格式事实 = `!Account` 块其实有两个余额字段（`/` 对账日期、`$` 对账余额 ✓），**本引擎只读它的 N（账户名），`/`/`$` 不读**（qif.ts:126-127,142-146 ✓）—— 绝对陈述 = 越界 ✗ 姊妹页已有口径打架 ✗ |

## 2. SERP 证据（Google · hl=en · gl=us · 未加引号 · 2026-10-04 · 站主真浏览器；`About 97 results` 不作难度信号）

| # | 占位者 | 页型 | 要点 |
| --- | --- | --- | --- |
| 1 | financefileconverter.com `/qif-to-pdf-converter` | 工具页 | **784 词**；同家族套路（How to / FAQ ✓）；**无 balance / 无 date-order / 无字符交代** ✓ |
| 2 | **coolutils.com `/online/QIF-to-PDF`** | **通用转换大站（2,003 词 ✓ 认真的对手）** | 它的 PDF = **汇总报告**：顶部算 total income / expenses / **net balance**（QIF 不带余额 → 它**从行里现算** ✓ 实抓原文："A summary of total income, total expenses, and net balance sits above the table"）+ 斑马条纹装饰；FAQ 材料丰富（split transactions / "official financial statement?" / dates incorrect / size limit / 批量多年）|
| 3 | AI Overview | — | 已答"用什么转"（CoolUtils / desktop software）→ 页必须给摘要抄不走的**可用工具**与亲手细节 ✓ |
| 4 | apps.microsoft.com（QIF 变体桌面 app，阿姆哈拉语本地化）| 应用商店页 | 弱 ✓ |
| 5 | FileTailored / YouTube ×2 / MYOB 论坛 | **全是反方向（PDF→QIF）** | 意图错位 = 软位 ✓ |

无 PAA 包。判读：**搜的人就是要把手里的 QIF 立刻印成 PDF** —— 页型 = 转换工具页 ✓ 主线 = 诚实牌（见使命）✗ 不重复 QFX 页的痛点开场（那个形状已被 qfxconverter 的 H1 和我们的 QFX 页各用一次 ✗ 三连=家族脸谱化 ✗）。

## 3. 竞争缺口

1. **"印出来的就是文件里有的"（主缺口 ✗ 哲学分野）**：本页引擎**不发明**文件没陈述的数 —— 无余额列、无现算的 net balance、无汇总块 ✗ 逐行如实（行不能解析就保原文本 ✓）。表述方式 = **只陈述自己** ✗ 不点名 CoolUtils、不断言对手的 net balance 是"错的" ✗（那是它对自己输出的合法选择 ✓ 我们的差异 = 我们不这么做 ✓）
2. **第三份诚实交代**（字符策略 / 无余额 / 老格式身份）—— 784 词的 FFC 不谈，CoolUtils 谈的是自己报告的装饰 ✓
3. **与站点矩阵的连续性**：QIF 行（7 列含 Category ✓ 无 Type ✓）与 `/qif-to-csv`/`/qif-to-excel` 的行集一致 ✓ —— 三页共用一套列词汇 ✗ 各自的使命页各说各的 ✓
4. 引擎零新代码（2026-10-04 已钉死 ✓ toPdf 吃 headers 参数 ✓ meta 缺省分支已有测试 ✓）

## 4. 结构（本页自己的组合 —— 块数与预算由话题定 ✗ 不抄 QFX 页的分配）

候选块：`howTo` / `about` / `format` / `useCases` / `troubleshooting` / `faq`（6 块 ✓ 同 QFX 页同数但**配重与顺序不同** ✓ 无 fieldGuide ✓）

| id | 标题（写作时全英）| 为这读者解决什么 | 预算词 | 词命中 |
| --- | --- | --- | --- | --- |
| tool-hero lead | —（既有组件 ✓）| 诚实领唱：老格式 + 没账只印行 | ~40 | 0 |
| howTo | How to Convert QIF to PDF | 三步 + "读得出来" 的承诺 | ~90 | 2 |
| about | What Is a QIF File, and What Does This Page Print? | **QIF = Quicken Interchange Format（引用 ✓）**；早于 OFX 仍广泛使用；无币种无余额无包裹层 → 本页印的就是行本身 | ~190 | 1 |
| format | What the Printed Register Contains | 列集 = QIF 自己的（Category 在 / Type 不存在 ✓）account 列仅多账户文件出现 ✓ 无余额列的原因一句话 ✓ | ~150 | 1 |
| useCases | When a Register on Paper Is the Point | 对账本式用途（ binder / 拿给只有纸质流程的人 / 老软件年代的交接）| ~140 | 1 |
| troubleshooting | When the PDF Does Not Match What You Handed It | 无余额列（格式事实 ✗ 不是故障）✓ 日期/金额观感（老格式日期习惯 ✓ 措辞以引擎实现为准 ✗ 实施时核对后写 ✓）✓ `????` 字符 ✓ 文件读不出行 ✓ | ~280 | 1 |
| faq | Frequently Asked Questions | 下表 5–6 条定稿 | ~280 | 2 |
| cta | —（既有组件 ✓）| 既有模板 ✓ | ~20 | 0 |
| **合计** | | | **≈1,250** | **≈8–10** |

密度预算：词长 2.5 ✓ 2% → 1,250×0.02/2.5 ≈ **10 hits**；带 [6,15] ✓ 计划 8–10 ✓ 文案后以 density.mjs --json 实测**报词数+命中数** ✓（分母 = `<main>` 可见文案 ✗ chrome 一律排除 ✗ 上页教训 ✓）信号不是闸门 ✓

## 5. 标题家族（🔴 站主拍板；主词 `QIF to PDF Converter` = 20 字 ✓ 后缀占 16 ✓ 尾 ≤24 字）

- **H1**：`QIF to PDF Converter` ✓
- **title 候选**（都贴近 60 ✓ 事实句式 ✗ 无口号 ✓ 防重排 lessons ✓）：
  1. `QIF to PDF Converter – Printed, Not Recomputed`（59 字 ✓ —— 事实：引擎按行照印 ✗ 不现算汇总 ✓）
  2. `QIF to PDF Converter – A Register, Not a Report`（60 字 ✓）
- **description 草案**（≤160 贴近 ✓ 文案阶段实测定稿）：QIF 的身份 + 无余额的诚实 + 可打印 ✓ 零数字写入 ✓

## 6. 链接

- **内链 2 条**：`/qif-to-excel`（要算 → FAQ⑤ ✓）+ `/qif-to-csv`（连工作簿都不用开的最素行集 ✓ 位置按读者下一问落 ✓）—— 锚文案零复用 ✓
- **外链 1 条**：`en.wikipedia.org/wiki/QIF` —— 原句 "**Quicken Interchange Format (QIF) is an open specification for reading and writing financial data to media (i.e. files).**"（2026-10-04 实抓 ✓ 可达 ✓ 全站引用零重复 ✓ RFC4180/pdfa/iso/FDX/Quicken官方句 均被占 ✓）
  - ⚠ 站主若嫌 Wikipedia 权重弱：备选 = propersoft.net 的 Quicken formats 页（第三方专业站 ✓ 原句需实抓核对 ✓ 复制阶段定）

## 7. FAQ 候选（每条可被代码/文件事实复核 ✗ 5–6 条定稿 🔴 站主挑）

1. **Why is there no balance column?**（主诚实句 ✗ 措辞纪律：答 = "the converter prints the rows it reads and computes no totals and no balance" ✗ 不写“格式没有” ✓）
2. **What is a QIF file?**（open specification 原句 + 早于 OFX 仍广泛使用 ✓ 引用在 about ✓；⚠ "早于 OFX" 与 qif-to-excel 的引用主张有重叠 → 落笔换角度给 ✗ 不复述那边 ✓）
3. **Why can't the PDF draw some names?**（Latin-1 事实 ✗ 与 qfx 页的 "Why does a payee name show as question marks?" 逐字撞车已修 ✓ 换“字是怎么画出来的”角度 ✓ 答案也全自写 ✓）
4. **Can I use the PDF as an official financial statement?**（场次真问题 ✓ 诚实答：行是文件自己的，纸就照行印；正式与否由收件方定义 ✓）
5. **Can I add the numbers up inside this PDF?**（不能 ✓ 问法让 “sort” 给 qfx 页 ✓ → `/qif-to-excel` ✓ 锚零复用 ✓）
6. **Does the converter handle multi-account files?**（`qifHeaders` 的 account 列取舍 = 代码可复核 ✓ 抬头取第一个账户名 ✓ 值 = 引擎行为实测后写 ✓）
7. ~~Why does the file have no currency?~~（并入 about 的格式事实 ✓ 不单列 ✗）

## 8. 结构化数据

SoftwareApplication + FAQPage + BreadcrumbList（全站模式 ✓）✓ datePublished = 上线日 ✓

## 9. 验收标准

**机器可查**
- [ ] `pnpm build` ✓ tsc 0 ✓ `pnpm vitest run tests/unit` 全绿（基线 = 上线后最新全量 ✓）
- [ ] title/description 双上限测试过 ✓ 贴近由人判 ✓
- [ ] **16 个 `<main>` 逐字节不变**（PAGE_PATHS 15 项 + 首页；基线 = **实施开始时的 origin/main 快照**，动工前抓 `gitignore/testfile/mains-vs/` ✓）+ `sitemap.xml` + `llms.txt` = **18 产物** —— 其中 sitemap/llms 的**预期变化 = 恰好各 +1 行**（新页自己的登记行 ✓ 预期增量 ✗ 逐字节比对对象 = 其余 16 mains + 两文件的“除新增行外全同” ✓）
- [ ] 接线齐件：H1/导航（QIF 组 ✓）/footer（QIF 列 ✓）/面包屑/sitemap/llms/JSON-LD 三种 ✓
- [ ] PDF 产物验收：`bank.qif` fixture 端到端（真浏览器 + pypdf strict=True ✓）—— **重点 = 无余额列的排版不空不歪**（引擎该分支有测试 ✓ 页级复核照跑 ✓）+ `decorated.qif`（跳行边界 ✓）
- [ ] 密度实测报告：词数+命中数+切片 ✓（density.mjs --json 输出原样贴 ✓）

**人工判断**
- [ ] 每条叙述对得上引擎实现 ✗（列集/无余额 = **转换器不印不算**的口径 ✗ 日期序/字符策略 ✓ 一句不超出实现 ✓）
- [ ] 大声读 ✓ 有主张 ✓ 诚实局限 ✓ 无 AI 腔 ✓ **em dash ≤3 ✓**（站内规矩 ✓ qif-to-excel.md:248 ✓）
- [ ] 三页 PDF 家族互读一遍：三种开场 ✗ 三个论点集 ✗ 零句子复用 ✓

## 10. 实施清单（顺序严格 ✓）

1. （零新引擎 ✅ 已钉死：`toPdf(transactions, headers, meta?)` ✓ `parseQifFile` 形状同 `/qif-to-csv` ✓）
2. **接线**：`routes/(root)/qif-to-pdf.tsx` · `format-pages/qif-to-pdf.ts` + `qif-to-pdf-head.ts` · `format-pages/index.ts` · `en.ts`（footer.qifToPdf / header.navigation.qifPdf / breadcrumbs.qifToPdf ✓）· **三个渲染组件（key 不会自己上屏 ✓ qfx 页同款三处 ✓）**：`site-footer.tsx` QIF 列加第三条（≈87-96）· `global-header.tsx` 桌面 QIF 组加第三条（≈309-314）· **`mobile-drawer.tsx` 移动端加一条（≈124-127）**（⚠ 94b4faf 重构后移动菜单已搬进这个文件 ✗ global-header 的内联移动区已不在 ✓）· `PAGE_PATHS.qifToPdf` · sitemap · llms · metadata 测试**两处**：formatPages 行 + head 导入 + **downloadPdf 断言加 qifToPdf**（metadata-length.test.ts:107-115 站内约定 ✓）· registry 行（我写 ✓）· routeTree = build 生成 ✗ 不手写 ✓
3. **构建**：`pnpm build` → tsc → 定向 vitest ✓
4. **比对**：16 `<main>` vs 实施前快照 ✓
5. **文案**：最后 ✓ §4–7 ✓ 实施时先核对**引擎对日期/split/account 的真实行为**再落笔（✗ 不写实现外的"格式常识" ✓）
6. **验收**：§9 全清 ✓ → 站主通读 🔴 + OpenCode 复审 → 提交推送（= 部署）✓ → GSC 重新抓取 ✓ → 站主亲测 ✓

## 11. 开放问题（须站主或实施时拍板 ✗ 不静默自答）

1. 🔴 **title 尾巴**：① `– Printed, Not Recomputed`（59 ✓）或 ② `– A Register, Not a Report`（60 ✓）—— 倾向①（三字见哲学 ✓ 但双关性您判 ✓）
2. 🔴 **FAQ 定稿 5–6 条**：默认收 1/2/3/5/6（+4 备选 = 场次真问题 ✓ 您可换入 ✓）
3. 🔴 **使命句**（= §1 领唱）：诚实牌如上 ✓ 您若想要别的领唱请说 ✓
4. 实施核对项（非站主门）：QIF 日期的引擎实际产出（标准化与否 ✗ 读了再写 ✓）/ split 记录是否被解析（不解析 = 是否要一条诚实 FAQ ✓ 读代码定 ✓）
5. 外链备选（Wikipedia vs propersoft）—— 复制阶段按原句顺手度定 ✓ 默认 Wikipedia ✓

## 12. 与相邻页的边界

| 相邻页 | 本页独占 | 彼页独占 |
| --- | --- | --- |
| `/qbo-to-pdf` / `/qfx-to-pdf` | **无包裹层**的诚实：不印余额列 ✗ 不算汇总 ✗ 老格式的身份 | 它们各有包裹层事实（期间/余额/币种 ✓）|
| `/qif-to-excel` | 印出来给人看/存 | 抹格式取值去算 ✓ |
| `/qif-to-csv` | 对账单排版 + 打印语境 | 素行表（连打印语境都不谈 ✓）|
| `/csv-to-qif` | 方向相反（它们造 QIF ✓）| 本页消费 QIF ✓ |
| CoolUtils 等对手页 | 只陈述自己 ✗ 不点名 ✗ 不断言对手 | — |

## 13. 参考事实账簿（复核事实用 ✗ 文案不得超出 ✗）

- 引擎 = `toPdf`（Letter ✓ 表格线 ✓ **本转换器不印也不算余额**：meta 缺省 → 无 balance 列/无余额行 ✓ 行按日期升序 ✓ Latin-1 + `?` 替换 ✓）
- `parseQif`：`{transactions, investment}`（qif.ts ✓）· `QIF_COLUMNS = date/amount/name/memo/category/transactionId/account` ✓ `qifHeaders` 多账户才带 account 列 ✓
- `QIF_EXTENSIONS = ['.qif']` ✓
- 引用原句（Wikipedia QIF ✓）见 §6 ✓ **源精确性**：Wikipedia 这个源已被 `/qif-to-csv`(:78) 与 `/qif-to-excel`(:79) 用过两次 —— 本页用的是**新句子**（sentence 级不重复 ✓ 与 FDX 两页并用同源同例 ✓ 上表措辞已改精确 ✓）
- **引擎已核实的五行事实（OpenCode 补充 4 ✓ 开放问题4 关闭一半 ✓）**：① 可读日期 → 归一为 YYYY-MM-DD；读不出的保持原文本 ✓ ② 可读金额 → 变数字（`99.00` 印作 `99`，千分位消失 ✗ 文案**不得**写“和文件里写的完全一样” ✓ 按 qif-to-csv.ts:49,60 已建立的精确口径写 ✓）③ split 记录不展开：一行一笔、取主行 Category、明细丢失 ✓ ④ account 列仅文件点名账户时出现；PDF 抬头只取**第一个**账户名 ✓ ⑤ `!Account` 的 `/`/`$` 引擎不读（见 §1 纪律 ✓）

---

## 14. 验收记录（2026-10-07 · 提交 958fb13 ✓ 推送 ✓）

- [x] build ✓ tsc 0 ✓ 全量单测绿（含 metadata-length 双守门 ✓）
- [x] title ② = 渲染 60/60 ✓（②与全页 register 词汇契合，站主点名 ✓）
- [x] description = 158/160 ✓
- [x] 16 兄弟 `<main>` vs `mains-vs/base-qif/` 全 SAME ✓ sitemap/llms 恰好各 +1 行 ✓
- [x] 密度（density.mjs --json）：1307 词 / 6 次 / 1.15%（bounds 6-15 → ok ✓）em dash = 2 ✓ 可见 " - " = 0 ✓
- [x] PDF 产物：`bank.qif` → strict PASS · 7 列 · 无 balance 列/行 ✓；`decorated.qif` → strict PASS · 恰好 6 列无 Account ✓；真浏览器截图 = 排版不空不歪 ✓（工件在 `gitignore/testfile/QIF-register-*.pdf` ✓）
- [x] 句子级零复用（对 qbo/qfx 全量比对 ✓）· 措辞纪律（无 "the format has no balance" ✓）· " - " 家族例对齐 ✓
- [x] 落地日口径三处一致（route ×2 + sitemap = 2026-10-07 ✓ registry 同日 ✓）
