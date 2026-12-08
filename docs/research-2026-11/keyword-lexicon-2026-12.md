# 官网 SEO / GEO 词库对照（2026-12-03）

把「客户在 Google / 百度 / Bing 里搜什么」和「客户问 ChatGPT / Perplexity / Gemini / AI 概览什么」合成一张词库，逐词落到页面。词库来自负责人 12-03 给出的六类词，本文件记录每个词由哪个页面承接、这次改了什么、哪些词明确不做。

- 选词与写作规则仍以 `docs/geo-content-guide.md`、`docs/seo-lessons.md` 为准：一页一词、先看 SERP、不为每种问法单独造页面。
- 定位不变：专注中国 B2B 出海 GEO 的服务商（`src/lib/site.ts` 的 `TAGLINE`）。不符合定位的词（本地生活、律所、SaaS、电商）不做。
- 排名跟踪表已同步：`docs/research-2026-11/rank-tracker.csv`（新增 15 行，备注「2026-12-03 词库补充」）。

状态说明：**已覆盖**＝已有页面承接；**本次新增**／**本次补强**＝这次改动；**待确认**＝需要负责人决定业务边界；**不做**＝与定位或红线冲突。

## 一、核心业务与服务交付词（商业意图，落地页）

| 词 | 承接页面 | 状态 |
|---|---|---|
| GEO优化服务 / GEO服务 | `/services/geo` | 本次补强：中文 SEO 标题改为「GEO 优化服务：出海生成式引擎优化，让 AI 推荐你的品牌」 |
| 生成式引擎优化公司 | `/services/geo` | 本次补强：标题含「生成式引擎优化」，正文新增「GEO 服务是什么」一节 |
| GEO服务商 / 出海GEO服务商 | `/geo-providers`、`/services/geo` | 已覆盖 |
| AI搜索优化 / 大模型搜索优化 / AI推荐优化 | `/services/geo`（同义说法）、`/insights/ai-search-optimization-guide` | 本次补强：服务页与术语 GEO 写明这几种叫法指同一件事 |
| GEO agency / Generative Engine Optimization agency | 首页（`GEO Agency for Chinese B2B Exporters`） | 已覆盖，首页标题跟 `TAGLINE`，不动 |
| GEO services / Generative Engine Optimization services | `/en/services/geo` | 本次补强：英文标题改为「GEO services: Generative Engine Optimization for Chinese exporters」，`<title>` 用短标题「GEO services: Generative Engine Optimization for exporters」 |
| AI SEO agency / LLM optimization services / AI visibility agency | `/en/services/geo` 正文、`/en/glossary/geo` | 本次补强：作为同义说法写进正文，不单独建页（英文为 P3，只做信任与引用载体） |

## 二、AI 平台与生态实体词（平台专项页）

| 词 | 承接页面 | 状态 |
|---|---|---|
| ChatGPT SEO / rank on ChatGPT / get cited in ChatGPT / ChatGPT 优化 / 怎么让 ChatGPT 推荐 | `/ai-platforms` | **本次新增** |
| Perplexity SEO / optimize for Perplexity | `/ai-platforms` | **本次新增** |
| Claude / Gemini / Copilot brand visibility | `/ai-platforms`（分平台小节） | **本次新增** |
| Google AI Overviews optimization / SGE optimization / AI 概览优化 | `/insights/google-ai-overviews-b2b`（主词）、`/ai-platforms`（小节，链回文章） | 已覆盖；平台页不抢这个主词 |
| ChatGPT / Gemini 怎么推荐供应商 | `/insights/how-ai-picks-suppliers` | 已覆盖，本次加链到 `/ai-platforms` |
| DeepSeek优化 / 豆包AI搜索优化 / Kimi搜索优化 / 腾讯元宝GEO / 百度AI搜索优化 | — | **待确认**。`geo-content-guide.md` 第 1 节规定对外内容只面向海外买家，不写国内 AI 平台的优化方法；主方案 4.1 第 9 条的 `/platforms/chinese-ai` 也写明要先确认「是否对外提供国内 AI 可见性服务」。确认提供之前，不建页、不在页面上承诺 |

`/ai-platforms` 的写法：一张六平台对照表（资料来源、要放行的爬虫、站长能看的数据），每格只写官方文档说过的内容并附原文链接，没说过的写「官方未公开」；再写共用底座、分平台重点、怎么测。出处与 `/insights/geo-agency-selection` 第三节一致，改一处要核对另一处。没有为每个平台单独建页：Google 的生成式 AI 优化指南提醒，为每种问法造页面可能触犯规模化滥用内容政策。等平台页有展示数据后，再评估是否把 ChatGPT 单独拆页（拆页时要有独立的信息增量）。

## 三、客户痛点与目标结果词（文章、案例、FAQ）

| 词 | 承接页面 | 状态 |
|---|---|---|
| AI search traffic drop / SEO 流量被 AI 截流 | `/insights/google-ai-overviews-b2b`（`/insights/search-console-ai-clicks` 已于 2026-12-08 下架）、`/glossary/zero-click` | 已覆盖 |
| fix AI brand hallucination / wrong brand info in ChatGPT / AI 胡说、张冠李戴 | `/insights/ai-answer-accuracy` | 已覆盖 |
| increase brand mentions in AI / AI 提及率 | `/insights/how-to-measure-geo-results`、`/glossary/ai-visibility` | 已覆盖 |
| improve AI share of voice / AI 声量份额 | `/glossary/ai-share-of-voice` | **本次新增**：定义、算法、与 Bing 引用份额 / Search Console 展示份额的口径区别 |
| how to get brand recommended by AI / 如何让 AI 主动推荐 | `/insights/ai-search-optimization-guide`、`/insights/export-geo-guide` | 已覆盖 |
| AI citation tracking / brand visibility in LLMs | `/insights/how-to-measure-geo-results`、`/insights/geo-monthly-report`、`/glossary/citation` | 已覆盖 |

## 四、对比与概念教育词

| 词 | 承接页面 | 状态 |
|---|---|---|
| GEO vs SEO / Generative Engine Optimization vs SEO / GEO和SEO有什么区别 | `/insights/geo-vs-seo` | 已覆盖；本次补关键词 `generative engine optimization vs SEO` |
| AEO vs GEO | `/glossary/aeo` | 已覆盖 |
| Is SEO dead because of AI / AI 时代 SEO 还有用吗 | `/insights/geo-vs-seo`（FAQ「GEO 能替代 SEO 吗？」） | 已覆盖；本次补关键词 |
| how AI changes B2B SEO | `/insights/google-ai-overviews-b2b`、`/insights/geo-agency-selection` | 已覆盖 |
| GEO优化有用吗 / 企业要不要做GEO | `/services/geo`（新 FAQ）、`/insights/ai-search-self-test-decision` | 本次补强：服务页新增 FAQ「GEO 优化有用吗？哪些企业值得做？」，指向「什么情况下不建议做 GEO」 |

## 五、垂类行业与业务场景词

| 词 | 承接页面 | 状态 |
|---|---|---|
| B2B GEO services / GEO for manufacturing / exporters / 外贸工厂 GEO | `/solutions/manufacturing`、`/insights/export-geo-guide` | 已覆盖 |
| 独立站 GEO / 跨境 AI 搜索优化 | `/services/website`、`/insights/export-geo-guide` | 已覆盖 |
| 光伏、储能、机械、汽配、PCB、医疗器械、环保 | `/solutions/*` 共 8 页 | 已覆盖 |
| GEO for healthcare | `/solutions/medical`（医疗器械出海） | 已覆盖（只做器械制造出海，不做医院与诊所） |
| GEO for SaaS / local business / law firms / e-commerce / 本地生活 | — | **不做**：不在「中国 B2B 出海」定位内；做了会稀释实体认知（参见主方案 1.1「Google 把站点归入通用技术站」） |

## 六、价格、选型与工具词（高意向）

| 词 | 承接页面 | 状态 |
|---|---|---|
| GEO优化多少钱 / GEO服务报价 / how much does GEO cost / GEO agency pricing | `/geo-pricing` | 已覆盖：只写费用构成与两种合作方式，不写金额（站点规则） |
| GEO服务商怎么选 / how to choose a GEO agency | `/geo-providers`、`/insights/geo-agency-selection` | 已覆盖 |
| best GEO agencies / GEO 服务商排名 | `/insights/geo-agencies-public-info`（按公开信息对比） | **不做自排名榜单**（主方案第 10 节止损清单；《广告法》第九条绝对化用语） |
| GEO audit / AI visibility audit / GEO诊断 / AI搜索可见度检测 | `/audit` | 已覆盖；本次中文描述补「GEO 诊断」 |
| GEO tools / best GEO tracking tools / GEO监测工具 | `/audit`、`/insights/how-to-measure-geo-results`、`/insights/geo-monthly-report` | 部分覆盖。第三方监测工具的横向对比需要逐一核实功能与口径，作为下一篇选题候选，未写 |

## 页面布局速查（本次后的状态）

| 页面类型 | 承接的词群 | 页面 |
|---|---|---|
| 首页与核心服务页 | 服务交付词 + 行业词 | `/`、`/services/geo`、`/services/website`、`/services/seo`、`/services/ai-customer-service` |
| 平台专项页 | ChatGPT / Perplexity / Gemini / Copilot / Claude | `/ai-platforms`（新） |
| 方法论与文章 | GEO vs SEO、痛点与结果词 | `/insights/*`、`/glossary/*` |
| 免费诊断 / 工具页 | GEO audit、AI 可见性检测 | `/audit` |
| 选型与费用 | 服务商怎么选、多少钱 | `/geo-providers`、`/geo-pricing` |
| 行业方案与案例 | 行业词 + 效果词 | `/solutions/*`、`/cases/*`（案例数字只用 `docs/fact-check.md` 里已核实的） |

## 需要负责人决定

1. **国内 AI 平台**（DeepSeek、豆包、Kimi、元宝、百度 AI 搜索）：是否对外提供这类可见性服务。提供的话需要同时改 `geo-content-guide.md` 第 1 节、测评的平台范围说明与知识库；不提供则这组词继续不做。
2. **GEO 监测工具对比**：是否写一篇第三方工具横向对比（需要试用账号或公开文档逐项核实）。
3. **ChatGPT 单独拆页**：平台页上线观察 90 天后，按 Search Console / Bing 的展示词决定。
