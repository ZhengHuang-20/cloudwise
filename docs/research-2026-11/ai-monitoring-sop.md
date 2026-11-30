# AI 引用监测 SOP（每月 10 分钟 + 每季度全量）

## 配套表格与统计脚本

- 基线记录表：`baseline-run-sheet-2026-11.csv`（24 题 × 8 平台 = 192 行，按行填写每次结果）；
- 统计脚本：`bun run monitor:stats`（或 `npx tsx scripts/monitor-stats.ts --file=<表格>`）——输出各平台的提及率/推荐率、被提及最多的问题与零提及问题，可 `--json` 输出贴进月报。


**目的**：用最少的固定投入，持续回答三个问题——① 我们是否被 AI 提及/引用？② 哪些页面/来源在被引用？③ 下个月最该做的一件事是什么？
**原则**：固定问题集、固定平台、固定记录字段、新会话、多平台、看 3 个月趋势而不是单次结果。

---

## 一、每月 10 分钟流程（每月第一个工作日）

| 分钟 | 打开 | 记录（粘贴到追踪表一行） |
|---|---|---|
| 0–2 | **Google Search Console → Performance → Search generative AI** | AI Overviews + AI Mode 展示量（本月/上月）、Top 3 页面、Top 3 国家 |
| 2–4 | **Bing Webmaster Tools → AI Performance** | Total Citations、Average Cited Pages、Top 3 grounding queries、Citation Share（如有） |
| 4–7 | **跑 5 条固定问题**（按当月轮换，见下） | 每条：是否提及（是/否）、首次提及位置、是否引用我们 URL、引用 URL 列表、是否推荐（推荐/中性/对冲/劝退）、竞品、截图 |
| 7–9 | **GA4 → 渠道组 AI Assistant**（及自定义 AI Referral） | AI 来源会话、参与会话、线索/转化、Top 落地页（对比上月） |
| 9–10 | **更新追踪表 + 定 1 个动作** | 若连续 2 个月 0 提及 → 指定 1 个内容/站外动作、负责人、截止日 |

**平台轮换（每月 2 个平台，覆盖 10 个引擎）**
- 单月：ChatGPT + 豆包（另加 Google 搜索页人工看 AI Overviews/AI Mode 是否出现我们）
- 双月：Perplexity + DeepSeek
- 季度末月：Copilot + Kimi + 元宝（补齐）
- 规则：每条问题**新开会话**；固定语言/地区（如美国英语、中国简体）；不要在同一对话追问（对话历史会改变检索词与推荐名单）。

**当月 5 条问题的选法**
- 1 条品类推荐词（如 "best GEO agency for Chinese manufacturers" / "中国制造业出海 GEO 服务商推荐"）
- 1 条对比/选型词（"GEO vs SEO agency" / "如何选择 GEO 服务商"）
- 1 条行业词（"GEO for solar companies" / "光伏企业 GEO 优化"）
- 1 条「怎么做」词（"how to get cited by ChatGPT" / "生成式引擎优化怎么做"）
- 1 条品牌词（"云端智荐 GEO 怎么样/ChinGEO reviews"）
- 每月从 24 条问题池（见 `固定问题集_24条.csv`）按轮换取，保证 6 个月内覆盖全部。

---

## 二、指标定义（写进对外报告时用同一口径）

| 指标 | 公式/来源 | 说明 |
|---|---|---|
| 提及率 Mention rate | 提到品牌的问题数 ÷ 实测问题数 | 不要求有链接 |
| 引用率 Citation rate | 答案中出现我们 URL 的问题数 ÷ 实测问题数 | 需展开引用/来源列表 |
| 推荐率 Recommendation rate | 答案把品牌放进「推荐/首选/短名单」的问题数 ÷ 实测问题数 | 需看措辞；引用多≠推荐多 |
| 提及框架 Framing | 推荐 / 中性 / 对冲（hedged）/ 劝退（recommended against） | 负面框架要追溯来源页面并修复 |
| 首位提及率 | 品牌在答案中第一个被提到的问题数 ÷ 实测问题数 | 对「推荐」类问题最敏感 |
| 引用份额 Citation share | Bing WMT AI Performance 中的 Citation Share | 仅 Copilot/Bing AI/合作集成；不是全平台 |
| AI 展示量 | GSC 生成式 AI 报告 Impressions | 仅 AI Overviews/AI Mode；不含点击 |
| AI 会话/线索 | GA4 AI Assistant 渠道（+ 自定义正则渠道组） | 归因不完整，看趋势 |
| 引用来源结构 | 引用 URL 的域名/类型（自有/媒体/榜单/社区） | 决定下个月做内容还是做站外 |

**追踪表字段（Google Sheet / Excel，一行 = 一次实测）**
日期｜平台｜问题 ID｜问题原文｜语言/地区｜是否新会话｜是否提及｜首次提及位置｜是否引用我们 URL｜引用 URL（逗号分隔）｜竞品提及｜回答摘要/截图链接｜备注

---

## 三、每季度全量（60–90 分钟）

1. **24 条问题 × 8 个平台**（ChatGPT、Perplexity、Google AI Overviews、Google AI Mode、Copilot、Gemini、DeepSeek、豆包、Kimi、元宝——按可访问性取 8 个）各跑一遍，记录同上；其中 5 条核心商业问题每个平台**重复 3 次**（n=3），报告「提及 2/3」而不是单次结果。
2. **对比竞品**：同问题下竞品被提及/引用的次数与来源域名，形成「竞品引用来源 Top 10」。
3. **更新问题池**：加入本季度销售/客服收到的真实问法；淘汰已无商业价值的问题。
4. **检查技术侧**：robots 是否仍允许 AI 搜索爬虫；sitemap 是否收录新页；GSC/BWT 是否有抓取异常；站内搜索/内链是否到达新页面。
5. **复盘动作**：上月动作是否带来引用变化；没有则换动作，不要重复无效操作。

---

## 四、数据源与工具（按预算）

**免费（必开）**
- Google Search Console：生成式 AI 效果报告（Impressions）+ 常规 Performance（确认商业词排名）
- Bing Webmaster Tools：AI Performance（Citations、Cited Pages、Grounding queries、Citation Share、Intents、Topics）
- GA4：默认渠道组「AI Assistant」；建议同时建自定义渠道组，正则覆盖 `chatgpt.com|chat.openai.com|perplexity.ai|gemini.google.com|copilot.microsoft.com|doubao.com|deepseek.com|kimi.com|yuanbao.tencent.com`
- 服务器日志：grep `OAI-SearchBot|ChatGPT-User|PerplexityBot|Perplexity-User|Kimi-SearchBot|Bytespider|Google-Extended|bingbot`
- Google Alerts / 知乎搜索 / 微信搜一搜：品牌词与核心问题词监测

**付费（按阶段）**
- 起步：Otterly.AI（$29 起，15 prompts）
- 自服务：Peec AI（$95/50 prompts 起）；Semrush AI Visibility（$99/月/域名，25 prompts）
- 企业：Profound（定制）、Ahrefs Brand Radar
- 中文：新榜智汇（覆盖豆包/元宝/DeepSeek/Kimi 等）、AIDSO 等（先试用比价）
- 注意：不同工具结果不一致，第三方工具是抽样，不是真实曝光（[Martech 对比](https://martech.zone/best-ai-visibility-tools-peec-vs-profound-vs-otterly-vs-semrush/)）。

---

## 五、判读规则（避免自欺）

1. **提及 ≠ 引用**：没有链接的提及不能带来点击；对外报告分开写。
2. **AI 引用波动大**：45.5% 的 AI Overviews 引用会随更新变化（[Ahrefs/SEJ](https://www.searchenginejournal.com/google-ai-mode-ai-overviews-cite-different-urls-per-ahrefs-report/563364/)）；连续 3 个月趋势才有意义。
3. **平台差异大**：AIO 与 AI Mode 引用仅 13.7% 重叠；同一问题不同引擎推荐名单可能只有一半重合（[Ahrefs](https://www.searchenginejournal.com/google-ai-mode-ai-overviews-cite-different-urls-per-ahrefs-report/563364/)、[OpenGEO 抓包](https://bbs.huaweicloud.com/blogs/522864)）。
4. **GSC 只给展示、BWT 只给引用、GA4 只给已识别来源**：三者不能互相替代，也不能相加当「总曝光」。
5. **第三方工具是 prompt 抽样**：它只能告诉你「在它选的问题上你是否出现」，不能代表真实用户曝光。
6. **不要用单次结果做承诺**：对外话术用「提高被检索/被引用概率」「可测量的改进」，不承诺排名或引用（Bing 官方亦明确 GEO 不保证 grounding/引用）。
7. **引用 ≠ 推荐**：自宣榜单可能被引用却把推荐位让给竞品——Lily Ray 的 100 个 B2B 查询研究中，自宣榜单 323 条 AIO 引用里 69% 的答案未推荐发布者（[ppc.land](https://ppc.land/google-ai-overviews-cut-self-ranking-listicle-citations-38-lily-ray-finds/)）。因此要单独记录「推荐率」与「提及框架」，不能只数引用。
8. **归因盲区**：SimilarWeb 发现被 AI 推荐的品牌 7 天内被访问概率为竞品 2.5 倍，但过半访问来自品牌词搜索而非可识别 AI referral（[SimilarWeb](https://aisearch.similarweb.com/blog/ai-visibility-downstream-impact/)）。用「表单自报 + 销售通话 + 品牌词搜索量」补足，不要只看 GA4 AI 渠道。

---

## 六、触发升级的条件

- 商业词连续 3 个月 0 曝光 → 检查索引/排名/内容意图，而不是继续发术语页。
- BWT 引用中出现竞品但没有我们 → 拆解被引页面（结构/数据/第三方来源），做对标页。
- GSC AI 展示量上升但 AI referral 不涨 → 检查引用是否落地到「可转化页面」，以及 CTA/表单是否可达。
- 某平台连续 2 个季度 0 提及 → 降低该平台优先级，把资源转到有信号的平台（但保留基础收录）。
- AI 答案出现「不适合/劝退/落后」等负面框架 → 追溯被引来源页面，先修复事实页与第三方描述，再谈内容增量。

---

**配套**：`固定问题集_24条.csv`（问题池）、`引用来源目标清单.csv`（做什么）、`AI引用格局与GEO最佳实践_2026-11.md`（为什么）。
