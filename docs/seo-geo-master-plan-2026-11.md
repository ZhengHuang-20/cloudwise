# SEO / GEO 极致化方案（2026-11-29 修订）

> 本文件取代 `docs/seo-geo-plan.md` 作为下一阶段的主方案；旧方案里的技术底座部分已经完成，不再重复。
> **一页版总结报告（给负责人/交接用）见 [`docs/seo-geo-final-report-2026-11.md`](./seo-geo-final-report-2026-11.md)。**
> 支撑调研：`docs/research-2026-11/`
> - `keyword-map-2026-11.md`：中国制造业出海的真实买家搜索词、词簇、页面规划（含 30/60/90 天）
> - `ai-citation-landscape-2026-11.md`：AI 引用机制、各平台引用格局、有效/过时打法、监测方法
> - `citation-targets.csv`：73 个可执行的第三方引用位（目录 / 媒体 / 社区 / 实体档案）
> - `monitor-questions-24.csv`：24 条中英文买家常问 AI 的问题（固定题库）
> - `ai-monitoring-sop.md`：每月 10 分钟 + 每季度全量的 AI 可见性监测 SOP
>
> 红线不变：不编造、不写价格、不承诺排名、不点名贬低竞品（见 `CLAUDE.md` 开头）。本方案中所有「我们的数据」只在 `docs/fact-check.md` 状态为已核实时才可对外写。

---

## 0. 进度（滚动更新）

- **2026-11-29 第一轮**：完成调研与主方案；`/audit` 改为「AI 可见性检测」定位；三个服务页标题/H1 补商业词；GEO 服务页补「周期与验收 / 收费方式 / 服务商怎么选」三节与 2 条 FAQ。
- **2026-11-29 第二轮**：新建 3 个行业方案页 `/solutions/manufacturing`、`/solutions/solar-pv`、`/solutions/energy-storage`（中英双语、正文 + FAQ + FAQPage 结构化数据、进入 sitemap/llms-full/.md）；行业洞察文章新增「行业方案」内链；`markdown.ts` / `llms.ts` 支持方案页正文与 FAQ。站点从 126 个可索引 URL 增至 132 个。
- **2026-11-29 第三轮**：补齐第二批行业方案页 `/solutions/machinery`、`/solutions/auto-parts`、`/solutions/pcb-electronics`；新建 `/geo-providers` 服务商选型落地页（数据在 `src/data/providersData.ts`，含 FAQPage、`.md`、llms.txt/llms-full、导航「更多」入口）；站外执行包 `docs/outreach-2026-11/`（目录提交清单、统一文案、tracker）与监测记录模板。可索引 URL 达到 140 个。
- **2026-11-29 第四轮**：`/academy/geo` 改为「GEO 优化培训」定位（meta 覆盖 + 课程页 H1 组合课程名，390/1440 截图检查通过）；新建 `/geo-pricing`「GEO 优化多少钱」落地页（费用构成、两种合作方式、验收，不写金额，含 FAQPage/.md/llms/导航）；`/services` 页新增「按行业看方案」区块，链向 8 个行业方案页。可索引 URL 达到 142 个。
- **2026-11-29 第五轮**：完成 AI 爬虫可访问性验证（GPTBot / OAI-SearchBot / PerplexityBot / ClaudeBot 对新页面均返回 200 + 完整 HTML）；确认 sitemap 142 条与 llms.txt / llms-full 覆盖新页面；新增两篇站外分发草稿（知乎「GEO 服务商怎么选 6 条标准」、公众号「海外买家开始用 AI 找供应商」），放在 `docs/outreach-2026-11/drafts/`。百度 suggest 复核确认「深圳 GEO 优化公司 / 深圳 AI 搜索优化公司 / 外贸 GEO」等城市与外贸词有真实搜索行为，区域页可做（建议下一步）。
- **2026-11-29 第六轮**：新建深圳区域页 `/geo/shenzhen`（中英双语，含深圳总部可核实信息、珠三角语境、8 个行业方案内链、FAQ + FAQPage + Service/areaServed 结构化数据、`.md` 与 llms-full；390/1440 截图检查通过）；GEO 服务页加「服务区域」小节链向区域页；可索引 URL 达到 144 个。区域页数据结构在 `src/data/citiesData.ts`，新增城市须先有可核实的地方信息。
- **2026-11-29 第七轮**：新增洞察文章 `/insights/export-geo-guide`（外贸 GEO 优化，覆盖「外贸 GEO 是什么 / 外贸 GEO 服务商 / 外贸企业 AI 搜索优化」意图，中英双语 + FAQPage + 行业方案与费用页内链）；补齐中英文媒体投稿/采访模板（`docs/outreach-2026-11/drafts/pitch-media-zh.md` / `pitch-media-en.md`）；整理本轮改动说明 `docs/release-notes-2026-11.md`（供 review 与上线检查）。可索引 URL 达到 146 个。
- **2026-11-29 第八轮**：新增洞察文章 `/insights/ai-search-optimization-guide`（AI 搜索优化怎么做 / 怎么让 AI 推荐我的品牌，中英双语 + FAQPage + 内链）；页脚增加选型 / 费用 / 深圳区域页的全站入口；做了一次站内内链审计（除页脚外，选型/费用/深圳页各被 74 个页面链接，6 个行业方案页各 5–7 个，新文章 16 个），orphan 风险解除。可索引 URL 达到 148 个。
- **2026-11-29 第九轮**：新增洞察文章 `/insights/export-website-no-inquiry`（外贸独立站没有询盘，问题意识漏斗上层，中英双语 + FAQPage + 内链）；`RootLayout` 增加百度 `applicable-device` 与 360 `renderer` meta；可索引 URL 达到 150 个。内容矩阵现在覆盖「认知（GEO/术语）→ 问题解决（AI 搜索优化/独立站没询盘/外贸 GEO）→ 商业调查（选型/费用/行业/区域）」三层。
- **2026-11-29 第十轮**：新增行业方案索引页 `/solutions`（列出 8 个行业方案，CollectionPage + ItemList + FAQ 链接，导航「更多 → 行业」与页脚入口）；对全站 152 个可索引页面做了一轮 QA 爬取：**0 重复 title、每页恰好 1 个 H1、0 JSON-LD 解析错误、162 个内部链接 0 断链**。可索引 URL 达到 152 个。
- **2026-11-29 第十一轮**：完成性能基线（Lighthouse 移动端：首页 98/97/100、`/services/geo` 98/100/100、本地行业方案页 100/100/100，LCP 1.5–1.8s、CLS 0，见 `docs/seo-performance-2026-11.md`）；新增运营手册 `docs/seo-geo-operations-handbook.md`（周/月/季动作、汇报口径、排障、文件索引）；新增关键词排名跟踪表 `docs/research-2026-11/rank-tracker.csv`（28 个目标词，按优先级与目标引擎）。
- **2026-11-29 第十二轮**：术语百科新增「AI 可见性」「引用来源（Citation）」两条（中英双语、DefinedTerm + FAQPage，指向检测页与选型页）；对全站 79 个外部链接做了一次状态检查，修复 1 个失效链接（Éducaloi → 魁北克《法语宪章》C-11 官方文本），其余 403/202 为对方反爬或协议响应、000 为本机网络限制；最终 QA 爬取 156 个页面：0 重复 title、每页 1 个 H1、166 个内部链接 0 断链。可索引 URL 达到 156 个。
- **2026-11-29 第十三轮**：对齐信息架构——行业方案详情页面包屑改为「服务 › 行业方案 › 名称」，`/geo-providers`、`/geo-pricing`、`/geo/shenzhen` 的 JSON-LD 面包屑与页面一致；`/audit` 增加「检测报告里会看到什么」区块（含样本有限、不承诺排名的说明），提升转化与可信度；QA 复测 156 页仍为 0 重复 title、0 断链、0 JSON-LD 错误；完成 390px 截图检查。
- **2026-11-29 第十四轮**：修复可访问性对比度问题——`success` 文字色 `#177a35 → #136b2e`（同步 `index.css`、后台 antd 主题与 `DESIGN.md`），Lighthouse 本地首页 accessibility 97 → **100**、性能 100、SEO 100；`badge bg-success/15 text-success` 的对比度从 4.39 提到 5.37（AA 达标）。剩余 best-practices 96 来自匿名访问 `/api/auth/me` 的预期 401 控制台报错。
- **2026-11-29 第十五轮**：新增 12 篇内容日历 `docs/content-calendar-2026-12.md`（2026-12 至 2027-02，含目标词/信息增量/分发渠道）；把「AI 可见性」「引用来源」两条术语接入 6 篇相关文章的 `relatedTerms`（双向内链）；用 GPTBot UA 全量抓取 156 个页面，**0 失败**（全部 200 + 完整 HTML），`.md` 抽样正常。
- **2026-11-29 第十六轮**：按内容日历发布第一篇稿件 `/insights/ai-buyer-questions`（海外买家会问 AI 的 30 个问题，按 8 个行业分组，中英双语 + FAQPage + 6 个行业方案内链）；内容日历标记该篇已完成。可索引 URL 达到 158 个。
- **2026-11-29 第十七轮**：按内容日历发布第二篇 `/insights/ai-answer-accuracy`（AI 把品牌信息说错了的 4 步纠错流程，中英双语 + FAQPage + 术语内链）；内容日历标记第 1 篇已完成。可索引 URL 达到 160 个。
- **2026-11-29 第十八轮**：按内容日历发布第三篇 `/insights/ai-crawler-logs`（服务器日志看 AI 爬虫：三类爬虫对照表、日志筛选步骤、UA 伪造验证、数据用法与误区；中英双语 + FAQPage + 术语内链）；内容日历标记第 2 篇完成。可索引 URL 达到 162 个。
- **2026-11-29 第十九轮**：按内容日历发布第四篇 `/insights/multilingual-geo`（多语言站 GEO：西语/阿语市场的四个前提、市场选择、关键词本地化、hreflang 与分语言测量；中英双语 + FAQPage + 术语内链）；内容日历标记第 5 篇完成。可索引 URL 达到 164 个。
- **2026-11-29 第二十轮**：按内容日历发布第五篇 `/insights/geo-monthly-report`（GEO 月报结构：固定口径、6 个部分、指标表、原始证据要求与常见错误；中英双语 + FAQPage + 术语与工具链内链）；内容日历标记第 6 篇完成。可索引 URL 达到 166 个。
- **2026-11-29 第二十一轮**：按内容日历发布第六篇 `/insights/geo-service-contract`（GEO 服务合同 6 项必写内容、不该签的条款、验收清单；中英双语 + FAQPage），并从 `/geo-providers` 选型页内链过去；内容日历标记第 9 篇完成。可索引 URL 达到 168 个。
- **2026-11-29 第二十二轮**：按内容日历发布第七篇 `/insights/export-site-promotion-budget`（外贸独立站推广费用：买流量 vs 建资产、五类预算、自建/外包分工、投入顺序与判断标准；中英双语 + FAQPage）；复核第 3、4 篇选题，确认已被现有储能与机械文章的法规段落覆盖，不重复写。可索引 URL 达到 170 个。
- **2026-11-29 第二十三轮**：视觉 QA（/solutions、/geo-providers、/solutions/manufacturing 1440px 截图检查）；修正导航高亮映射——行业方案页此前错误高亮「案例」，现在归到「更多 → 行业」，`SiteShell` 的特例映射已移除；QA 复测 170 页：0 重复 title、0 断链、180 个内部链接全部可达。
- **2026-11-29 第二十四轮**：按内容日历发布第八篇 `/insights/packaging-hardware-geo`（包装机械与五金工具小品类 GEO：买家问题、证据清单、产品页结构、常见错误；中英双语 + FAQPage + 机械/制造业方案内链）；内容日历标记第 10 篇完成。可索引 URL 达到 172 个。
- **2026-11-29 第二十五轮**：真实性红线合规扫描（绝对化用语、价格/金额）通过；新增一页式总结报告 `docs/seo-geo-final-report-2026-11.md`（给负责人与交接用）；补充「上线节奏建议」——11 篇文章与 10 个页面建议分 3 批上线，分批时把当批文章的 `publishedAt` 改为实际上线日；最终 QA：172 页 0 重复 title、0 断链、0 JSON-LD 错误、182 个内部链接全部可达。
- **2026-11-29 第二十六轮**：新增部署后 QA 脚本 `scripts/seo-qa.ts`（`seo:qa` 命令）：抓 sitemap 全量页面检查标题唯一性、H1、canonical、JSON-LD 与站内断链，错误时退出码 1，可接 CI；实测 172 页 0 错误。运营手册与 release notes 已补充使用方法。
- **2026-11-29 第二十七轮**：对 3 个新页面跑 Lighthouse（`/solutions/manufacturing`、`/geo-pricing`、`/audit`）：Performance 100、Accessibility 100、SEO 100，仅剩预期的匿名 401 控制台提示与 bf-cache；新增 `.github/workflows/seo-check.yml`，PR 时自动跑 `bun run lint`、`scripts/seo-audit.ts` 与生产构建。
- **2026-11-29 第二十八轮**：内链补强——10 篇文章新增 `relatedSolutions` 指向制造业等行业方案页；做了一次「正文入链」orphan 分析：172 个页面 **0 个零入链**，仅深圳区域页与 /configurator 各 1 条低入链；`/about` 的注册地址处补了深圳区域页链接。`seo:qa` 与 `seo:audit` 复测均 0 错误。
- **2026-11-29 第二十九轮**：移动端抽查两篇新文章（爬虫日志的表格可横向滚动、30 问清单排版正常）；新增 3 处文章间互链（30 问清单 ↔ AI 搜索优化 / AI 纠错、外贸 GEO → 30 问清单）；验证 `seo:qa` 的 `--json` / `--limit` / `--skip-links` 与失败退出码（不可达地址 → exit 1），并优化失败提示文案。
- **2026-11-29 第三十轮**：分发产物验证——`/feed.xml` 与 `/en/feed.xml` 各 31 条文章；`llms.txt` 覆盖全部新页面（含 14 条术语、11 篇文章、行业方案与选型/费用/区域页）；`.md` 端点返回 `text/markdown` + `noindex`；`llms-full.txt` 含新文章；sitemap 含新页面且 66 条 lastmod=2026-11-29；未知路径返回真 404。运营手册新增「上线后 48 小时检查清单」。
- **2026-11-29 第三十一轮**：补齐监测闭环的执行工具——生成 192 行基线记录表 `baseline-run-sheet-2026-11.csv`（24 题 × 8 平台），新增 `scripts/monitor-stats.ts`（`bun run monitor:stats`）：按平台输出提及率/推荐率、被提及最多与零提及问题，支持 `--json` 贴进月报；SOP 与运营手册已更新。
- **2026-11-29 第三十二轮**：按内容日历发布第九篇 `/insights/appliances-furniture-geo`（家电与家具出海 GEO：认证、安装说明、售后页面写法；中英双语 + FAQPage + 制造业方案内链）；内容日历标记第 11 篇完成。可索引 URL 达到 174 个。
- **2026-11-29 第三十三轮**：按内容日历发布第十篇 `/insights/geo-annual-checklist`（2027 GEO 年度检查清单：Q1 基线+官网修复、Q2 内容+行业页、Q3 站外信源、Q4 复盘+年度数据，附每月动作与常见误区）；内容日历 12 篇全部完成（10 篇已发布，第 3/4 篇由现有文章覆盖）。可索引 URL 达到 176 个。全站一致性扫描通过（无五项服务/FDE 驻场/AI 售前系统等过时说法）。
- **2026-11-29 第三十四轮**：内容去重检测——33 篇文章两两比对（5-gram Jaccard），最高相似度仅 **8.3%**，无同质化风险；补充 Lighthouse 验证：长文页与 /solutions 索引页均 Performance/Accessibility/SEO 100（LCP 0.8–0.9s）；更新总结报告与性能文档数字（176 页、186 个站内链接）。
- **2026-11-29 第三十五轮**：完成真实性待办梳理——把 `fact-check.md` 里「待确认」的说法逐条定位到源码，输出 `docs/fact-check-remediation-2026-11.md`（4 条硬规则问题：金额、绝对化用语；10 条资质/结果/评价待补证据），并从 `fact-check.md` 与总结报告加指针；新增 13 篇文章与 10 个页面均未引用待确认说法。
- **2026-11-29 第三十六轮**：GEO 服务页新增「什么情况下不建议做 GEO」小节（无可核对资料、期待保证排名、只想买外链刷量、官网无法修改、预算只够一次性投放 → 建议先做别的），强化诚实定位与差异化；`/geo-pricing` 的两种合作方式处内链到「GEO 服务合同要写清什么」，补齐费用 → 合同的决策路径。seo:audit 0 error / 0 warn。
- **2026-11-29 第三十七轮**：`llms.txt` 新增中英文「引用建议 / Citation guidance」（规范 AI 引用时的名称、链接与日期）；验证新页面分享图（OG）全部返回 200 PNG、RSS 条目链接为 canonical；站外提交包补充「提交素材清单与缺口」（SVG/方形大图/服务截图/视频待设计提供）。
- **2026-11-29 第三十八轮**：补齐站外执行素材——生成 1024×1024 方形 logo（白底/透明底，基于现有 logo-mark）、抓取 5 张 1920×1080 真实页面截图；新增 `docs/outreach-2026-11/press-kit.md`（一句话/短中长介绍、已核实公司事实、创始人简介、可引用观点、素材清单与使用规范），提交包素材缺口只剩矢量 SVG 与演示视频。
- **2026-11-29 第三十九轮**：补齐目录/媒体需要的演示视频——用真实页面截图 + 中文说明条渲染 49 秒 1080p 静音走查视频（`assets/demo-walkthrough-49s.mp4`，2.6 MB），并更新 press-kit 与提交包素材表；站外素材缺口只剩矢量 SVG logo。
- **2026-11-29 第四十轮**：补齐站外执行的两份操作文件——`docs/outreach-2026-11/profile-answers.md`（Clutch/GoodFirms/Sortlist/DesignRush/geoagencies/Crunchbase/Wikidata 的通用字段答案与待确认项）、`docs/outreach-2026-11/schedule-2026-12.md`（12 月四周排期：分批上线、站长平台、目录提交、站外发布、AI 基线、月报与验收标准）。
- **2026-11-29 第四十一轮**：新增英文 LinkedIn 帖子草稿 3 条（AI 答案里为什么缺中国工厂、30 个买家问题清单、我们在 GEO 里不做什么），并接入 12 月排期的「每周一条」节奏；英文实体建设与英文 AI 可引用内容补上自有渠道。
- **2026-11-29 第四十二轮**：完成一次完整上线前验证并写成 `docs/seo-geo-verification-2026-11.md`：`tsc` 通过；`seo:audit` 0 error（176 可索引 / 186 页）；构建 560 个静态页面；`seo:qa` 176 页 0 错误；sitemap/llms/feed/.md/OG/404 全部正常；Lighthouse `/geo-providers` 100/100/96/100（LCP 0.8s、CLS 0）。验证记录可直接作为上线验收依据。
- **2026-11-29 第四十三轮**：新增两个真实可用的下载资源——`/resources/ai-buyer-questions-30.md`（30 问清单 Markdown）与 `/resources/geo-monthly-report-template.csv`（月报记录表模板），并在 30 问文章、月报文章与 llms.txt（中英）加下载链接；作为内容磁铁与读者实用工具，提升被分享/引用的机会。
- **2026-11-29 第四十四轮**：AI 售前顾问升级——知识库新增 7 个站内引导页面（检测/选型/费用/行业方案/深圳/30 问/学院）与引用规则，修正「服务数 vs 卡点数」表述；`chatFallback` 与首页 FAQ 按已核实事实收紧，去掉未核实的客户结果数字（91 项、4 类建模、连续数月引荐、60 组词+中东短名单）；构建与知识库自检通过。
- **2026-11-29 第四十五轮**：AI 售前顾问的确定性 fallback 升级——新增「选型 / 行业方案 / 检测工具」三类意图分支（此前会落到通用回答），修正中英文「卡点数量」表述，去掉英文 fallback 中未核实的「ChatGPT 连续数月引荐」；接口实测 4 类提问均返回正确分支与站内链接。
- **2026-11-30**：（用户确认解除阻塞后）加入 Bing 站点验证文件 `public/BingSiteAuth.xml`；公司邮箱改为 `chingeo@chingeo.com`；联系人更新（周荣岳→江浙沪销售负责人，新增吴科一 江苏办事处负责人，崔跃不变）；用生产测评跑了**首次真实 AI 可见性基线**：总分 55/100、提及率 6%、引用率 33%、品牌认知 100%、可读性 90，详见 `docs/research-2026-11/ai-baseline-2026-11-30.md`。
- **2026-12-03 词库对照**：按负责人给出的六类词（服务交付 / AI 平台 / 痛点结果 / 对比概念 / 行业场景 / 价格选型工具）逐词落到页面，见 `docs/research-2026-11/keyword-lexicon-2026-12.md`。新建平台专项页 `/ai-platforms`（ChatGPT、Perplexity、Gemini、AI 概览、Copilot、Claude 六平台对照，出处同 `geo-agency-selection` 第三节，含 FAQPage、`.md`、llms、导航「更多 → 平台」）；新增术语「AI 声量份额」；`/services/geo` 中文标题补「GEO 优化服务 / 生成式引擎优化」、英文标题补「Generative Engine Optimization」，正文新增「GEO 服务是什么」（AI 搜索优化、大模型搜索优化、AI SEO、LLM optimization 等同义说法）与 FAQ「GEO 优化有用吗」。国内 AI 平台词（DeepSeek、豆包、Kimi、元宝）仍待确认业务边界，未做。
- **下一轮**：等待负责人对真实性待办给出决定；`/platforms/chinese-ai`（需确认业务边界）；24 题 AI 基线（需 API key 或人工运行）；原创数据报告素材（需数据库）；评估东莞 / 宁波城市页。

## 0. 结论先行

1. **0 点击不是内容质量问题，是渠道 + 页面形态 + 站外权威三重错配**。中文买家在百度（约 50%）、必应中国（约 22%）、360 和中文 AI（豆包、千问、DeepSeek、元宝）里搜「服务商 / 哪家好 / 多少钱 / 怎么做」；Google 在中国大陆不可用。英文页拿到的只有 `export core web vitals`、`ai crawler`、`json-ld structured data` 这类开发者词，买家不会搜。
2. **英文不砍，但降级**：英文页的作用改为「机构可信度 + AI 引用 + 外链载体」；英文商业词优先级降为 P3，不再作为 KPI。
3. **最该补的是商业意图的「落地页形态」，不是更多文章**：现在第一类（商业调查）只有 2 篇 `/insights/` 文章，没有服务商选型页、行业方案页、平台专项页、计费与验收页。
4. **行业垂直词是唯一低竞争 × 高匹配的入口**：光伏 / 储能 / 机械设备 / 汽配 / PCB / 医疗器械 × 出海 × GEO，中文 SERP 几乎无人占位，站内已有 5 篇行业长文可以升级复用。
5. **站外权威是最大缺口**：域名 2026-10 才上线，Common Crawl 尚未抓取，Clutch / GoodFirms / Sortlist / DesignRush / Wikidata / Crunchbase 全部没有档案，品牌词被 CHINGEO Ltd、CHIMGEO 等同名实体稀释。新站无外链，站内页面不可能靠内容单独排上去。
6. **先止损**：停止为 llms.txt / 特殊 schema / AI 专用分块加投入（Google 官方明确不要求；llms.txt 实测极少被请求），停止以 Google 曝光作为核心指标。

---

## 1. 诊断（证据来自 `docs/research-2026-11/`）

### 1.1 渠道错配

| 证据 | 含义 |
|---|---|
| GSC 近 3 个月 0 点击、约 38 曝光、10 条查询全是英文技术词 | 站点只在 Google 拿到「开发者顺手词」，没有买家词 |
| `entity meaning in kannada` 出现在查询里 | Google 已把站点语义归入「通用技术/词典站」，不是「B2B 出海 GEO 服务商」 |
| 百度 suggest 里已有「GEO 服务商前十名 / 哪家好 / 怎么选 / geo优化多少钱 / 豆包搜索排名优化」 | 中文侧需求已被市场验证，且进入比价阶段 |
| StatCounter 2026 中国搜索份额：百度 49%–50.8%、Bing 21.7%–22.8%、360 8.95%–18% | 中文战场是百度 + 必应中国 + 360；Google 大陆不可用 |

### 1.2 页面形态错配

- 126 个可索引 URL 里，教育类内容（20 篇洞察 + 11 条术语 + 4 门课 + 12 课时）约 47 个，商业落地页只有 3 个服务页 + 2 个案例 + 2 个行业方案 + `/audit`。
- 第一类（商业调查）只有 `geo-agency-selection`、`geo-agencies-public-info` 两篇，且是 `/insights/` 文章，不是可转化的选型页。
- 行业词素材已有（光伏、储能、机械、汽配、PCB 五篇长文），但没有对应的行业方案页（`/solutions/*` 只有医疗、环保两个）。

### 1.3 站外权威错配

- 上线约 2 个月（证书最早 2026-10-06）；Common Crawl 最新索引无抓取记录。
- 国际目录（Clutch / GoodFirms / Sortlist / DesignRush / geoagencies）无档案；Wikidata 无条目；品牌词无第三方结果。
- 站外提及≈0：Ahrefs 7.5 万品牌研究里，品牌提及与 AI 可见性的相关系数 0.664，外链只有 0.218。

---

## 2. 目标与衡量（换掉旧 KPI）

| 维度 | 指标 | 口径 / 工具 |
|---|---|---|
| 中文搜索收录 | 百度收录页数、必应中国收录页数 | 百度搜索资源平台、Bing Webmaster Tools（站点已有 IndexNow，必应收录快） |
| 排名 | 目标中文词进入百度 / Bing / 360 前 3 页的个数 | 每两周手动或工具抽测，**不报 Google 曝光** |
| AI 可见性 | 24 条固定题库的「提及率 / 是否推荐 / 是否给官网链接」 | `monitor-questions-24.csv` + `ai-monitoring-sop.md`，每月一次、每季度全量 |
| 官网获客 | 测评提交数、预约数、AI 引荐访问（GA4「AI Assistant」渠道组） | 自有后台 + GA4 + Vercel Analytics |
| 品牌 | 「云端智荐 / ChinGEO」检索是否出现官网与第三方提及 | 百度 / Bing / 知乎站内搜索，每两周一次 |

---

## 3. 关键词体系（中文主战场，英文降级）

完整词表、竞争强度与证据见 `docs/research-2026-11/keyword-map-2026-11.md` 第 4 节。摘要：

| 词簇 | 主词（中） | 页面类型 | 竞争 | 优先级 |
|---|---|---|---|---|
| A 服务商与选型 | GEO 服务商 / GEO 公司哪家好 / 出海 GEO 服务商 | 服务商选型落地页 `/geo-providers` | 高 | P0 |
| A 制造业 | 制造业出海 GEO / 工厂 AI 搜索获客 | `/solutions/manufacturing` | 低-中 | P0 |
| A 出海 | 出海 GEO / 品牌出海 GEO | 主服务页 `/services/geo` | 中高 | P0 |
| A 外贸 | 外贸 GEO / 外贸 AI 搜索优化 | 外贸 GEO 方案页（可先并入 `/services/geo` 小节） | 中高 | P1 |
| B 工具 | AI 可见性检测 / AI 搜索可见性监测 / GEO 检测工具 | 升级 `/audit` | 低 | P0 |
| B 平台 | 豆包搜索排名优化 / DeepSeek 排名优化 / AI 搜索排名优化 | `/platforms/chinese-ai`（后续拆豆包、DeepSeek） | 中高 | P0/P1 |
| D 行业垂直 | 光伏 / 储能 / 机械 / 汽配 / PCB / 医疗器械 × 出海 × GEO | `/solutions/*` 行业方案页 | 低 | P0/P1 |
| E 培训 | GEO 优化培训 / GEO 课程 | 优化 `/academy/geo` | 高 | P1 |
| C 认知 | GEO 是什么 / GEO 和 SEO 区别 / llms.txt | 现有术语与长文（改写中文优先） | 高/中 | P2/P3 |
| F 英文 | GEO agency / manufacturing SEO agency / China marketing agency | 保留服务页，不加投 | 极高 | P3 |

**一句话分工**：中文页负责「让中国老板找到我们」；英文页负责「让海外买家和 AI 认得出我们客户的官网」——两套词不要混。

---

## 4. 页面工程（P0 → P1）

### 4.1 先补的 10 个页面（按 ROI）

1. `/audit` 升级：标题 / H1 / 首屏 / FAQ 改为「AI 可见性检测、AI 搜索可见性监测、GEO 检测工具」（工具检测范围如实写 ChatGPT / Perplexity / Gemini，不承诺排名、写清样本有限）。
2. `/solutions/manufacturing` 新建：制造业出海 GEO / 工厂 AI 搜索获客。
3. `/solutions/solar-pv` 新建：光伏出海 GEO（复用 `geo-solar-pv` 文章）。
4. `/solutions/energy-storage` 新建：储能与锂电池出海 GEO（复用 `geo-energy-storage-batteries`）。
5. `/solutions/machinery` 新建：机械设备与机床出海 GEO。
6. `/solutions/auto-parts` 新建：汽配出海 GEO。
7. `/solutions/pcb-electronics` 新建：PCB 与电子制造出海 GEO。
8. `/geo-providers` 新建：服务商选型页，用「6 条可核验动作」差异化，不做榜单、不点名贬低；现有 `geo-agency-selection` 文章作为深度补充并互链。
9. `/platforms/chinese-ai` 新建：豆包 / DeepSeek / 千问 / 元宝 的平台内容形态与复测方法（不承诺排名）。**前置确认：我们是否对外提供「国内 AI（豆包/DeepSeek）可见性」服务；如果不提供，这一页只能作为认知内容或不建，不能写成服务承诺。**
10. `/academy/geo` 优化：标题改「GEO 优化培训：从 0 到能自测的 15 节课」，加「学完能自查什么」清单，挂 `/audit` 课后自测。

### 4.2 每个新页面的工程改动清单（6 处，已在源码核对）

| 改动 | 文件 |
|---|---|
| 路由种类 / 路径 | `src/site/links.ts`（`Route` 联合类型 + `routePath`） |
| 解析与静态生成 | `src/site/routes.ts`（`resolveRoute` / `allRoutes` / `PAGE_GROUP`） |
| 标题描述 | `src/site/meta.ts`（新页面要写中文主词在前、≤30 汉字的标题） |
| 渲染分支 / 新 view | `src/site/RouteView.tsx` + `src/views/*` |
| 更新日期 | `src/lib/site.ts` 的 `PAGE_UPDATED`（只改实际改正文的那一类） |
| 自动产物 | sitemap / llms.txt / `.md` 自动生成，无需手写 |

### 4.3 现有页面要改的地方

- `/services/geo`：H1 与标题补「GEO 服务」，补「GEO 服务怎么收费（两种合作方式，不写金额）」「GEO 服务周期与验收」「怎么判断 GEO 服务商是否靠谱」三个小节，FAQ 补价格与选型问法。
- `/services/seo-website`：H1 补「外贸 SEO」「独立站」。
- `/services/ai-customer-service`：H1 补「外贸 AI 客服」。
- 术语页与洞察文章：把商业页内链锚文本改为「GEO 服务」「出海 GEO 服务」等买家说法；GEO 主题文章的 `relatedServices` 一律优先 `geo`。
- 首页：标题与描述已含定位，暂不动；等新行业页上线后在首页加「行业方案」入口。

---

## 5. 站外 GEO（决定成败）

优先级与可执行清单见 `docs/research-2026-11/citation-targets.csv`（A 层 = 0–3 个月）。摘要：

1. **实体档案（先做，1 周内）**：百度百科（如有资质与可靠来源）、Wikidata、Crunchbase、天眼查/企查查认领、LinkedIn 公司页；把官网、知乎、B 站、公众号统一进 `sameAs`；扩大品牌消歧说明（补 CHINGEO Ltd、CHIMGEO 等冲突源）。NAP（名称 / 地址 / 电话）与工商登记保持一致——当前官网地址与天眼查年报地址有差异，需用户确认统一口径。
2. **国际目录（0–3 个月，免费为主）**：Clutch（已有 GEO 品类，暂未发现中国内地服务商，是稀缺窗口）、GoodFirms、Sortlist、DesignRush、geoagencies.com；全部用同一套英文介绍（见 `docs/entity-profiles.md`）。
3. **中文内容矩阵（持续）**：知乎（DeepSeek 实时检索知乎内容）> 公众号（元宝信源）> CSDN / 腾讯云 / 阿里云开发者社区 > 搜狐号 / 百家号 / 网易号 > 福步外贸论坛。同一稿三版：知乎=问答结构、公众号=案例切入、官网=权威原版（带表格、来源、日期）。
4. **第三方共识（30–90 天）**：行业媒体投稿 / 采访、播客、客户官网反向链接（需客户同意）、原创数据报告（用 `bun run audit-stats` 的聚合数据，真实可核实）。
5. **中文「GEO 榜单」不买**：检索到的中文榜单几乎全是投稿/软文渠道，互相矛盾、AI 不采信；换成「可核验的原创数据 + 第三方采访」。

---

## 6. 技术项（只列需要动的）

| 项 | 现状 | 动作 |
|---|---|---|
| AI 爬虫可访问 | robots 放行 30+ UA，实测 8 种全 200 | 保持 |
| HTML hreflang | 已有 `<link rel="alternate" hrefLang>`（线上实测 3 条），sitemap 也有 | 保持（无需再改） |
| llms.txt / llms-full | 已在线且完整 | **维持，不再加码** |
| 特殊 AI schema / AI 专用分块 | — | **不做**（Google 明确不要求） |
| 百度 / Bing / 360 站长平台 | 验证码走环境变量，需人工开通与提交 | 用户操作（见 §8 待办） |
| NAP 一致性 | 官网地址与工商年报表述不同；成都分公司未披露 | 用户确认后统一 |
| Common Crawl 未抓取 | 需要时间与外链 | 通过 §5 外链自然解决，不用单独操作 |

---

## 7. 监测（从今天起按这个口径汇报）

- **月度 10 分钟**：`docs/research-2026-11/ai-monitoring-sop.md` 的流程；GSC「生成式 AI 性能报告」看展示、Bing Webmaster Tools「AI Performance」看引用、GA4「AI Assistant」渠道组看流量。
- **季度全量**：24 条固定题库 × 8 平台 × 每题 3 次；记录提及率、推荐率、引用 URL、竞品。
- **归因补盲**：AI 推荐常表现为品牌词搜索与直接访问，不出现 referral；监测时同时记录品牌词搜索量与表单「从哪里知道我们」。

---

## 8. 工具与技能选型（已落地）

2025–2026 年高口碑工具（安装量 / star 数据来自 2026-11-29 实时查询）：

### 8.1 已安装的 Agent 技能（`npx skills add ... -g`，装在 `~/.agents/skills/`）

| 技能 | 来源 | 安装量/热度 | 用途 |
|---|---|---|---|
| `ai-seo` | coreyhaines31/marketingskills（GitHub 63k star） | 177.4K installs | AI 引用 / GEO 的方法与检查清单 |
| `seo-audit` | 同上 | 269.9K installs | 技术 SEO 与页面审计 |
| `schema` | 同上 | 100.4K installs | 结构化数据 |
| `site-architecture` | 同上 | — | 页面体系与内链 |
| `content-strategy` | 同上 | — | 选题、主题集群、内容日历 |
| `link-building` | 同上 | — | 外链与提及（含红线提示） |
| `directory-submissions` | 同上 | — | 目录提交（含 listing kit） |

> 使用方式：在后续会话里直接说「用 ai-seo / seo-audit 做……」，或让我调用 `skill` 工具加载。
> 官方 Anthropic 的 `anthropics/knowledge-work-plugins@seo-audit`（4.1K installs）可作为交叉校验，暂不重复安装。

### 8.2 MCP server（按需接入，均需 API key 或账号）

| MCP | 用途 | 成本 |
|---|---|---|
| `AminForou/mcp-gsc`（2.3k star） | 直接在对话里查 GSC 查询词、页面、索引状态 | 免费，需 Google 服务账号 |
| `ahonn/mcp-server-gsc`（289 star） | 同上，轻量替代 | 免费 |
| 官方 `ahrefs/ahrefs-mcp-server` / `Skobyn/dataforseo-mcp-server` | 外链、关键词量、SERP 数据 | 付费 API（Ahrefs 订阅 / DataForSEO 按量） |
| `firecrawl/firecrawl-mcp-server`（7.9k star） | 抓取竞品与 SERP 页面、批量内容审计 | 免费额度 + 付费 |

> 本站当前没有 GSC 服务账号与付费 SEO API，先用 Google 官方页面与站长平台后台，等有账号再接 MCP。

### 8.3 AI 可见性监测平台（付费可选，DIY 优先）

| 工具 | 覆盖 | 适配我们的地方 |
|---|---|---|
| Otterly AI / Peec AI / ZipTie / LLMrefs | ChatGPT、Perplexity、Google AI Overviews 等 | 有中英文双市场时用 Peec 或 LLMrefs |
| Profound / Ahrefs Brand Radar / Semrush | 大型项目 | 有预算再看 |
| DIY（先用） | 24 题固定题库 + 8 平台人工复测 | 零成本，见 `docs/research-2026-11/monitor-questions-24.csv` |

### 8.4 免费工具链（已能在本地/浏览器直接用）

Google Search Console（生成式 AI 报告）、Bing Webmaster Tools（AI Performance + IndexNow）、百度搜索资源平台、360 站长平台、GA4（AI Assistant 渠道组）、PageSpeed Insights API、Google / 百度 suggest 接口（关键词验证）、本站 `bun run seo:audit`（静态 + `--live` + `--gsc`）。

---

## 9. 90 天执行节奏

| 阶段 | 动作 | 验证 |
|---|---|---|
| 0–30 天 | ① `/audit` 升级（本轮已开始）；② 新建 manufacturing、solar-pv 两个方案页；③ 开通并提交百度 / Bing 站长平台；④ 站外先发 5 篇（知乎 2、CSDN 1、搜狐/百家号 2）；⑤ 跑一次 24 题 AI 基线 | 百度/必应收录数；`/audit` 提交量；品牌词检索是否出现官网 |
| 30–60 天 | ① 补 energy-storage / machinery / auto-parts / pcb 四个方案页；② 上线 `/geo-providers` 与 `/platforms/chinese-ai`；③ 站外累计 15 篇；④ 建立 30 条固定题库 | 目标词进入百度/Bing 前 3 页的个数；题库提及/推荐率变化 |
| 60–90 天 | ① 优化 `/academy/geo`；② 区域页试水 2–3 城；③ 计费与验收页；④ 用真实数据做一次 GEO 试点公开报告 | 中文自然流量、AI 引荐、询盘来源；双周对比 |

---

## 10. 不做什么（止损清单）

- 不再为 `llms.txt`、特殊 schema、AI 专用「分块」投入（保留现有实现即可）。
- 不写自吹自擂的「best GEO agency」自排名榜单（数据显示自宣榜单 69% 的引用不带推荐）。
- 不买中文「GEO 服务商榜单」软文位、不买链接、不刷提及。
- 不再批量写英文技术科普长文；英文内容只做信任与引用载体。
- 不承诺「AI 一定推荐」「保证排名」；不写价格。
- 不在同一天批量上线结构相同的页面（Google 的 scaled content abuse 规则）。

---

## 11. 待用户确认 / 需要人工完成

1. **百度搜索资源平台、Bing Webmaster Tools、360 站长平台**：完成验证（环境变量已有位置）、提交 sitemap。
2. **NAP 一致性**：官网地址与工商年报表述不同；成都分公司是否披露。
3. **官方账号**：LinkedIn 公司页、公众号、知乎机构号、Crunchbase / Wikidata / 百度百科的主页地址（开通后加进 `src/lib/site.ts` 的 `SAME_AS`）。
4. **案例证据**：`docs/fact-check.md` 里「待确认」的客户数据与截图，确认后才可对外写。
5. **付费工具预算**：Ahrefs / Semrush / DataForSEO / AI 可见性平台是否采购。
6. **内容审核节奏**：方案页与文章由谁终审（真实性红线需要人复核）。
