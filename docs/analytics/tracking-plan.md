# QBOtoExcel 分析埋点方案（Tracking Plan）

> 由 `analytics` skill 维护。要加事件先读这里；改 `apps/tanstack-app/src/lib/analytics-events.ts` 时，**必须在同一个提交里更新本文件**。
>
> 最后更新：2026-09-23

---

## 一、现状速览

| 项 | 值 |
| --- | --- |
| GA4 测量 ID | `G-QJXJXG90MS` → 存在 `apps/tanstack-app/wrangler.jsonc` 的 `GA_MEASUREMENT_ID` |
| Clarity 项目 ID | `ymrh376vpd` → 存在 `CLARITY_PROJECT_ID` |
| 数据流网址 | `https://qbotoexcel.com/` |
| 上线状态 | ✅ **已在生产采集**（2026-09-23 实测：GA4 实时报告出现真实访客与 page_view；Clarity 有录像） |
| 同意模式 | 严格 + 分区（见第八节） |
| 工具 | GA4（直接用 gtag.js，**不用 GTM**）+ Microsoft Clarity（会话回放） |

**两个 ID 留空即全站关闭**：那时不注入任何第三方脚本、不显示横幅、不上报任何事件。本地与预览部署天然静默（只认生产域名）✓

### 代码位置

| 文件 | 作用 |
| --- | --- |
| `src/lib/analytics-events.ts` | 事件名与属性白名单、`track()`、格式/行数分档工具 |
| `src/components/analytics.tsx` | 客户端注入脚本、发送 page_view、各道门禁 |
| `src/lib/consent.ts` | 受管地区判定、同意 cookie（纯函数，有单测） |
| `src/components/consent-banner.tsx` | 同意横幅 |
| `src/lib/analytics-scope.ts` | `/admin`、`/dashboard` 的排除规则（纯函数，有单测） |
| `src/lib/feature-flags.ts` | 服务端把 ID / 国家 / 同意状态交给客户端 |
| `tests/unit/analytics/` | 上述纯逻辑的单测（3 个文件） |

---

## 二、待办清单

### A. 建议尽快做（会影响数据可用性）

- [ ] **① 把 `file_converted` 标记为关键事件（＝转化）**
  路径：GA4 → **管理 → 数据显示 → 事件** → 切到 **「近期事件」** 标签 → 搜 `file_converted` → 点它左侧的 **★**（★ ＝ 设为关键事件）
  说明：该事件要先触发过一次，才会出现在「近期事件」里；没触发过就先在手机上真转一个文件。当前「关键事件」列表里的 `purchase` / `qualify_lead` / `close_convert_lead` 是 GA4 给新属性的预设，与我们无关，留着无碍。
  ⚠️ 别点「创建事件」—— 那是"用规则造一个新事件"，不是这个用途。

- [x] **② 注册 5 个自定义维度**（事件范围）—— 2026-09-23 已完成 ✓（5 项，范围全部「事件」，参数名与代码逐字一致）
  路径：GA4 → **管理 → 数据显示 → 自定义设置** → 创建自定义维度 → 范围选**事件** → 参数名逐个填：
  `source_format`、`output_format`、`row_band`、`reason`、`cta_location`
  ⚠️ **越早越好**：GA4 只从注册那一刻起才在报表里展现这些参数（事件本身已经在收了，但注册前的数据在报表里查不到）。

- [x] **③ 验证“受管地区”的完整流程** —— 2026-09-23 已验 ✓（本地强制国家，**不需要欧洲出口**）
  用 `ANALYTICS_FORCE_COUNTRY` 分别强制 `DE`（受管）与 `US`（非受管），五个断言全过：
  1. 德国 + 未同意：横幅出现在**首屏 HTML** 里（不闪烁）；DOM 里 GA/Clarity 脚本 **0 个**、无 cookie
  2. 德国 + 点「Accept analytics」：写入 `analytics_consent=granted`，**这时两个脚本才注入**，横幅收起
  3. 德国 + 点「Decline」：写入 `analytics_consent=denied`，脚本仍 **0 个**，横幅收起
  4. 美国：`required:!1`、**不弹横幅**、脚本**自动注入**
  5. 全程使用假 ID（`G-XXXXXXXXXX` / `claritytest0`）→ 真 ID 在本地 HTML 出现 **0 次**，零污染
  真机的“国家码透传”已由台湾/新加坡访客证明（被正确判为不需同意 ✓），所以不必再去找欧洲代理。

### B. 可选 / 已决定不做

- [x] **Google 信号（Google Signals）** —— **已决定：保持关闭**（2026-09-23 确认本来就是关闭状态）。
  它只提供跨设备报告、人口统计/兴趣报告和广告再营销受众，本方案一个都不用；而且它在 EEA 还需要额外的“广告个性化”同意。保持关闭，正好与“所有广告信号恒为 denied”一致。
- [x] ~~内部流量过滤~~ —— 不需要：我们已按主机名排除了本地与预览流量，只剩"你自己访问生产"这一件事，不值得再建过滤器。
- [x] ~~在页脚加"Cookie 设置"入口~~ —— 已决定不加（撤回同意靠清 cookie）。
- [x] ~~接入 Cloudflare Web Analytics / GTM~~ —— 已决定不做（避免多套并行、避免把配置挪到网页 UI 里）。

### C. 已完成的设置（留档）

- [x] 建 GA4 属性 + Web 数据流，数据流网址 `https://qbotoexcel.com/`
- [x] 两个 ID 填入 `wrangler.jsonc` 并部署
- [x] **关闭**增强衡量里的「基于浏览器历史记录事件的页面更改」（否则每次站内跳转双计）
- [x] 数据保留期改为 **14 个月**
- [x] Clarity 建项目并验证回放可正常录制

### D. 非分析类、但相关的一件

- [x] `.agents/product-marketing.md` 已版本化 —— 2026-09-23。`.gitignore` 由 `.agents` 改为 `.agents/*` + `!.agents/product-marketing.md`（路径**不能挪**：所有 marketing 系 skill 都按这个固定路径去读它），并补上 skill 约定的 `Document version:` 头与 `## Changelog` 段。

---

## 三、这套数据要回答的四个问题

1. **哪些页面带来的是"真的会转换文件"的人**（而不只是落地就走）？
2. **转换漏斗在哪断**：选了文件却解析失败，还是解析成功但一行都没有？
3. 访客实际用哪种**源格式**（QBO / OFX / QFX）与**输出格式**（XLSX / CSV）？
4. 各页面的**结尾 CTA** 有没有人点？

**不服务这四个问题的事件，一律不加。**

---

## 四、事件

| 事件名 | 含义 | 属性 | 触发时机 |
| --- | --- | --- | --- |
| `page_view` | 页面浏览（含站内跳转） | `page_location`、`page_title` | 挂载时 + 每次路由变化（**排除 `/admin`**） |
| `file_converted` | 解析成功并产出了文件 | `source_format`、`output_format`、`row_band` | 转换成功 |
| `conversion_failed` | 转换没有产出任何行 | `reason` | 解码失败 / 结果为空 / 其它异常 |
| `cta_clicked` | 点了结尾的行动号召按钮 | `cta_location` | 共享 `CtaSection` 按钮被点击 |

### 属性取值

| 属性 | 取值 |
| --- | --- |
| `source_format` | `qbo`、`ofx`、`qfx` |
| `output_format` | `xlsx`、`csv`、`both` |
| `row_band` | `1-10`、`11-100`、`101-1000`、`1000+` |
| `reason` | `decode_error`、`empty_result`、`unknown` |
| `cta_location` | 点击发生时的路径名 |

### 自动采集的事件（不要重复造）

GA4 的**增强衡量**已经自带：`scroll`（滚动）、`outbound_click`（出站点击）、`file_download`（文件下载）。我们刻意**不**重复实现它们。

⚠️ **但必须关掉「基于浏览器历史记录事件的页面更改」**：`page_view` 由我们代码手动发送（`send_page_view: false`），那个开关开着会让每次站内跳转被算两次。

---

## 五、自定义维度（需在 GA4 后台注册后才可用）

路径：GA4 → 管理 → 数据显示 → 自定义设置 → 创建自定义维度 → 范围选**事件**。（**已于 2026-09-23 全部注册完成 ✓**）

| 名称 | 范围 | 参数名 |
| --- | --- | --- |
| 源格式 | 事件 | `source_format` |
| 输出格式 | 事件 | `output_format` |
| 行数区间 | 事件 | `row_band` |
| 失败原因 | 事件 | `reason` |
| CTA 位置 | 事件 | `cta_location` |

未注册的参数，采集到了也**在报表里查不到**。

---

## 六、转化

| 转化 | 事件 | 计数方式 |
| --- | --- | --- |
| 文件转换完成 | `file_converted` | 每次事件都计（Every event） |

在 GA4 → 管理 → 数据显示 → 事件 里标记（这个界面把它叫「关键事件」）。**目前不设转化价值**：公开转换器上还没有任何收费行为。

---

## 七、隐私（硬规则）

- **绝不发送 PII**。能进 dataLayer 的键只有上一节列出的那些；`track()` 会**只转发该事件声明过的键**，所以即使有人写错类型、把文件名传进去，也进不了上报（有单测专门守这一条）。
- `row_band` 存在的原因就是：报表能区分"小账单/大账单"，但**精确行数不出浏览器**。
- Clarity 是会话录制，所以转换器带 `data-clarity-mask="true"`：**用户选的文件名永远不会被录到**。Clarity 在 `/admin` 与 `/dashboard` **不加载**；从公开页走进这两条路径时会请它停止录制。
- 所有广告信号（`ad_storage`、`ad_user_data`、`ad_personalization`）**恒为 denied** —— 本站不投广告。

---

## 八、同意（Consent）

- **受管地区**：EEA（EU 27 + 冰岛/列支敦士登/挪威）、英国、加拿大。其它地区不弹横幅、直接采集。
- **严格模式**：受管地区在访客点"同意"之前**什么都不加载**（不使用 GA 的"无 cookie ping"）。点"拒绝"则完全不加载。
- 选择存在 `analytics_consent` cookie 里，有效期 **180 天**。站内**没有**修改入口（撤回＝清 cookie，这是明确取舍）。
- 横幅在**服务端 HTML 里就已渲染**（根 loader 解析国家 + 读 cookie），所以**不会闪烁**，也没有水合不一致。
- `requiresConsent()` 对"读不出来的值"按严格侧处理：空值、非国家码（如 Tor 的 `T1`）、以及 Cloudflare 无法定位时返回的 **`XX`**；名单之外的两字母码（如 `US`）则不受管。
- ⚠️ **解读注意**：受管地区只有点了"同意"的人才会出现在 GA 里 → **不要用 GA 的访客数推断 EEA 的真实流量**，它会系统性偏低。

---

## 九、UTM 规范

一律小写、下划线，凡是我们对外发布的链接都带上：

| 参数 | 约定 | 例 |
| --- | --- | --- |
| `utm_source` | 站点/平台 | `producthunt`、`newsletter`、`saashub` |
| `utm_medium` | 渠道类型 | `listing`、`email`、`social` |
| `utm_campaign` | 那次推广，`yyyy-mm-主题` | `2026-10-launch` |
| `utm_content` | 同一页多个素材时区分 | `hero_cta`、`footer_link` |

**绝不给站内链接打 UTM**；同一个 URL 也不要既有 `?ref=` 又有 UTM。

---

## 十、Google / Microsoft 后台设置清单

> ⚠️ **界面术语**（按 2026-09 的中文界面）：GA4 里的 **「关键事件」＝本文件说的"转化"**；**「自定义设置」＝旧译名的"自定义定义"**。找不到菜单时，用后台顶部搜索框直接搜「关键事件」或「自定义设置」最快。

这些都在两家后台，**不在本仓库**。代码侧已经完成：读 `GA_MEASUREMENT_ID` 与 `CLARITY_PROJECT_ID`，任一为空就什么都不注入，所以"ID 留空"是一个受支持的正常状态。

### GA4

| 步骤 | 位置 | 为什么 |
| --- | --- | --- |
| 建属性 + 为 `https://qbotoexcel.com` 建 **Web 数据流** | 管理 | 数据流的**测量 ID**（`G-…`）才是要填进 Worker var 的那个 —— **不是**数字的"属性 ID"或"数据流 ID" |
| 慎重选择**时区** | 建属性时 | **建完无法更改** |
| **关闭**「基于浏览器历史记录事件的页面更改」 | 管理 → 数据流 → 增强型衡量功能 | `page_view` 由我们手动发送，开着会双计 |
| 数据保留期设 **14 个月** | 管理 → 数据收集和修改 → 数据保留 | 默认只有 2 个月 |
| **关闭 Google 信号** | 管理 → 数据收集和修改 → 数据收集 | 标签已把所有广告信号置 denied |
| 标记关键事件 `file_converted` | 管理 → 数据显示 → 事件 | 见第二节 A-① |
| 注册 5 个自定义维度 | 管理 → 数据显示 → 自定义设置 | 见第五节 |
| **不要**启用 GTM | —— | 用 gtag.js 是刻意的 |

### Microsoft Clarity

| 步骤 | 位置 | 为什么 |
| --- | --- | --- |
| 为 `https://qbotoexcel.com` 建项目 | 设置 | **项目 ID**（不是账户 ID）才是要填的那个 |
| 看一眼遮罩档位 | 设置 | 转换器已经用 `data-clarity-mask` 遮住了，**默认档位就够**；想更保守可切最严档（代价：回放里所有文字都被遮掉） |
| 可选：关联 GA4 属性 | 设置 | 让回放和报表能互相跳转 |

两个后台都**不需要**配同意：受管地区不点同意，我们根本不加载标签，没有可 gate 的东西。

### 上线后第一次验证（现状：大部分已验）

1. ✅ **已验**：GA4 → 报表 → **实时** 出现真实访客与 page_view（台湾、新加坡）。标准报表要 24–48 小时才加工完，**别慌**。想看实时事件可用 Chrome 扩展 "Google Analytics Debugger"（不需要改代码）。
2. ✅ **已验**：站内跳转每次只算一次 page_view（实测：首屏 1 条 + 跳转 1 条）。
3. ✅ **已验**：真实转换 → `file_converted`（2026-09-23 实测：实时报告出现 6 次；同页 `page_view` 4 次、四个页面标题全部正确）。
4. ✅ **已验**：非受管地区访问**不弹横幅**（台湾/新加坡访客被正常记录）。若**弹了**横幅，说明国家码没透传、所有人都被当成受管 —— 那时再查平台是否把 `cf` 传给了 `getRequest()`。
5. ✅ **已验**：受管地区（见第二节 A-③；本地强制国家，5 项断言全过）。

> 你自己的生产访问**会被计入**（我们只排除了本地与预览）。如果嫌吵，可在 GA4 里按 IP 定义"内部流量"并加一条数据过滤器 —— 可选。

---

## 十一、第二阶段（计划中，未实现）

等 Pro 计划真正上线后再做：账号与收入侧事件 —— `sign_up`、`login`、`purchase_completed`、`subscription_cancelled`，以及 GA4 与支付渠道之间的对账。**先写进本文件，再动手实现。**
