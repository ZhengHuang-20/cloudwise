# SEO / GEO 经验教训

每次被人指出写法或做法有问题，就在这里补一条规则。为本站写文章、术语或改页面前先读一遍。规范本体见 `geo-content-guide.md`，方案见 `seo-geo-plan.md`。

格式：`日期 | 问题 | 以后怎么做`

| 日期 | 问题 | 以后怎么做 |
|---|---|---|
| 2026-11-03 | （示例，可删）新文章与已有文章抢同一个词 | 动笔前先查 `src/data/insights/` 与术语表；同一个词只保留一个页面 |
| 2026-11-04 | 课程正文里有无出处的统计（“超过 54% 的采购决策者”“首个回复者胜率高出 70%”“跳出率 90% 以上”），还有一处写了 AI 客服的投入金额 | 数字必须有出处（链接或注明来自哪个客户、哪段时间的数据），找不到出处就改成不带数字的说法；课程、文章同样不写任何金额；模型名不写具体版本号（如 ChatGPT-4o），避免过时 |
| 2026-11-04 | 英文 `<title>` 普遍超过 60 字符，加上「 - ChinGEO」后被搜索结果截断 | 标题放不下时由 `page.tsx` 的 `fitTitle` 去掉品牌后缀或换用 `shortTitles`；新写英文标题控制在 60 字符内，中文约 30 个汉字（英文字母按半个计） |
| 2026-11-20 | 发布节奏的“一天最多 1 篇”限制妨碍按行业集中补齐内容 | 取消每日 / 每周篇数上限；批量发布时每篇必须是不同的目标词与行业角度，出处可查证，不发同质化文章 |
| 2026-11-22 | 10 篇结构相似的文章在同一天（11-20）上线，且多数是公开知识的重写，有被当成批量生成内容的风险 | 不恢复总量上限，但批量稿件每天最多上线 3 篇、`publishedAt` 写实际上线日；每篇必须有信息增量（测评聚合数据、客户实例、带日期截图或自己整理并注明出处的对比），见 `geo-content-guide.md` 第 2、4 节 |
| 2026-11-27 | 英文 `<title>` 有 9 页放不下 60 字符，靠 `page.tsx` 的 `shortenEnglish` 机器截断，读起来是半句话（如「Case study: reading one week of data on the Aikang…」） | 完整英文标题放不下时，在 `src/site/meta.ts` 的 `EN_SHORT_TITLES` 里按路由登记一条人工短标题；它只影响 `<title>`，不改 H1、描述与 JSON-LD。新增页面后跑 `bun run seo:audit`，出现 `meta/title-overflow` 就补一条 |
| 2026-11-29 | 用 GSC 3 个月 0 点击判断成内容质量问题，继续按英文技术科普词批量写文章 | 先分清「我们的客户在哪搜」与「客户的海外买家在哪搜」：中文买家在百度/必应中国/360/中文 AI 搜中文词，英文页只做信任与 AI 引用载体；商业意图优先做行业方案页与选型页，不用文章堆数量。方案见 `docs/seo-geo-master-plan-2026-11.md` |
| 2026-12-02 | robots.txt 末尾写了非标准的 `LLMs-Txt: https://chingeo.com/llms.txt`，站长工具判为「语法有误 (line 40)」 | robots.txt 只写 RFC 9309 的 `User-Agent` / `Allow` / `Disallow` / `Sitemap`，不写 `LLMs-Txt`、`LLMS` 这类自定义指令；llms.txt 靠 `/llms.txt` 本身和页面 `<head>` 的 `rel="alternate"`（`src/site/RootLayout.tsx`）被发现。改完跑 `bun run seo:audit`，会检查 `robots/nonstandard-directive` |
| 2026-12-03 | 12-01 的首页「AI-Ready」改版把 H1 写成「#1 Recommendation」「优先推荐你的工厂」「被 AI 首推」，改了 `TAGLINE` 定位，FAQ 写了测评实际没有的「多次采样」，表单新增的「主营产品词」提示能让结果更准却根本没发给后端，`knowsAbout` 加了 `China Manufacturing Sourcing`；同时案例页里 11-29 就列出的金额、龙头、小巨人、320% 等待确认说法一直没撤 | 定位只跟 `TAGLINE`；页面上描述的功能必须和代码一致（改文案前先查实现）；关键词塞满不等于 GEO。`bun run seo:audit` 新增 `redline/term` 检查（标题、描述、Markdown 正文、llms.txt、视图文案里的绝对化用语、承诺结果与金额），CI 里命中即失败；确需引用时在源码同一行加 `redline-ok` 并写出处。待确认的客户说法没有材料就撤下，不在页面上保留 |
| 2026-12-07 | 定位由「专注中国 B2B 出海 GEO 的服务商」改为「外贸 B2B 获客服务商」，「SEO 与建站」拆回外贸独立站（`/services/website`）与谷歌 SEO（`/services/seo`）两页 | 这次是负责人在改版方案里明确选定的（方案 A 与拆分，见 `docs/site-redesign-plan-2026-12.md` 第 7 节），不是擅自改动。以后仍然只跟 `TAGLINE`：改定位必须有用户的明确决定，并同步 CLAUDE.md「站点定位」一段、`docs/entity-profiles.md` 与 `docs/fact-check.md`；合并或拆分页面时，旧地址 301 到新页面，站内链接直接改到新地址，不靠跳转 |
| 2026-12-08 | 近期来联系的多是同行，复盘发现 `ai-crawler-logs`、`llms-txt-guide`、`search-console-ai-clicks` 三篇的读者主要是同行与开发者，不是采购方；站点目标读者是制造业出海企业与需要 GEO 服务的买家 | 这三篇已下架，旧地址 301 到 `/insights`（`next.config.mjs` 的 `retiredInsights`，含 `.md`）。选题先问「采购方会不会搜、会不会用它做决定」，只有同行会搜的技术实操类不再写成站内文章；服务商选型、合同、验收类文章买家会读，保留。学院与术语库牵涉面大，等有线索来源数据与 90 天观察结果再评估，不要凭印象删。顺带观察：Google 曾把站点理解成通用技术词典站，术语库里与业务无关的通用技术词（如核心网页指标、结构化数据）可能加重这一偏移，后续评估精简 |
| 2026-12-09 | 技术排查发现：`next start` 下 `/en` 的 308 跳转 `Location` 为空（通配规则 `/en/:path*` 在没有子路径时编译成空串）；109 个页面 JSON-LD 的 BreadcrumbList 用的是 `<title>` 长标题，和页面上看到的面包屑不一致；行业方案页（BOFU）正文内链只有 6～9 条，没有指向服务页、相关文章与其他方案；56 个页面的 meta description 被硬截断，含多个服务页与方案页 | 每条跳转规则都要有不带子路径的写法（如 `/en` 单列一条），改 `next.config.mjs` 后跑 `bun run test`（`tests/redirects.test.ts`）并用 `bun run seo:qa` 逐跳检查；结构化数据里的面包屑、FAQ 只写页面上看得到的文字（`seo:qa` 的 `breadcrumb-mismatch`、`faq-not-visible`）；行业方案页用 `Service`（由 Organization 提供，不带价格），页尾链到交付它的服务、`/geo-pricing`、相关文章与其他方案；服务、方案、案例页的描述写进长度范围（中文 65～85 字、英文 140～160 字符），放不下就改写原文，不靠 `fitDescription` 截断 |
