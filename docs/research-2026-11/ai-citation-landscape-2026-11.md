# AI 引用格局与 GEO 最佳实践调研（2026-11）

**服务对象**：云端智荐 / ChinGEO（https://chingeo.com），专注中国 B2B 出海 GEO 的服务商
**调研范围**：ChatGPT、Perplexity、Google AI Overviews / AI Mode、Bing Copilot、Gemini、DeepSeek、豆包、Kimi、腾讯元宝
**核心问题**：AI 在回答「中国/制造业 GEO 服务商推荐」「怎么做 GEO」「找谁做 AI 搜索优化」时引用谁？我们能争哪些引用位？2025–2026 哪些打法有证据？怎么低成本监测？
**数据截止**：2026-11-29。所有事实性结论均附来源 URL；证据强弱分级见第 1 节。

---

## 0. 结论先行（TL;DR）

1. **AI 答案的引用由「检索层」决定**：页面先要进入对应引擎的索引/候选集，才有被引用资格。Google 官方明确说 AI Overviews/AI Mode 没有额外技术要求、没有特殊优化（[Google AI features 文档](https://developers.google.com/search/docs/appearance/ai-features)）；Ahrefs 对 400 万个 AI Overviews 引用 URL 的分析显示，37.1% 同时排在自然搜索前 10，36.7% 根本不在前 100（靠 query fan-out 的子问题被引用）（[Ahrefs](https://ahrefs.com/blog/ai-overview-citations-top-10/)）。
2. **站外品牌提及是 AI 可见性最强的相关因素**：Ahrefs 7.5 万品牌研究发现品牌全网提及与 AI Overviews 可见性的相关系数为 0.664，外链只有 0.218，前三名全是站外因素（提及、锚文本提及、品牌搜索量）；提及最多的品牌获得的 AI Overviews 提及量可达下一档的 10 倍（[Ahrefs 品牌研究](https://ahrefs.com/blog/ai-overview-brand-correlation/)）。ChinGEO 目前「站外几乎没有外链与第三方提及」，这是 0 曝光的结构性原因。
3. **不同引擎引用的来源差异巨大，必须分平台打**：同一问题，Google AI Overviews 与 AI Mode 的引用 URL 只有 13.7% 重叠；Wikipedia 在 AI Mode 引用中占 28.9%、在 AI Overviews 中占 18.1%；Quora 在 AI Mode 多 3.5 倍；YouTube 是 AI Overviews 最常被引来源（[Ahrefs/Search Engine Journal](https://www.searchenginejournal.com/google-ai-mode-ai-overviews-cite-different-urls-per-ahrefs-report/563364/)）。Profound 对 2700 万条引用的统计：ChatGPT 机构类来源（含 Wikipedia）占 15.3%，Perplexity 社交类（Reddit 等）占 19.4%，Copilot 媒体类占 33%（[Profound](https://www.tryprofound.com/blog/enhanced-citation-categories)）。
4. **「推荐/榜单」类问题最吃第三方内容，而不是服务商官网**：Wix AI Search Lab 分析 7.5 万个 AI 答案、100 万+ 引用：清单体（listicle）占 21.9%、文章 16.7%、产品页 13.7%，三类合计 52%；商业意图问题中清单体占 40.9%；专业服务领域 80.9% 的引用来自**第三方**榜单文章，自宣榜单只占 19.1%（[Search Engine Land 报道](https://searchengineland.com/ai-citations-favor-listicles-articles-product-pages-study-472364)）。我们在中文 SERP 上观察到的「GEO 服务商推荐」正是被投稿型榜单垄断（见 3.4）。
5. **内容要「可被引用」**：KDD'24 的 GEO 论文（同行评审）测得引语 +40.9%、统计数据 +30.6%、引用来源 +27.5%，关键词堆砌 −8.3%；但 2026 年 10 月的预印本审计指出该实验的 30–40% 提升来自「5 文档冻结沙盒」的失真，真实多引擎复现中正文改写收益为 0，检索排名的影响约为页面格式的 11.4 倍（[原论文](https://arxiv.org/abs/2311.09735)、[CXL 数据表](https://cxl.com/blog/generative-engine-optimization-geo-what-it-is-and-what-the-research-says-works/)、[2026 审计](https://zenodo.org/records/23605043)）。**结论：证据型内容值得做，但它是「提高被引用概率」的加成，不是绕过 SEO 的捷径。**
6. **首段与结构仍然重要**：CXL 对 100 条 AI Overviews 引用的映射显示 55% 的引用段落来自页面前 30%；Kevin Indig 对 18,012 条 ChatGPT 引用的研究为 44.2%（[CXL](https://cxl.com/blog/generative-engine-optimization-geo-what-it-is-and-what-the-research-says-works/)）。Google 说不需要为 AI 刻意「分块」，但 Bing/Copilot 官方明确建议用自包含 Q&A、列表、表格、清晰 H2/H3（[Microsoft 指引](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)）——**以人可读为前提的模块化结构，是多引擎最大公约数。**
7. **llms.txt 没有官方支持证据，不应作为投入重点**：Google 官方指南直接说 Google Search「不使用」llms.txt 等特殊文件，并把它列为可以忽略的「AEO/GEO hacks」（[Google AI 优化指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）；Ahrefs 分析 13.7 万个域名，97% 的 llms.txt 文件在 2026 年 5 月收到 0 次请求，没有任何 AI bot 会去寻找不存在的 llms.txt（[Ahrefs](https://ahrefs.com/blog/llmstxt-study/)）。保留现有文件即可，不要为它继续投入。**补充：截至 2026-11，没有任何主流 AI 搜索/答案引擎公开声明会读取第三方 llms.txt；OpenAI、Anthropic、Google 给自己的开发者文档站发布 llms.txt 属于「发布侧」行为，不等于「消费侧」支持（[llmstxt.org v2.1](https://llmstxt.org/)）。**
8. **中文生态的引用偏好几乎是「平台分发」问题**：知乎与 DeepSeek 已官方合作（回答中标注知乎来源并可跳转原文，[凤凰网](https://i.ifeng.com/c/8yOa8B0mkJ0)）；腾讯元宝接入微信公众号、视频号、腾讯新闻（[媒体报道](https://m.163.com/dy/article/LBFK1IHV051180F7.html)）；Kimi 有官方爬虫文档（KimiBot/Kimi-User/Kimi-SearchBot，[Kimi](https://www.kimi.ai/policies/kimi-crawlers)）；豆包依赖字节生态（第三方实测指向 CSDN/今日头条/搜狐/抖音）。中文侧没有官方「引用偏好」文档，只有第三方实测（新榜、OpenGEO、腾讯云社区，见第 5 节，可信度需打折）。
9. **度量已经有一方数据**：Google Search Console 的「生成式 AI 效果报告」只给 AI Overviews/AI Mode 的**展示量**（Impressions），不含点击（[Google 帮助](https://support.google.com/webmasters/answer/16984139)）；Bing Webmaster Tools 的 AI Performance 给 Copilot/Bing AI 答案/合作集成的**引用次数、被引页面、grounding 查询、引用份额**（[Bing 官方博客](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)）；GA4 新增默认渠道组「AI Assistant」，自动识别 ChatGPT/Gemini/Claude/Perplexity 等来源（[Google Analytics 帮助](https://support.google.com/analytics/answer/9164320)）。**10 分钟/月的 SOP 见第 6 节与独立文件。**
10. **对 ChinGEO 最优先的 3 件事**：① 把英文站做成「行业 × 问题」的可检索资产（光伏/储能/PCB/汽配/医疗/机械 6 个行业页 + 选型对比页 + 可核验的方法论/样例报告）；② 3 个月内拿下 Clutch/DesignRush/GoodFirms 等目录 + 知乎/公众号/CSDN/头条的实体存在 + Bing/百度/搜狗/头条站长平台收录；③ 用第三方榜单/行业媒体/专家引语制造「站外提及」，因为没有提及就没有 AI 推荐（Ahrefs 0.664）。**不要**再靠术语页和 llms.txt 冲商业词。

**2026 年必须知道的两个反向变化**：① **格式在变**：2026-08 ChatGPT 5.6 上线后，清单体在 ChatGPT 引用中的占比从 15.77% 降到 7.80%（−50.5%）、对比页从 9.08% 降到 6.17%（−32.1%），`site:`/「official」类检索上升，自有/一手来源权重上升（Peec AI 数据，经 Lily Ray 转述：[heybuffy](https://heybuffy.com/blog/is-chatgpt-citing-fewer-listicles)、[lovedby](https://www.lovedby.ai/blog/ai-search-news-september-2026)）；Google AI Overviews 也在 2026-09 把「自排名榜单」的引用削减 38%（[ppc.land 报道 Lily Ray 研究](https://ppc.land/google-ai-overviews-cut-self-ranking-listicle-citations-38-lily-ray-finds/)）。② **「被引用」≠「被推荐」**：Lily Ray 对 100 个 B2B「best software」查询的分析发现，自宣榜单获得的 323 条 AI Overviews 引用中，224 条（69%）的答案最终没有推荐发布者、而是推荐了竞品（[ppc.land](https://ppc.land/google-ai-overviews-cut-self-ranking-listicle-citations-38-lily-ray-finds/)）。**结论：榜单/对比页仍要做，但目标应是「被第三方引用/进入第三方榜单」，而不是自吹自擂；推荐由站外共识决定。**

---

## 1. 方法与证据分级（先看这一节，避免把营销话术当结论）

本报告的证据分四级，正文中会标注：

| 级别 | 类型 | 例子 | 使用方式 |
|---|---|---|---|
| A | 平台官方一手文档 | Google Search Central、Bing Webmaster Guidelines、OpenAI/Perplexity/Kimi 爬虫文档 | 作为「规则」引用；平台自述也可能变化，需定期复核 |
| B | 大样本/同行评审/可复核研究 | KDD'24 GEO 论文、Ahrefs 400 万/7.5 万样本研究、Profound 2700 万引用、Wix 7.5 万答案、Search Engine Land/SEJ 报道 | 作为「趋势与量级」引用；注意相关性≠因果 |
| C | 第三方小样本实测 | SEJ 单人 Perplexity 抓包（8 次）、OpenGEO 5 引擎抓包、腾讯云社区六引擎自测、新榜监测 | 作为「方向性提示」，必须标注样本限制 |
| D | 服务商自述/营销文 | 各类 GEO 服务商榜单、厂商博客、付费投稿 | 只用于「SERP 里有什么」，不作为事实依据 |

三个重要提醒：
- **web_search 不是 AI 答案**。本报告用 web_search 观察某类问题「能检索到什么」，用来推断 AI 的候选来源池，但不能等同于 ChatGPT/豆包的实际引用。真正的引用要用固定问题集实测（第 6 节）。
- **AI 答案高度不稳定**：Ahrefs 发现 45.5% 的 AI Overviews 引用会随更新变化（[Search Engine Journal 引述](https://www.searchenginejournal.com/google-ai-mode-ai-overviews-cite-different-urls-per-ahrefs-report/563364/)）；有第三方监测称 2026 年 8 月 Reddit 在 ChatGPT Search 的引用份额 4 天内下降 86.4%（原因未确认，[第三方综述](https://linksurge.jp/blog/en/chatgpt-search-architecture-2026/)）。单次抽样不可下结论，必须固定问题集、多平台、重复测量。
- **中文 AI 平台没有公开的引用偏好文档**。除 Kimi 爬虫页、知乎×DeepSeek 合作外，豆包/元宝/DeepSeek 的抓取与引用机制均无官方说明；第 5 节的第三方实测仅作方向参考。

---

## 2. 机制：AI 如何决定引用谁

### 2.1 统一链路：抓取/索引 → 检索（query fan-out）→ 选择/引用 → 推荐与点击

- **Google 官方**：AI Overviews/AI Mode 使用 RAG（检索增强生成，也叫 grounding）+ query fan-out（把用户问题拆成多个并发子查询去检索），基于核心 Search 排名系统从索引中取页面，再生成回答并给出可点击链接；**没有额外技术要求，也没有特殊优化**（[Google AI features](https://developers.google.com/search/docs/appearance/ai-features)）。页面必须被索引且允许显示 snippet，才可能成为 AI 功能的支持链接。
- **Bing 官方**：Bing 与 Copilot 的搜索体验「依赖与经典搜索相同的抓取、索引、排名基础」，SEO 最佳实践同样支持 AI 资格；GEO 关注的是「内容在 AI 回答中被 grounding/引用的资格」，但「GEO 不保证被 grounding 或引用」（[Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)）。
- **Perplexity**：检索优先（retrieval-first），每次都实时检索；官方爬虫文档明确 `PerplexityBot` 用于「在搜索结果中展示和链接网站」，`Perplexity-User` 处理用户发起的访问（用户触发时通常不遵守 robots.txt）（[Perplexity 文档](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)）。
- **ChatGPT**：`OAI-SearchBot` 用于让网站在 ChatGPT 搜索功能中被展示；站点若禁止 OAI-SearchBot 将不会出现在 ChatGPT 搜索答案中（但仍可能作为导航链接）；`ChatGPT-User` 是用户触发的访问，不用于决定 Search 收录（[OpenAI 文档](https://developers.openai.com/api/docs/bots)）。OpenAI 官方称 ChatGPT 搜索「使用第三方搜索提供方以及合作伙伴直接提供的内容」（[OpenAI 帮助](https://help.openai.com/en/articles/9237897-chatgpt-search)、[发布公告](https://openai.com/index/introducing-chatgpt-search/)）；第三方分析（Peec AI 2026-09）称 ChatGPT 同时使用 Bing、Google 与自建索引（内部实验名被其称为 "Labrador"，OpenAI 未确认）（[Peec AI](https://peec.ai/blog/chatgpt-built-its-own-search-index)、[第三方综述](https://linksurge.jp/blog/en/chatgpt-search-architecture-2026/)）。**实务结论：Bing + Google 双收录 + 允许 OAI-SearchBot，是覆盖 ChatGPT 的稳妥组合。**
- **中文引擎**：Kimi 官方区分 KimiBot（训练）、Kimi-User（用户触发）、Kimi-SearchBot（搜索索引，禁止后网站不会出现在 Kimi 搜索结果）（[Kimi](https://www.kimi.ai/policies/kimi-crawlers)）；豆包的字节系爬虫通常以 `Bytespider` 识别，但**未见字节官方爬虫文档**（第三方汇总与讨论：[open2ai 爬虫 UA 表](https://open2ai.cn/geo/guides/crawler-ua.html)、[Crawlerpeek](https://crawlerpeek.com/bots/bytespider)）；DeepSeek 与腾讯元宝未见官方独立通用爬虫说明，第三方认为分别依托合作搜索索引与搜狗/公众号生态（[open2ai](https://open2ai.cn/geo/guides/crawler-ua.html)，该表把 Kimi 误判为无独立爬虫，已被 Kimi 官方文档纠正——说明第三方指南必须交叉验证）。

### 2.2 各引擎的引用偏好差异（有数据的部分）

| 引擎 | 检索基础（官方/证据） | 引用组合（Profound 2700 万引用，[来源](https://www.tryprofound.com/blog/enhanced-citation-categories)） | 额外的关键证据 |
|---|---|---|---|
| ChatGPT | 第三方搜索提供方 + 自有索引实验（未确认） | 品牌自有 54% / 媒体 25% / 机构 15% / 社交 5% | ChatGPT 机构引用占 15.3%，主要来自 Wikipedia；品牌相关提问中 Reddit 占其引用 8% |
| Google Gemini | Google 索引 | 品牌 73% / 媒体 18% / 机构 6% / 社交 2% | 品牌自有内容占比最高的一档 |
| Google AI Overviews | Google 索引 + fan-out | 品牌 69% / 媒体 17% / 机构 7% / 社交 7% | YouTube 是最常被引来源；仅 11% 的回答无引用（[Ahrefs](https://ahrefs.com/blog/ai-overviews-vs-ai-mode/)） |
| Google AI Mode | Google 索引 + fan-out | 品牌 68% / 媒体 18% / 机构 7% / 社交 7% | Wikipedia 28.9%、Quora 3.5 倍、健康站约 2 倍于 AIO；回答长约 4 倍、实体 3.3 个 vs 1.3 个（[Ahrefs](https://ahrefs.com/blog/ai-overviews-vs-ai-mode/)） |
| Perplexity | 自有索引（PerplexityBot） | 品牌 57% / 媒体 19% / 机构 5% / 社交 19% | 社交引用 19.4%，Reddit 权重高；第三方单用户抓包显示「检索≠引用」，YouTube 常被引而 Reddit 常被检索却少被引（[SEJ](https://www.searchenginejournal.com/how-perplexity-actually-picks-sources-i-read-the-stream-not-the-answers/583769/)，样本仅 8 次，方向性） |
| Microsoft Copilot | Bing 索引（官方：Copilot 由 Bing 搜索索引驱动，[Microsoft](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)） | 品牌 59% / 媒体 33% / 机构 6% / 社交 3% | 媒体占比最高的主流引擎；BWT 可看引用数据 |

> 注：Profound 的「品牌」包含品牌自有站群、竞品与其他企业站，不等于「官网自引」；同一研究显示行业差异很大：制造业 56% 品牌 / 29% 媒体 / 10% 机构 / 5% 社交；半导体与电子 54% / 32% / 6% / 8%；建筑与开发 80% / 8% / 8% / 5%（[Profound](https://www.tryprofound.com/blog/enhanced-citation-categories)）。**对 ChinGEO 的含义：制造业/电子类客户有约 29–32% 的引用来自媒体，这是第三方公关能直接争夺的份额。**

### 2.3 检索与引用是两件事

- Ahrefs 对 140 万条 ChatGPT prompt 的分析：被检索页面约一半最终被引用；来自专门 Reddit 源的页面只有 1.93% 被引用，而「被检索但没被引用」的页面中 67.8% 来自 Reddit；标题/URL 与 ChatGPT 生成的子问题越接近、URL 越清晰描述，被引用概率越高（[Ahrefs 研究，经 SEJ 报道](https://www.searchenginejournal.com/chatgpt-often-retrieves-but-rarely-cites-reddit-pages-data-shows/572243/)）。
- Perplexity 的检索结果先进入候选集，再由模型决定是否加内联引用；比较/榜单意图下，近期「best X 2026」清单、官网对比页、changelog 更容易被引（[SEJ 单用户抓包](https://www.searchenginejournal.com/how-perplexity-actually-picks-sources-i-read-the-stream-not-the-answers/583769/)，方向性）。
- **实务含义**：① 先争取进入候选集（SEO/Bing/IndexNow/站点可抓取）；② 再优化「被选中」（子问题匹配、首段答案、可引用证据、清晰标题与 URL）；③ 最后才是「被推荐」（品牌实体与第三方背书）。

---

## 3. 引用来源格局：AI 答案在「GEO 服务商推荐」类问题上引用谁

### 3.1 英文买家问题的 SERP 观察（2026-11 用 web_search 模拟检索）

用英文问了 5 类问题（best GEO agency for Chinese manufacturers / who to hire for AI search optimization China export / GEO service provider China manufacturing / GEO agency solar / how to choose a GEO agency），返回的候选来源集中在：

| 来源类型 | 观察到的具体站点 | 含义 |
|---|---|---|
| 目录/榜单平台 | Clutch 的 GEO 分类页（[clutch.co/seo-firms/generative-engine-optimization](https://clutch.co/seo-firms/generative-engine-optimization)）、DesignRush 的 AI/GEO 榜单（[designrush](https://www.designrush.com/agency/digital-agencies/ai-digital-services)）、Forbes Business Council 的选型文（[Forbes](https://www.forbes.com/councils/forbesbusinesscouncil/2026/04/20/how-to-pick-the-best-geo-agency-in-2026/)） | 「best agency」类答案最可能引用的位置；Wix 研究显示专业服务 80.9% 引用来自第三方榜单 |
| 同业服务商行业页 | Skyfield Digital（solar，[链接](https://skyfielddigital.com/industries/solar-energy/)）、Claneo（能源，[链接](https://www.claneo.com/en/industries/energy-utilities/)）、Fuel Online（工业制造，[链接](https://fuelonline.com/industries/manufacturing-marketing/industrial-companies/ai-seo-aeo-geo-agency/)） | 说明「行业 × 服务」落地页是英文 AI 搜索的常见候选；ChinGEO 的 `/services/geo` 缺行业长尾 |
| 中国出海 GEO 榜单（投稿型） | 未央网（清华金融科技研究院孵化平台，[链接](https://www.weiyangx.com/485365.html)）、IT之家投稿（[链接](https://www.ithome.com/1/021/026.htm)）、eNet 硅谷动力（[链接](http://enet.com.cn/article/2026/1124/A202611241279967.html)）、北京科技报（[链接](http://www.bkmedia.cn/staff/Index/detail?id=944147739242291200)） | 内容形态是服务商自述式排名，可核验性弱；但这类页面确实占据「中国 GEO 服务商推荐」的检索位 |
| 垂直榜单/工具文 | Locafy（如何挑 GEO 服务，[链接](https://www.locafy.com/blog/generative-engine-optimization-services)） | 选型指南类内容有引用位 |

**注意**：以上是搜索候选，不等于 ChatGPT/Perplexity 的实际引用。需要用固定问题集实测（第 6 节）验证哪些站真的被 AI 引用。

### 3.2 中文买家问题的 SERP 观察

用中文问了 5 类问题（中国 B2B 出海 GEO 服务商推荐 / 制造业 GEO 优化公司哪家好 / AI 搜索优化服务商怎么选 / 外贸企业 GEO 优化服务商排名 / 生成式引擎优化公司推荐 2026），返回的候选几乎被「投稿/榜单型」文章覆盖：

- 未央网（清华金融科技研究院孵化）：[外贸B2B GEO服务商场景适配研究报告](https://www.weiyangx.com/484470.html)
- IT之家投稿：2026 出海 GEO 服务商推荐（[链接](https://www.ithome.com/1/021/026.htm)）
- eNet 硅谷动力：中国品牌出海 GEO 服务商生态图谱（[链接](http://enet.com.cn/article/2026/1124/A202611241279967.html)）
- 北京科技报：中国外贸 B2B GEO 服务商全景（[链接](http://www.bkmedia.cn/staff/Index/detail?id=944147739242291200)）
- 纳视投稿：GEO 服务商分层研究（[链接](https://nasaeye.com/tougao/9566.html)）
- 新榜有赚：国内 GEO 优化市场洞察（[链接](https://a.newrank.cn/trade/news/11599)）
- 极客公园：B2B 制造业 GEO/SEO 口碑榜（[链接](https://www.geekpark.net/news/369236)）
- 百度百科：多家 GEO 服务商词条（如[威库宝](https://baike.baidu.com/item/%E5%A8%81%E5%BA%93%E5%AE%9D%EF%BC%88%E6%B7%B1%E5%9C%B3%EF%BC%89%E7%BD%91%E7%BB%9C%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8/20616337)）
- 知乎：已有大量 GEO 内容，包括第三方研究《爱分析 2026 中国 GEO 服务商全景图：31 家厂商》（[知乎专栏](https://zhuanlan.zhihu.com/p/2071245385767587871)）、信通院评测相关文章（[链接](https://zhuanlan.zhihu.com/p/2068081223361093661)）

**判断**：中文「GEO 服务商推荐」是一个**低质量内容饱和、但高商业价值**的检索场。进入门槛低（投稿/榜单/百科），但可信内容稀缺。ChinGEO 的机会不是再发一篇自吹榜单，而是：
1. 进入**第三方可核验**的榜单/报告（信通院评测、爱分析/艾瑞/易观报告、行业媒体案例）；
2. 自己发布**可核验的选型方法论**（标准、流程、样例交付物），成为被 AI 引用的「判断依据」而非「又一个服务商」；
3. 在知乎/公众号/CSDN 建立「制造业出海 GEO」的专业内容资产，承接 DeepSeek/元宝/Kimi 的检索。

### 3.3 内容格式偏好：什么类型的页面更容易被引用

（表中数据来自 2025–2026 不同时间点；2026-08 后 ChatGPT 的格式偏好发生明显变化，见本节末尾「格式波动」。）

| 格式 | 证据 | 对 ChinGEO 的用法 |
|---|---|---|
| 清单体/榜单（best X、top N） | 占全部 AI 引用 21.9%，商业意图问题 40.9%；专业服务领域第三方榜单占 80.9%（[Wix/SEL](https://searchengineland.com/ai-citations-favor-listicles-articles-product-pages-study-472364)） | 做「GEO agency for solar companies」类行业榜单（自身可被收录其中）、「如何选 GEO 服务商」清单；争取进入第三方榜单 |
| 对比页（X vs Y） | 比较意图下官网对比页/近期榜单最易被引（Perplexity 抓包，[SEJ](https://www.searchenginejournal.com/how-perplexity-actually-picks-sources-i-read-the-stream-not-the-answers/583769/)）；对比类 prompt 占 AI 引用较高比例（第三方汇总：[airanklab](https://www.airanklab.com/it/blog/content-formats-ai-citations)） | 做「GEO vs SEO」「自建团队 vs 外包 GEO」「China agency vs 海外 agency」对比页（不点名贬低竞品） |
| 产品/服务页 | 占引用 13.7%（Wix/SEL） | 服务页要写清交付物、流程、适用行业、可核验案例 |
| 文章/教程 | 占引用 16.7%；信息型问题中文章占 45.5%（Wix/SEL） | 方法论、术语解释、操作步骤；但别只写术语（当前 GSC 全是技术科普词，商业词 0 曝光） |
| 视频（YouTube） | AI Overviews 最常被引来源（[Ahrefs](https://ahrefs.com/blog/ai-overviews-vs-ai-mode/)）；Writesonic 2,007 品牌研究：YouTube 提及带来 3.19 倍 AI 答案出现概率（相关性） | 做 3–5 个「如何做制造业 GEO」「AI 可见性测评演示」视频，中英字幕 |
| 论坛/社区（Reddit/Quora） | Perplexity 社交引用 19.4%；Quora 在 AI Mode 多 3.5 倍；但 ChatGPT 对 Reddit「多检索、少引用」（Ahrefs） | 用于建立第三方口碑与共识，不指望直接引用；不要在 Reddit 硬广 |

**格式波动（2026-08 起，必须按引擎区分）**：ChatGPT 5.6 上线后，清单体在 ChatGPT 引用中的占比从 15.77% 降至 7.80%（−50.5%）、对比页从 9.08% 降至 6.17%（−32.1%），同时 `site:` 与「official」类检索上升，指向一手/自有来源（Peec AI 数据，经 Tomek Rudzki 与 Lily Ray 转述：[heybuffy](https://heybuffy.com/blog/is-chatgpt-citing-fewer-listicles)、[lovedby](https://www.lovedby.ai/blog/ai-search-news-september-2026)）；Google AI Overviews 在 2026-09 对自排名榜单的引用也下降 38%（[ppc.land 报道 Lily Ray 研究](https://ppc.land/google-ai-overviews-cut-self-ranking-listicle-citations-38-lily-ray-finds/)）。**因此：清单/对比仍要做（Google/Perplexity/Gemini 仍吃，且对真人转化有用），但不要把它当 ChatGPT 的唯一策略；把「官方/一手」页面（服务页、方法论、原创数据、案例）当作长期资产。**

**引用 ≠ 推荐（可见性阶梯）**：检索 → 引用 → 提及 → 推荐是四件事。Profound 11.8 亿条引用显示全球约 57% 的引用落在公司自有站点（ChatGPT 47%、Gemini 69%）（[Profound 2026-07](https://www.tryprofound.com/blog/where-do-ai-citations-come-from)）；但「推荐」主要取决于站外共识（评测、论坛、分析师、媒体）。Lily Ray 的 100 个 B2B 查询研究：自宣榜单获得的 323 条 AI Overviews 引用中，69% 的答案没有推荐发布者（[ppc.land](https://ppc.land/google-ai-overviews-cut-self-ranking-listicle-citations-38-lily-ray-finds/)）。**对 ChinGEO 的含义：榜单/对比页用来「被引用/被第三方收录」，推荐要靠 Clutch/DesignRush/行业媒体/知乎共识。**

### 3.4 「我们能争的引用位」分层（详细目标清单见配套 CSV）

**A 层：0–3 个月必须拿下的「资格位」**
1. **搜索引擎收录**：Google（Search Console）、Bing（BWT + IndexNow）、百度（搜索资源平台）、搜狗（站长平台）、头条（搜索站长平台，覆盖豆包/头条/抖音搜索）。这是所有 AI 引用的前置条件。
2. **国际目录/榜单**：Clutch GEO 分类、DesignRush、GoodFirms、Sortlist。获取方式：免费/付费 listing，需公司资料、案例、评价。
3. **中文平台实体**：知乎机构号 + 15 个高意图回答、微信公众号（元宝来源）、CSDN 企业号/专栏（豆包/DeepSeek 技术来源）、头条号/抖音企业号（豆包/头条系）。
4. **官网商业意图页**：6 个行业页（光伏、储能电池、PCB/电子、汽车零部件、医疗器械、机械设备）+「如何选中国 GEO 服务商」+「GEO vs SEO」+「AI 可见性测评」落地页。

**B 层：3–6 个月建立的「信任位」**
5. **第三方行业媒体/榜单**：pv-magazine、ESS News、Energy-Storage.news、I-Connect007/PCB007、Medical Device Network、Automotive News 等（投稿/专家引语）；国内：北极星太阳能光伏网、高工锂电、中国储能网、电子发烧友、中国工控网、医疗器械行业媒体。
6. **专家引语平台**：Qwoted、Help a B2B Writer、Featured（免费/低成本获取媒体引用）。
7. **实体词条**：百度百科、搜狗百科、企查查/天眼查（需可核验资料）；Wikidata/Crunchbase（长期）。
8. **可信度背书**：中国信通院 GEO 服务可信专项评测（[官方入口](https://aihub.caict.ac.cn/docs/uLrJj8N8FjrK)）、爱分析/艾瑞/易观 GEO 报告样本、行业协会/展会（SNEC、CIES、Intersolar、RE+、广交会）。
9. **视频/LinkedIn**：YouTube 频道 + LinkedIn 公司页/创始人内容（B2B 决策者来源）。

**C 层：6–12 个月的「放大位」**
10. 原创数据/年度报告（最强护城河：被媒体和 AI 反复引用的一手统计）。
11. 播客/网络研讨会/联合白皮书。
12. Wikipedia（需独立关注度，禁止自建，见风险节）。
13. G2/Capterra/TrustRadius（适合 AI 客服产品线，不适合 GEO 服务本身）。

### 3.5 与 ChinGEO 现状对照（为什么现在是 0 点击）

把任务给出的现状（近 3 个月 GSC：0 点击、约 38 次曝光、只有 10 条查询且全部是技术科普词；商业意图词零曝光；站外几乎没有外链与第三方提及）放进上面的框架，结论是：

1. **不是「GEO 没做对」，而是商业意图资产与站外实体都不存在**：术语页覆盖的是低商业意图技术词（export core web vitals、ai crawlers、entity meaning in kannada 等），本身搜索量小且不指向采购；4 个服务页缺行业长尾、内链与第三方提及支撑，搜索/AI 都没有理由把它们排上来。
2. **站外零提及 = AI 答案里不会出现你**：Ahrefs 7.5 万品牌研究显示品牌提及与 AI Overviews 可见性相关 0.664、外链仅 0.218（[Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/)）；新品牌在「推荐类」问题上的候选来源主要是第三方榜单/媒体/社区（Wix：专业服务 80.9% 来自第三方榜单）。
3. **现有技术底座（llms.txt/Markdown/JSON-LD）不是当前瓶颈**：Google 官方不要求、llms.txt 实测几乎无人读、JSON-LD 不保证引用；它们解决「可解析」，不解决「被检索到」「被第三方提到」。
4. **中文侧可能根本没被收录**：现有 GSC 查询全为英文，说明中文页在 Google 无表现；百度/搜狗/头条是否收录未知——而元宝/豆包的部分来源依赖这些索引（第三方推断）。第 1 周应先做收录核查。
5. **需要先验证的 3 个假设**（不要拍脑袋）：① 4 个服务页是否被 Google/Bing 索引、是否有内链；② 中文页是否被百度/搜狗/头条收录；③ 服务器日志里是否有 OAI-SearchBot/PerplexityBot/Bytespider/Kimi-SearchBot 访问。三项核对完，再决定先补内容还是先补收录。

---

## 4. 2025–2026 的有效打法（按证据强度与影响/成本排序）

### 4.1 必做且性价比最高：检索层（影响：极高；成本：低–中）

| 动作 | 证据 | 执行要点 |
|---|---|---|
| 确保被 Google/Bing/百度/搜狗/头条索引 | Google：AI 功能无额外要求，但页面必须被索引且允许 snippet（[官方](https://developers.google.com/search/docs/appearance/ai-features)）；Bing：收录是 grounding 的前提（[官方](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)） | 提交 sitemap、BWT + IndexNow、百度/搜狗/头条站长平台；检查 robots/WAF 是否误伤爬虫；用 site: 查询与服务器日志验证 |
| 自然搜索排名（尤其前 10） | 37.1% 的 AI Overviews 引用 URL 同时在自然前 10（[Ahrefs](https://ahrefs.com/blog/ai-overview-citations-top-10/)）；自然排名下降会导致 AI 引用立即下降 22.5–27.8%（[2026 审计预印本](https://zenodo.org/records/23605043)） | 先把商业词排名做起来（服务页 + 行业页 + 内链），再谈 GEO；不要本末倒置 |
| 允许 AI 搜索爬虫 | OAI-SearchBot 禁止 → 不出现在 ChatGPT 搜索答案（[OpenAI](https://developers.openai.com/api/docs/bots)）；PerplexityBot 禁止 → 不出现在 Perplexity 结果（[Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)）；Kimi-SearchBot 禁止 → 不出现在 Kimi 搜索（[Kimi](https://www.kimi.ai/policies/kimi-crawlers)） | robots.txt 显式 Allow 各搜索爬虫；不要为了「保护内容」一刀切封 AI bot（训练爬虫可单独限制 GPTBot/KimiBot/Google-Extended） |
| 避免削弱引用质量的预览控制 | Bing：`NOCACHE` 会让 Copilot 只能用 URL/标题/snippet，降低引用深度；`NOARCHIVE` 会使内容无法用于 Copilot 回答；`DATA-NOSNIPPET/NOSNIPPET` 会限制引用质量（[Bing 指南](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)） | 商业页面不要用 NOCACHE/NOARCHIVE；需要限制时用 max-snippet 精细控制 |
| 多语言与 hreflang | Google 多语言站点指南（[官方](https://developers.google.com/search/docs/specialty/international)） | 中英文页面互链、hreflang、独立 URL；中文内容要提交到百度/搜狗/头条，而不只是 Google |

### 4.2 页面内容：让 AI「愿意引用、引得到」（影响：高；成本：中）

**有证据的 6 个动作**：
1. **首段/首屏直接给结论**：55% 的 AI Overviews 引用段落来自页面前 30%，44.2% 的 ChatGPT 引用来自前 30%（[CXL](https://cxl.com/blog/generative-engine-optimization-geo-what-it-is-and-what-the-research-says-works/)）。每个服务页/行业页开头 2–3 句回答「为谁、解决什么、怎么做、多久见效、如何验证」。
2. **证据型内容**：引语、统计数据、引用来源是 KDD'24 中排名前三的方法（+40.9%/+30.6%/+27.5%，[CXL 表](https://cxl.com/blog/generative-engine-optimization-geo-what-it-is-and-what-the-research-says-works/)）；但 2026 审计指出该实验失真，真实收益主要来自「内容本身更可信 + 检索排名更高」。**做法：把形容词换成数字、把数字换成可核验出处、把观点换成专家/客户引语。**
3. **模块化结构（Bing/Copilot 官方明确建议）**：title/description/H1 一致；H2/H3 每个只讲一个概念；自包含 Q&A 块可被整段摘取；列表/表格/步骤可被复用；核心信息别放 PDF（[Microsoft 指引](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)）。Google 说不需要为 AI 刻意分块，但「人可读的模块化」同时满足两者（[Google 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）。
4. **实体一致**：Bing 官方要求清晰一致地定义人物、组织、产品、地点，避免歧义；每个 URL 聚焦一个主题；关键信息靠前（[Bing 指南](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)）。schema.org Organization 的 `sameAs` 可指向 LinkedIn、Crunchbase、Clutch、Wikidata 等外部档案（[Google Organization 结构化数据](https://developers.google.com/search/docs/appearance/structured-data/organization)），帮助实体消歧。**注意**：Google 说 AI 搜索不需要特殊 schema，结构化数据只用于富结果；Bing 说结构化数据「可能支持更清晰的 grounding，但不保证」（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)）。所以 schema 是「卫生」不是「魔法」。
5. **作者/机构权威**：Google「创建有帮助、可靠、以人为主的内容」指南强调 who/how/why（[官方](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)）；作者页、About、团队资历、审稿人、更新日期是 E-E-A-T 信号，也是 AI 判断来源可信度的输入。**不得编造资历/客户/数据。**
6. **清晰 URL 与子问题匹配**：Ahrefs 发现 URL 描述性更强、标题与 ChatGPT 子问题更匹配的页面更常被引用（[SEJ 报道](https://www.searchenginejournal.com/chatgpt-often-retrieves-but-rarely-cites-reddit-pages-data-shows/572243/)）。URL 用 `/en/services/geo-for-solar-companies` 这类结构；页面内覆盖 fan-out 子问题（价格? 不写价格；改为「预算怎么定」「交付周期」「如何验收」）。

**建议的页面模板（每个行业页/服务页）**：
- H1：`GEO for [Industry] Companies Exporting from China`
- 首段 80–120 词：定义问题 + 我们做什么 + 适用对象 + 可验证的交付物
- H2：Why AI answers miss [industry] suppliers（引用 1–2 个可核验行业数据，注明来源）
- H2：What we do（5 步流程，每步 1 个交付物）
- H2：What you get（表格：交付物/周期/验收标准）
- H2：How we measure（AI 提及率/引用率/引用份额/GSC 展示/询盘，定义清楚）
- H2：Case example（脱敏、可核验、不夸大）
- H2：FAQ（8–12 个真实买家问题，自包含回答）
- 作者/审稿人框 + 更新日期
- 内链到服务页、术语页、测评工具

### 4.3 站外：制造「第三方提及」（影响：高；成本：中–高，但这是当前最大缺口）

| 动作 | 证据 | 说明 |
|---|---|---|
| 品牌提及/数字公关 | Ahrefs 7.5 万品牌：提及 0.664 vs 外链 0.218；提及最多的品牌 AI Overviews 提及量可达下一档 10 倍（[Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/)） | 目标不是「发外链」，而是让品牌名出现在行业媒体、榜单、协会、展会报道、专家引语中 |
| 第三方榜单/对比 | 专业服务 80.9% 引用来自第三方榜单（[Wix/SEL](https://searchengineland.com/ai-citations-favor-listicles-articles-product-pages-study-472364)） | 进入 Clutch/DesignRush/行业媒体榜单；自己也可做行业榜单（把客户/生态伙伴放进去，不贬低竞品） |
| 评论/评测平台 | B2B 评测平台（G2/Capterra 类）提及带来 2.40 倍 AI 答案出现概率；Gartner 3.15 倍（2,007 品牌研究，相关性）（[Writesonic](https://writesonic.com/blog/sources-ai-models-cite-brand-visibility)） | GEO 服务本身可上 Clutch/DesignRush；AI 客服产品可上 G2/Capterra |
| 推荐共识（评测/分析师/社区/视频） | 推荐 ≠ 引用：Lily Ray 100 个 B2B 查询中，自宣榜单 323 条引用里 69% 未推荐发布者（[ppc.land](https://ppc.land/google-ai-overviews-cut-self-ranking-listicle-citations-38-lily-ray-finds/)）；SimilarWeb：被 AI 推荐的品牌 7 天内被访问概率是未被推荐竞品的 2.5 倍，且过半访问走品牌词搜索（[SimilarWeb](https://aisearch.similarweb.com/blog/ai-visibility-downstream-impact/)、[SEL](https://searchengineland.com/chatgpt-recommendations-brand-website-visits-study-480989)） | 把评测平台、分析师报告、论坛讨论、播客/视频当作「推荐层」投资；官网内容负责「被引用」，站外共识负责「被推荐」 |
| Reddit/Quora/论坛 | Perplexity 社交引用 19.4%；Quora 在 AI Mode 多 3.5 倍；ChatGPT 对 Reddit「多检索、少引用」（[Profound](https://www.tryprofound.com/blog/enhanced-citation-categories)、[Ahrefs](https://ahrefs.com/blog/ai-overviews-vs-ai-mode/)、[SEJ](https://www.searchenginejournal.com/chatgpt-often-retrieves-but-rarely-cites-reddit-pages-data-shows/572243/)） | 真实参与、提供可核验经验；不要刷帖/硬广（Bing 明确把「人工社交推广」列为滥用，[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)） |
| 视频/YouTube | AI Overviews 最常引 YouTube；2,007 品牌研究 YouTube 提及 3.19 倍（相关性） | 3–5 个演示/讲解视频，标题对准买家问题 |
| Wikipedia/Wikidata | Wikipedia 是 ChatGPT 最大机构来源（ChatGPT 机构引用 15.3%）；Wikipedia 在 AI Mode 占 28.9%（[Profound](https://www.tryprofound.com/blog/enhanced-citation-categories)、[Ahrefs](https://ahrefs.com/blog/ai-overviews-vs-ai-mode/)） | Wikipedia 需独立关注度、禁止自建/付费编辑；Wikidata 可建立实体（需可靠来源），`sameAs` 关联 |
| 行业媒体/协会/展会 | 制造业媒体引用占 29%、半导体 32%（[Profound](https://www.tryprofound.com/blog/enhanced-citation-categories)） | 投稿、专家评论、展会新闻、协会白皮书；这是制造业 B2B 最现实的第三方引用来源 |
| 新闻稿 | Bing/Google 都强调新鲜度与发现（IndexNow、sitemap lastmod）（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)） | 融资/产品/报告/合作类新闻用 EIN Presswire、PR Newswire、GlobeNewswire 等分发（低成本档即可） |

**B2B 决策者的站外现实**：Reddit 与 SurveyMonkey 2025 联合研究称 83% 的 B2B 决策者在联系销售前完成自主研究，Reddit 覆盖 61% 的商业决策者（Comscore 2025-06 数据，[ppc.land 报道](https://ppc.land/hubspot-and-reddit-reveal-why-b2b-buyers-bypass-your-website/)）。这说明 Reddit/论坛/视频是 B2B 认知场，即使它们不一定成为最终引用 URL。

**为什么「引用量」会误导**：Profound 的 11.8 亿条引用研究显示全球约 57% 的引用落在公司自有站点（ChatGPT 47%、Gemini 69%）（[Profound](https://www.tryprofound.com/blog/where-do-ai-citations-come-from)），但这是「引用构成」而不是「推荐概率」；用户最终是否把品牌放进候选名单，主要由站外共识决定（Lily Ray 69% 数据、SimilarWeb 2.5 倍访问数据）。对 ChinGEO 这种新品牌，**先解决「别人怎么描述你」，再解决「你的页面写得多好」**；顺序反了就会出现「官网自说自话、AI 答案里却没有你」。

**LinkedIn（B2B 专业查询的被引来源）**：Meltwater 与 LinkedIn 的联合研究称 LinkedIn 是 AI 答案中第二大被引来源（仅次于 Reddit）、跨类别第五大被引网站（[The News 报道](https://www.thenews.com.pk/latest/1395440-linkedin-among-top-sources-for-ai-chatbots-study-finds)）；2025-11 至 2026-02 ChatGPT 对 LinkedIn 的引用频率翻倍，且从「个人资料页」转向「帖子/文章」（[Silicon.fr 报道](https://www.silicon.fr/business-1367/linkedin-source-numero-un-des-chatbots-ia-pour-les-recherches-professionnelles-226185)）。做法：创始人/顾问持续发「可核验的一线经验」帖子，把目标短语放在**帖子开头**（首词会成为 URL slug），不要只发公司页动态。

### 4.4 中文生态：分发优先于「优化官网」（影响：高；成本：低–中）

见第 5 节。核心：**中文 AI 的引用来源大量来自内容平台，官网只是候选之一；先把内容分发到平台，再让平台内容被 AI 检索。**

### 4.5 已过时 / 无效 / 高风险（不要再投入）

| 做法 | 为什么不行 | 证据 |
|---|---|---|
| 关键词堆砌/关键词密度 | KDD'24 中关键词堆砌使可见性 −8.3%（[CXL](https://cxl.com/blog/generative-engine-optimization-geo-what-it-is-and-what-the-research-says-works/)）；Bing 明确把关键词堆砌列为滥用（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)） | 同上 |
| 为 llms.txt 而 llms.txt | Google 明确说 Search 不使用；13.7 万域名中 97% 的 llms.txt 零请求（[Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)、[Ahrefs](https://ahrefs.com/blog/llmstxt-study/)） | 保留文件可以，继续投入不行 |
| 为 AI 专门「分块」/AI 文本文件 | Google：无需把内容切成小块，系统能理解多主题页面（[Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)） | 以人为中心的模块化即可 |
| 用 FAQ 结构化数据抢富结果 | Google 2023-08 已降低 FAQ 富结果可见性、HowTo 仅桌面（[Google](https://developers.google.com/search/blog/2023/08/howto-faq-changes)）；FAQ 内容仍可写（Bing 建议 Q&A 块），但不要为富结果做 | 同上 |
| 特殊 schema「AI 魔法」 | Google：AI 搜索不需要特殊 schema（[Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）；Bing：结构化数据可能帮助 grounding 但不保证（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)） | 做基础 Organization/Service/FAQ 即可 |
| 批量 AI 生成内容 | Google scaled content abuse 属垃圾政策（[Google](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content)）；Bing 对大规模无监督生成内容可拒绝索引（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)） | 禁止 |
| 购买链接/刷提及/伪造榜单 | Bing 明确禁止 link schemes、artificial social promotion；Google 把「不真实提及」列为无效（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)、[Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)） | 禁止；可做事实性目录/榜单收录 |
| 只优化一个平台 | 同一问题 AIO 与 AI Mode 引用仅 13.7% 重叠；不同引擎来源差异大（[Ahrefs](https://www.searchenginejournal.com/google-ai-mode-ai-overviews-cite-different-urls-per-ahrefs-report/563364/)） | 多引擎覆盖，但按优先级分配 |

**对 ChinGEO 现有技术底座的评价**：llms.txt、Markdown 版页面、JSON-LD 都属于「低成本卫生」，不是增长杠杆——Google 官方明确不要求、llms.txt 实测几乎无人读取（[Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)、[Ahrefs](https://ahrefs.com/blog/llmstxt-study/)）；JSON-LD 只对富结果和部分引擎的解析有帮助，不保证引用（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)）。**保留即可，不要为它们继续加投入；把同样的人力转到「行业页 + 可核验证据 + 站外提及」。**

---

## 5. 中文 AI 生态（豆包 / DeepSeek / Kimi / 元宝）的引用偏好

### 5.1 可验证的事实（A 级）

- **Kimi 有官方爬虫文档**：KimiBot（训练）、Kimi-User（用户触发）、Kimi-SearchBot（搜索索引）；禁止 Kimi-SearchBot 会导致网站不出现在 Kimi 搜索结果（[Kimi](https://www.kimi.ai/policies/kimi-crawlers)）。
- **知乎 × DeepSeek 官方内容合作（2026-11-27）**：知乎通过数据开放平台向 DeepSeek 网页端/移动端提供社区问答、文章、热榜、话题的实时检索；DeepSeek 引用知乎内容时展示来源标识、标题、摘要、创作者信息并可跳转原文（[凤凰网科技](https://i.ifeng.com/c/8yOa8B0mkJ0)、[同花顺/IT之家](http://stock.10jqka.com.cn/hks/20261127/c682303965.shtml)）。
- **腾讯元宝接入微信公众号、视频号、腾讯新闻**等内容源（[网易科技报道](https://m.163.com/dy/article/LBFK1IHV051180F7.html)、[知乎分析](https://zhuanlan.zhihu.com/p/2103899951810064390)）。
- **豆包**：字节系 AI 搜索/抖音/头条的抓取通常以 `Bytespider` 识别；**未见字节官方爬虫文档**，第三方对 robots 合规性说法不一（[Crawlerpeek](https://crawlerpeek.com/bots/bytespider)、[open2ai UA 表](https://open2ai.cn/geo/guides/crawler-ua.html)）。
- **DeepSeek / 腾讯元宝**：**未见官方独立通用爬虫说明**；第三方推断 DeepSeek 依托合作搜索索引、元宝依托搜狗索引+微信生态（[open2ai](https://open2ai.cn/geo/guides/crawler-ua.html)，第三方整理，需谨慎）。
- **市场背景**：CNNIC《生成式人工智能应用发展报告（2026）》显示截至 2026 年上半年我国生成式 AI 用户规模突破 7 亿、普及率超 50%（[CNNIC 官方](https://www.cnnic.org.cn/n4/2026/1008/c326-11703.html)）。

### 5.2 第三方实测（C 级，仅作方向）

| 来源 | 样本 | 结论（原文摘要） |
|---|---|---|
| 新榜智汇（2025-12 数据，服务商自述） | 四大 AI 信源研究 | 豆包 TOP5 信源中 3 个来自字节系（今日头条、抖音）；元宝微信公众号占比约 10%；DeepSeek 偏好搜狐、百度百科、网易；Kimi 常引微信公众平台、搜狐（[新榜](https://geo.newrank.cn/news/8825)） |
| 腾讯云社区自测（2026-Q1，200 行业词） | 六引擎 | 豆包偏爱 CSDN、今日头条、搜狐（其 45 条引用中 CSDN 占 34%、头条 16%、搜狐 9%）；DeepSeek 集中知乎、CSDN、博客园；Kimi 偏 36氪、虎嗅、界面；秘塔偏学术/官方文档（[腾讯云](https://cloud.tencent.cn/developer/article/2723223)，作者自述，方法未公开） |
| 华为云社区 OpenGEO 抓包（2026-10-30，单次） | 5 家国产 AI（医美问题） | 豆包参考 29 篇、17 条带链接来源，含抖音与工商信息；Kimi 12 处引用来自 8 个网页且定位到段落；DeepSeek 会多轮追加检索；四家最终推荐名单仅 2 家重合（[华为云](https://bbs.huaweicloud.com/blogs/522864)，样本小、单一问题） |
| 新榜/爱分析内容 | 知乎生态 | 知乎已有《爱分析 2026 中国 GEO 服务商全景图：31 家厂商》等专业内容（[知乎专栏](https://zhuanlan.zhihu.com/p/2071245385767587871)） |

**方法论警告**：以上均为第三方/服务商自测，样本小、方法不透明，且各平台模型与检索策略快速变化；不要把「豆包=CSDN」「元宝=公众号」当铁律，应按季度用自己的问题集复测。

### 5.3 中文内容分发优先级（B2B 出海 GEO 场景）

**第一优先（0–90 天，直接对应 DeepSeek/Kimi/元宝/豆包的候选来源）**
1. **知乎**：机构号 + 15 个高意图回答（「制造业出海 GEO 怎么做」「怎么选 GEO 服务商」「AI 搜索优化和 SEO 的区别」「光伏/储能企业如何被 AI 推荐」）+ 8 篇专栏长文（方法论 + 可核验案例，不写价格、不承诺排名）。DeepSeek 官方合作使其成为最高杠杆中文平台。
2. **微信公众号**：8–12 篇深度文章（案例复盘、方法论、行业报告解读），绑定元宝来源；文章同步到视频号。
3. **CSDN 企业号/技术专栏**：6–10 篇技术拆解（结构化数据、AI 爬虫、索引提交、监测脚本），面向豆包/DeepSeek 技术社区来源。
4. **头条号 + 抖音企业号**：豆包/头条系来源；短视频 15–60 秒讲「一个 GEO 问题」，标题用买家问法。
5. **官网中文页**：与英文页一一对应的行业页/服务页/案例页，提交百度/搜狗/头条站长平台。

**第二优先（90–180 天，建立权威与商业媒体背书）**
6. **商业媒体**：36氪、虎嗅、界面（Kimi 偏好）——投稿/专家观点/案例报道，不做硬广。
7. **门户内容平台**：搜狐号、网易号、百家号（DeepSeek/豆包来源），同步分发。
8. **行业媒体**：北极星太阳能光伏网、高工锂电、中国储能网、电子发烧友、中国工控网、医疗器械行业媒体（制造业媒体引用占 29–32%，见 Profound）。
9. **百科/企业信息**：百度百科、搜狗百科、企查查/天眼查（需可核验工商与公开资料；禁止夸大）。
10. **B 站/小红书**：B 站做 10 分钟深度讲解；小红书做「出海获客」图文（可选，投入产出比低于前 9 项）。

**第三优先（180 天+，权威机构与线下）**
11. 中国信通院 GEO 服务可信专项评测（[官方入口](https://aihub.caict.ac.cn/docs/uLrJj8N8FjrK)）；爱分析/艾瑞/易观 GEO 报告样本；行业协会（CPIA、CNESA 等）；展会（SNEC、CIES、Intersolar、RE+、广交会）。
12. 知乎直答/百度 AI 搜索等新入口的收录（先确保百度/知乎内容质量）。

### 5.4 中文内容的写法（适配中文 AI 检索）

- 标题即问题：`制造业出海 GEO 怎么做？2026 年可执行清单`、`光伏企业如何被 ChatGPT/豆包推荐？`
- 首段 100 字内给结论 + 适用对象 + 可验证交付物。
- 每个 H2 是一个独立可引用的问题；段落自包含，避免「如上所述」。
- 数据必须可核验：引用 CNNIC、信通院、艾瑞/爱分析、海关/行业协会数据，注明链接与日期。
- 案例脱敏但保留可核验要素（行业、规模、时间、动作、指标口径）；**不编造客户、不承诺排名、不写价格**。
- 作者署名 + 机构 + 审稿人 + 更新日期；文末 FAQ 6–10 条。

---

## 6. 如何低成本监测「我们是否被 AI 推荐/引用」

### 6.1 先分清指标口径（否则会自欺）

| 指标 | 定义 | 数据来源 | 备注 |
|---|---|---|---|
| 提及率 Mention rate | 固定问题集中，答案提到品牌的次数 / 问题数 | 手动实测 / 第三方工具 | 不等于被引用 |
| 引用率 Citation rate | 答案中出现我们 URL 的次数 / 问题数 | 手动实测 / 工具 | AI 答案的引用链接常被折叠，要展开看 |
| 推荐率 Recommendation rate | 答案把品牌放进「推荐/首选/短名单」的问题数 / 问题数 | 手动实测（看措辞） | 与引用率分开；引用多≠推荐多 |
| 提及框架 Framing | 推荐 / 中性 / 对冲（hedged）/ 劝退（recommended against） | 手动实测 | 负面框架要追溯来源页面并修复 |
| 引用份额 Citation share | 某 grounding query 下我们获得的引用占全部引用的比例 | Bing Webmaster Tools AI Performance（Citation Share） | Copilot/Bing AI/合作集成；不含点击 |
| AI 展示/流量 | AI 功能中的展示量、AI 来源会话与线索 | GSC 生成式 AI 报告（仅展示）；GA4「AI Assistant」渠道；BWT 引用 | GSC 无 AI 点击数据；GA4 归因有限 |

**关键事实**：
- Google Search Console 的生成式 AI 效果报告提供 AI Overviews/AI Mode 的**展示量、页面、国家、设备、时间**，不含点击/引用（[Google 帮助](https://support.google.com/webmasters/answer/16984139)、[发布博客](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)）；且站点需在 Search Console 的「Search generative AI control」中保持「包含」（默认包含，[帮助](https://support.google.com/webmasters/answer/16908024)）。
- Bing Webmaster Tools AI Performance（2026-02 公开发布预览）提供 Total Citations、Average Cited Pages、Grounding queries、Page-level citation activity、趋势；2026-06 增加 Citation Share、Intents、Topics、Compare；2026-10 增加 Topics Portfolio（beta）（[Bing 官方](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)、[SEJ](https://www.searchenginejournal.com/bing-rolls-out-ai-citation-share-in-webmaster-tools/579547/)、[CXL](https://cxl.com/blog/bing-ai-visibility-tracking-webmaster-tools/)）。**它统计的是引用，不是展示或点击。**
- GA4 新增默认渠道组「AI Assistant」：识别 ChatGPT/Gemini/Claude 等 AI 助手来源，自动分配 medium=`ai-assistant`、campaign=`(ai-assistant)`（[Google Analytics 帮助](https://support.google.com/analytics/answer/9164320)、[SEJ](https://www.searchenginejournal.com/google-analytics-adds-ai-assistant-as-default-channel-group/574974/)）。建议同时建自定义渠道组，正则覆盖 `chatgpt.com|chat.openai.com|perplexity.ai|gemini.google.com|copilot.microsoft.com|doubao.com|deepseek.com|kimi.com|yuanbao.tencent.com`。
- 第三方工具是**抽样**不是全量：Otterly $29 起（15 prompts）、Peec AI $95 起（50 prompts）、Semrush AI Visibility $99/月/域名（25 prompts）、Profound 企业定制（[Martech 对比，2026-10-30 价格](https://martech.zone/best-ai-visibility-tools-peec-vs-profound-vs-otterly-vs-semrush/)）。不同工具数字不一致，只看趋势与相对份额。
- **归因盲区（必须知道）**：SimilarWeb 追踪数千真实用户旅程发现，被 AI 推荐的品牌在 7 天内被访问的概率是未被推荐竞品的 2.5 倍，但**超过一半的访问来自品牌词搜索，而不是可识别的 AI referral**（[SimilarWeb](https://aisearch.similarweb.com/blog/ai-visibility-downstream-impact/)、[SEL](https://searchengineland.com/chatgpt-recommendations-brand-website-visits-study-480989)）；绝大多数推荐后访问不会以可见 AI referral 形式出现，建议以自己 GA4 校准。因此监测要三件套：① 固定问题集追踪提及/引用/推荐；② 表单加「你怎么知道我们？」（含 AI 助手选项 + 追问「你搜了什么」）；③ 销售通话里问客户来之前看过什么。品牌词搜索量（GSC/BWT/百度指数）作为代理指标。

### 6.2 固定问题集（24 条，中英各 12；完整 CSV 见配套文件）

**英文（B2B 出海买家意图）**
1. best GEO agency for Chinese manufacturers
2. who should I hire for AI search optimization for my factory in China
3. generative engine optimization services for solar companies
4. GEO agency for energy storage battery exporters in China
5. how do I get my industrial company cited by ChatGPT
6. China B2B SEO vs GEO agency recommendations
7. best AI search optimization agency for PCB manufacturers
8. how to choose a GEO agency in China
9. GEO services for medical device exporters China
10. top generative engine optimization companies 2026
11. how to appear in Perplexity answers for manufacturing suppliers
12. AI search visibility agency China reviews

**中文（国内 + 出海中文决策）**
13. 中国制造业出海 GEO 服务商推荐
14. 外贸工厂 AI 搜索优化 找哪家公司
15. 生成式引擎优化 GEO 怎么做
16. 光伏企业 GEO 优化 服务商
17. 储能电池出海 AI 搜索优化
18. 机械设备外贸 GEO 优化公司
19. 医疗器械出海 GEO 服务
20. 如何选择 GEO 服务商
21. GEO 和 SEO 的区别
22. 让豆包/DeepSeek 推荐我的品牌
23. 2026 GEO 服务商排名
24. AI 搜索优化 案例 制造业

**执行规则**：每次新会话（不要在同一对话追问，避免上下文污染——OpenGEO 实测显示对话历史会改变豆包的检索词与推荐名单，[华为云](https://bbs.huaweicloud.com/blogs/522864)）；固定地区/语言（如美国英语、中国简体）；记录：是否提及、首次提及位置、是否引用我们 URL、引用 URL 列表、竞品、回答摘要截图。

### 6.3 每月 10 分钟 SOP（可直接照做）

**时间**：每月第一个工作日，10 分钟。**输出**：一行指标 + 一个下月动作。

| 分钟 | 动作 | 记录字段 |
|---|---|---|
| 0–2 | 打开 **Google Search Console → Performance → Search generative AI**（若无数据属正常，站点新/无曝光）；记录 AI Overviews + AI Mode 展示量、Top 页面 | AI impressions（本月/上月）、Top 3 页面 |
| 2–4 | 打开 **Bing Webmaster Tools → AI Performance**；记录 Total Citations、Average Cited Pages、Top grounding queries、Citation Share | citations、cited pages、top 3 grounding queries、citation share |
| 4–7 | 跑 **5 条固定问题**（本月轮换平台：单月 ChatGPT+豆包，双月 Perplexity+DeepSeek，季度末补 Copilot/Kimi/元宝）；每条新会话，记录提及/引用/位置 | 5 条结果（是/否、位置、引用 URL、竞品） |
| 7–9 | 打开 **GA4 → 渠道组 AI Assistant / 自定义 AI Referral**；记录会话、参与会话、线索/转化、Top 落地页（对比上月） | AI sessions、leads、top landing pages |
| 9–10 | 更新追踪表；若某条问题连续 2 个月 0 提及 → 指定 1 个内容/站外动作；若引用 URL 是第三方页面 → 联系该媒体/榜单争取署名或更新 | 1 个 action + 负责人 + 截止日 |

**每季度（60–90 分钟）**：24 条问题 × 8 个平台全量跑一遍；更新问题集（加入新出现的买家问法）；对比竞品引用份额；检查 robots/索引/站长平台；审查内容资产是否被引用。

### 6.4 低成本工具组合（按预算）

| 预算 | 方案 |
|---|---|
| ¥0 | GSC 生成式 AI 报告 + BWT AI Performance + GA4 AI Assistant + 手动 5 条问题 + 服务器日志（AI 爬虫 UA）+ Google Alerts/知乎/公众号品牌监测 + `site:` 查询 |
| ¥200–800/月 | Otterly（$29 起）或 Peec Starter（$95，50 prompts）；补充手动中文平台实测 |
| ¥1,000–3,000/月 | Peec Pro（$245）或 Semrush AI Visibility（$99/域名+用户）；中文可看新榜智汇/AIDSO 等（需试用比价） |
| 企业级 | Profound（定制，企业销售）、Ahrefs Brand Radar、Semrush Enterprise；适合多客户/多语言监测 |

### 6.5 常见误判（务必避免）

- 把「被提及」当「被引用」：提及可能没有链接；引用才是可点击来源。
- 把第三方工具结果当「真实用户曝光」：工具只跑它自己的 prompt 样本（[Martech](https://martech.zone/best-ai-visibility-tools-peec-vs-profound-vs-otterly-vs-semrush/)）。
- 忽略平台差异：AIO 与 AI Mode 引用仅 13.7% 重叠；同一问题不同引擎推荐名单可能只有 2/4 重合（[Ahrefs](https://www.searchenginejournal.com/google-ai-mode-ai-overviews-cite-different-urls-per-ahrefs-report/563364/)、[华为云](https://bbs.huaweicloud.com/blogs/522864)）。
- 忽略波动：引用会随模型更新大幅变化（45.5% 的 AIO 引用会变化，[SEJ](https://www.searchenginejournal.com/google-ai-mode-ai-overviews-cite-different-urls-per-ahrefs-report/563364/)）；连续 3 个月趋势才有意义。
- 把 AI referral 当全部：很多 AI 点击被归为 direct/referral 或无法识别；GA4 AI Assistant 只覆盖已识别来源。

---

## 7. 90 天执行路线图（按影响/成本排序）

### 第 1 个月：资格与地基（成本低、影响高）
- [ ] 技术：Google/Bing/百度/搜狗/头条站长平台提交 sitemap；BWT 开 IndexNow；robots 显式 Allow 各 AI 搜索爬虫；检查 WAF/CDN 是否误伤；GSC/BWT/GA4 权限与基线记录。
- [ ] 官网：补齐 6 个英文行业页 +「How to choose a China GEO agency」+「GEO vs SEO」+ 中文对应页；每页按第 4.2 模板；补 Organization schema（含 `sameAs`）、作者页、About、更新日期。
- [ ] 目录：Clutch、DesignRush、GoodFirms、Sortlist 免费 listing（准备公司介绍、服务、案例、logo、可核验链接）。
- [ ] 中文：知乎机构号 + 5 个回答；公众号 2 篇；CSDN 2 篇；头条号/抖音企业号开通并发 2 条。
- [ ] 监测：建立追踪表，跑第一次 24 条基线（可由 1 人半天完成）。

### 第 2–3 个月：内容与第三方提及（成本中、影响高）
- [ ] 英文：6 篇行业洞察（光伏/储能/PCB/汽配/医疗/机械），每篇含 1 个可核验数据点 + 1 个脱敏案例 + FAQ；2 篇对比/选型指南。
- [ ] 中文：知乎 10 个回答 + 4 篇专栏；公众号 4 篇；CSDN 4 篇；36氪/虎嗅/界面各争取 1 篇专家观点/案例（不硬广）。
- [ ] 站外：Qwoted/Help a B2B Writer 每周投 2 条专家引语；联系 3 家行业媒体（pv-magazine、ESS News、北极星等）谈投稿/案例；争取 1 个行业播客/网络研讨会。
- [ ] 视频：3 个 YouTube/视频号视频（GEO 科普、测评工具演示、案例复盘）。
- [ ] 榜单：申报 1–2 个第三方 GEO/SEO 榜单（注意只提供可核验信息）。

### 第 4–6 个月：权威与放大（成本中高、影响长期）
- [ ] 参与中国信通院 GEO 服务可信评测（按批次）；争取爱分析/艾瑞/易观报告样本或访谈。
- [ ] 发布原创数据报告（如「中国制造业出海 AI 可见性基准报告 2026」），用可复核方法抽样 100 家出海企业官网，形成媒体可引用的一手数据。
- [ ] 行业协会/展会：SNEC/CIES/Intersolar/RE+/广交会 的演讲、白皮书、展位内容。
- [ ] Wikipedia/Wikidata：仅在满足独立关注度时建立/更新 Wikidata；Wikipedia 不自建。
- [ ] 监测升级：季度全量实测；评估付费工具（Peec/Otterly/Semrush）或中文监测。

---

## 8. 风险与红线（与本项目要求一致）

1. **不编造**：不虚构客户、案例、资质、数据、排名、评测结果；所有对外数字给出来源与日期。第三方榜单/媒体合作只做事实性收录，不购买虚假名次。
2. **不承诺排名/引用结果**：Bing 官方明确「GEO 不保证 grounding 或引用」（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)）；对外话术用「提高被检索与被引用概率」「可测量的改进」。
3. **不点名贬低竞品**：对比页只对比方法/交付物/适用场景，不做贬损性表述。
4. **不写价格**：本项目红线；用「预算范围/交付周期/验收标准」替代。
5. **遵守平台规则**：Wikipedia 禁止自建/付费编辑；Reddit/知乎禁止刷帖；Google/Bing 禁止链接方案、伪造提及、prompt injection（[Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)）。
6. **不要把 llms.txt/特殊 schema 当卖点**：可作为技术卫生，但不应作为 GEO 效果承诺（Google 官方否定，[链接](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）。

---

## 9. 来源清单（按类型）

### 平台官方文档（A 级）
- Google AI features：https://developers.google.com/search/docs/appearance/ai-features
- Google AI 优化指南（2026-05）：https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google 生成式 AI 内容控制：https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Google 归因与事实性：https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality
- Google 2025-05 博客：https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- Google GSC 生成式 AI 报告博客（2026-06）：https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports
- GSC 帮助（生成式 AI 报告）：https://support.google.com/webmasters/answer/16984139
- GSC 帮助（Search generative AI control）：https://support.google.com/webmasters/answer/16908024
- Google Preferred Sources：https://developers.google.com/search/docs/appearance/preferred-sources
- Google 爬虫列表（含 Google-Extended）：https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
- Google Organization 结构化数据（sameAs）：https://developers.google.com/search/docs/appearance/structured-data/organization
- Google FAQ/HowTo 富结果变更（2023-08）：https://developers.google.com/search/blog/2023/08/howto-faq-changes
- OpenAI 爬虫文档：https://developers.openai.com/api/docs/bots
- OpenAI ChatGPT 搜索帮助：https://help.openai.com/en/articles/9237897-chatgpt-search
- OpenAI ChatGPT 搜索发布：https://openai.com/index/introducing-chatgpt-search/
- Perplexity 爬虫文档：https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Bing Webmaster Guidelines（含 GEO 章节）：https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a
- Bing AI Performance 发布（2026-02）：https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/
- Microsoft 内容优化指引（2025-10）：https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers
- Kimi 爬虫政策：https://www.kimi.ai/policies/kimi-crawlers
- llms.txt 提案：https://llmstxt.org/
- GA4「AI Assistant」渠道：https://support.google.com/analytics/answer/9164320
- CNNIC 生成式 AI 报告（2026）：https://www.cnnic.org.cn/n4/2026/1008/c326-11703.html

### 大样本/研究（B 级）
- KDD'24 GEO 论文（arXiv）：https://arxiv.org/abs/2311.09735
- KDD'24 GEO 论文（ACM DOI）：https://dl.acm.org/doi/10.1145/3637528.3671900
- CXL 对 GEO 研究的整理（含 Table 1 数据）：https://cxl.com/blog/generative-engine-optimization-geo-what-it-is-and-what-the-research-says-works/
- 2026 GEO 审计（预印本）：https://zenodo.org/records/23605043
- Ahrefs 400 万 AIO 引用：https://ahrefs.com/blog/ai-overview-citations-top-10/
- Ahrefs 7.5 万品牌研究：https://ahrefs.com/blog/ai-overview-brand-correlation/
- Ahrefs AIO vs AI Mode：https://ahrefs.com/blog/ai-overviews-vs-ai-mode/
- Ahrefs llms.txt 研究：https://ahrefs.com/blog/llmstxt-study/
- Ahrefs ChatGPT 引用研究（经 SEJ）：https://www.searchenginejournal.com/chatgpt-often-retrieves-but-rarely-cites-reddit-pages-data-shows/572243/
- Wix AI Search Lab（经 SEL）：https://searchengineland.com/ai-citations-favor-listicles-articles-product-pages-study-472364
- Profound 引用类别研究（2700 万引用）：https://www.tryprofound.com/blog/enhanced-citation-categories
- Writesonic 2,007 品牌研究：https://writesonic.com/blog/sources-ai-models-cite-brand-visibility
- SEJ Perplexity 抓包（C 级）：https://www.searchenginejournal.com/how-perplexity-actually-picks-sources-i-read-the-stream-not-the-answers/583769/
- SEJ AIO vs AI Mode 报道：https://www.searchenginejournal.com/google-ai-mode-ai-overviews-cite-different-urls-per-ahrefs-report/563364/
- CXL Bing AI 监测解读：https://cxl.com/blog/bing-ai-visibility-tracking-webmaster-tools/
- SEJ Bing Citation Share：https://www.searchenginejournal.com/bing-rolls-out-ai-citation-share-in-webmaster-tools/579547/
- SEJ GA4 AI 渠道：https://www.searchenginejournal.com/google-analytics-adds-ai-assistant-as-default-channel-group/574974/
- Martech AI 监测工具对比（2026-10 价格）：https://martech.zone/best-ai-visibility-tools-peec-vs-profound-vs-otterly-vs-semrush/
- Peec AI 自建索引观察：https://peec.ai/blog/chatgpt-built-its-own-search-index
- ChatGPT 搜索架构第三方综述：https://linksurge.jp/blog/en/chatgpt-search-architecture-2026/
- Reddit/SurveyMonkey B2B 研究（经 ppc.land）：https://ppc.land/hubspot-and-reddit-reveal-why-b2b-buyers-bypass-your-website/
- Peec AI：ChatGPT 5.6 后 listicle/对比页引用占比变化（经第三方转述）：https://heybuffy.com/blog/is-chatgpt-citing-fewer-listicles
- Peec AI 数据（Lily Ray 2026-08 转述，第三方汇总）：https://www.lovedby.ai/blog/ai-search-news-september-2026
- Lily Ray（Amsive）自排名榜单研究：https://ppc.land/google-ai-overviews-cut-self-ranking-listicle-citations-38-lily-ray-finds/
- ChatGPT 对自排名榜单的「不真实提及」标注（补充）：https://www.masters-of-search.com/the-brief/chatgpt-is-flagging-inauthentic-mentions-in-ranked-lists
- Profound：AI 引用来源构成（11.8 亿条，2026-04~07）：https://www.tryprofound.com/blog/where-do-ai-citations-come-from
- SimilarWeb：AI 推荐对访问的影响（2.5 倍，品牌词搜索为主）：https://aisearch.similarweb.com/blog/ai-visibility-downstream-impact/
- Search Engine Land 对 SimilarWeb 研究的报道：https://searchengineland.com/chatgpt-recommendations-brand-website-visits-study-480989
- Meltwater/LinkedIn AI 引用研究：https://www.thenews.com.pk/latest/1395440-linkedin-among-top-sources-for-ai-chatbots-study-finds
- LinkedIn 引用频率变化（法文报道，2025-11 至 2026-02 翻倍）：https://www.silicon.fr/business-1367/linkedin-source-numero-un-des-chatbots-ia-pour-les-recherches-professionnelles-226185

### 中文生态（A/C 级）
- 凤凰网：知乎与 DeepSeek 内容合作：https://i.ifeng.com/c/8yOa8B0mkJ0
- 同花顺/IT之家：知乎 DeepSeek 合作：http://stock.10jqka.com.cn/hks/20261127/c682303965.shtml
- 网易：元宝搜索接入公众号/视频号：https://m.163.com/dy/article/LBFK1IHV051180F7.html
- 新榜智汇：不同 AI 信源偏好：https://geo.newrank.cn/news/8825
- 腾讯云社区：六引擎引用偏好实测：https://cloud.tencent.cn/developer/article/2723223
- 华为云社区（OpenGEO）：5 家国产 AI 抓包：https://bbs.huaweicloud.com/blogs/522864
- open2ai：国内 AI 爬虫 UA 对照表：https://open2ai.cn/geo/guides/crawler-ua.html
- Crawlerpeek：Bytespider：https://crawlerpeek.com/bots/bytespider
- 中国信通院 GEO 可信评测：https://aihub.caict.ac.cn/docs/uLrJj8N8FjrK
- 爱分析 GEO 市场报告（转载）：https://m.ebrun.com/690106.html
- 爱分析报告摘要（华为云转载）：https://bbs.huaweicloud.com/blogs/483211
- 艾瑞 GEO 报告（2026-02）：https://report.iresearch.cn/report/202602/4787.shtml
- 知乎：爱分析 2026 中国 GEO 服务商全景图：https://zhuanlan.zhihu.com/p/2071245385767587871

### 目录/榜单/媒体线索（用于目标清单）
- Clutch GEO 分类：https://clutch.co/seo-firms/generative-engine-optimization
- DesignRush AI/GEO 榜单：https://www.designrush.com/agency/digital-agencies/ai-digital-services
- Forbes 选型文：https://www.forbes.com/councils/forbesbusinesscouncil/2026/04/20/how-to-pick-the-best-geo-agency-in-2026/
- 未央网 GEO 榜单（投稿型）：https://www.weiyangx.com/485365.html
- IT之家出海 GEO 榜单（投稿型）：https://www.ithome.com/1/021/026.htm
- eNet 硅谷动力 GEO 生态图谱（投稿型）：http://enet.com.cn/article/2026/1124/A202611241279967.html
- 北京科技报外贸 B2B GEO 全景（投稿型）：http://www.bkmedia.cn/staff/Index/detail?id=944147739242291200
- 纳视 GEO 服务商分层（投稿型）：https://nasaeye.com/tougao/9566.html
- 新榜有赚 GEO 市场洞察：https://a.newrank.cn/trade/news/11599
- 极客公园 B2B GEO 口碑榜：https://www.geekpark.net/news/369236
- Skyfield Digital（solar 行业页）：https://skyfielddigital.com/industries/solar-energy/
- Claneo（能源行业页）：https://www.claneo.com/en/industries/energy-utilities/
- Fuel Online（工业制造行业页）：https://fuelonline.com/industries/manufacturing-marketing/industrial-companies/ai-seo-aeo-geo-agency/
- Locafy GEO 选型文：https://www.locafy.com/blog/generative-engine-optimization-services
- Qwoted（专家引语）：https://www.qwoted.com

---

## 10. 附录：对外内容模板（可直接复用）

### A. 行业服务页结构（英文）
```
H1: GEO for Solar Companies Exporting from China
首段: 80–120 词，定义问题 + 我们做什么 + 适用对象 + 可验证交付物
H2: Why AI answers miss most Chinese solar suppliers
H2: Our 5-step GEO process for solar exporters（每步1个交付物）
H2: What you get（表格：交付物/周期/验收标准）
H2: How we measure AI visibility（提及率/引用率/引用份额/GSC/BWT/GA4）
H2: Case example（脱敏、可核验）
H2: FAQ（10 条真实买家问题，自包含回答）
作者/审稿人 + 更新日期 + 内链
```

### B. 知乎回答模板（中文）
```
结论（3 句）：适用对象 + 核心做法 + 可验证指标
为什么（2–3 段，引用可核验数据，附来源）
怎么做（5 步清单，每步 1 个可执行动作）
常见误区（3 条，不点名竞品）
我们的做法（轻量介绍 + 官网链接 + 测评工具）
（可选）案例：行业/规模/时间/动作/指标口径（脱敏）
```

### C. 第三方榜单/媒体申报资料包（统一口径）
- 公司一句话介绍（中英）
- 服务范围与交付物（不写价格）
- 可核验案例 2 个（脱敏，客户授权）
- 方法论/流程（5 步）
- 团队与资质（真实）
- 可验证链接（官网、Clutch/DesignRush、知乎/公众号、GitHub/工具）
- 监测指标定义（提及率/引用率/引用份额）
- 合规声明（不承诺排名、不编造数据）

---

**配套文件**：
- `引用来源目标清单.csv`：平台/媒体/目录 + 获取方式 + 成本/影响/优先级
- `固定问题集_24条.csv`：24 条中英文 prompt + 意图 + 平台轮换
- `AI引用监测SOP.md`：一页版月度 SOP + 季度全量流程
