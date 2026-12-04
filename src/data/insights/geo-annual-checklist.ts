import type { Insight } from './types';

export const geoAnnualChecklist: Insight = {
  slug: 'geo-annual-checklist',
  topic: 'geo',
  author: 'founder',
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-03',
  keywords: {
    zh: ['GEO 检查清单', '2027 GEO 规划', 'AI 可见性 年度计划', 'GEO 怎么做 全年', '出海 GEO 计划'],
    en: ['GEO checklist', 'annual AI visibility plan', 'GEO roadmap for exporters', 'AI search yearly plan'],
  },
  relatedServices: ['geo', 'seo-website'],
  relatedTerms: ['term-ai-visibility', 'term-geo', 'term-citation'],
  relatedLessons: ['lesson-c-3-1', 'lesson-c-10-2'],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: '2027 年 GEO 检查清单：官网、内容、站外与监测一年该做什么',
    seoTitle: '2027 GEO 检查清单：官网、内容、站外与监测',
    description:
      '把 GEO 拆成一份可执行的年度清单：Q1 基线与官网修复、Q2 内容与行业页、Q3 站外信源、Q4 复盘与年度数据，附每月与每季检查点。',
    answer:
      'GEO 不是一次性的项目，而是按季度循环的四件事：先把基线测出来并修好官网可读性，再补内容与行业页，然后建站外信源，最后按月复测并在季度复盘调整。这份清单把每一季该做什么、怎么验收写清楚。',
    body: `## 为什么需要年度清单

GEO 的效果来自累积：内容、第三方来源、实体信息与复测数据都需要时间。没有固定节奏，很容易变成"想起来做一点"：这个月改标题，下个月发两篇文章，季度结束发现没有可比的数据。

下面是一份可以照做的年度循环，按季度推进。

## Q1：基线 + 官网修复（1–3 月）

**目标**：先知道现在在 AI 里是什么位置，并让官网能被 AI 读到。

- 固定问题集（8–12 题起步），在 ChatGPT、Perplexity、Gemini 与中文 AI 各测一轮，记录提及、引用 URL、竞品；
- 检查官网：AI 爬虫是否被放行、不执行 JavaScript 时是否有正文、参数是否只在 PDF/图片里、是否有结构化数据、sitemap 与 llms.txt 是否正常；
- 修技术底座：服务端渲染、结构化数据、页面标题与描述、canonical 与 hreflang；
- 建记录表与月报结构（结论、指标、变化原因、原始证据、下月动作）。

**验收**：有一份可复测的基线报告；官网的关键问题清单清零或排期。

## Q2：内容 + 行业页（4–6 月）

**目标**：让买家真正会问的问题，在官网都有可引用的答案。

- 一页一词：服务页、行业方案页、产品页各自对应明确的买家问题；
- 内容结构：首段直接回答、表格与步骤、数字带出处、FAQ；
- 行业页：按目标行业写"买家会问 AI 什么 + 官网要准备哪些可核验证据"；
- 旧文更新：把过时数据、失效链接修掉，只改 updatedAt。

**验收**：核心商业页与行业页上线；每个页面都有可核对的证据段落。

## Q3：站外信源（7–9 月）

**目标**：让 AI 在官网之外也能找到对得上的描述。

- 实体档案：Wikidata、Crunchbase、LinkedIn、天眼查/企查查认领，名称地址电话一致；
- 行业目录：Clutch、GoodFirms、Sortlist、DesignRush 等（免费为主，不买榜单）；
- 内容分发：知乎、公众号、头条、CSDN、福步等，官网先发、1–3 天后分发，保留原文链接；
- 第三方合作：客户官网反向链接（需授权）、行业媒体投稿或采访、展会/协会名录。

**验收**：每个来源登记网址与日期；品牌词搜索能看到官网与第三方提及。

## Q4：复盘 + 年度数据（10–12 月）

**目标**：判断哪些动作有效，并为下一年定方向。

- 24 题题库全量复测（每题多次），对比年初基线；
- 排名跟踪表更新：目标词进入前 3 页的数量；
- 复盘：哪些页面被引用、哪些问题零提及、哪些渠道带来询盘；
- 年度报告：用聚合数据（不含客户隐私）写一份行业观察，作为下一年的内容与媒体素材。

**验收**：有年度对比数据；有下一年度的页面与内容计划。

## 每月的固定动作

- 固定题库复测一次，填监测表；
- 发 1 篇有信息增量的内容，并分发 1 个平台；
- 更新 1 步站外（提交一个目录、发一次问答、争取一次提及）；
- 看一次询盘来源，记录哪些来自搜索/AI/直接访问。

## 常见误区

- **只做内容，不建站外**：AI 更愿意引用独立来源，官网自述不够；
- **只做一次**：AI 回答会变，必须按月复测；
- **追榜单**：中文 GEO 榜单多数是投稿内容，可核验性低，不如自己做数据与案例；
- **承诺排名**：任何服务商都做不到，别把预算押在承诺上；
- **忽视官网承接**：流量来了，页面读不懂、联系不上，等于白做。

## 从哪开始

如果只能做一件事：先把基线测出来。申请[免费的 AI 可见性测评](/audit)，或者按[24 题题库](/insights/ai-buyer-questions)自己测；方法论见[AI 搜索优化怎么做](/insights/ai-search-optimization-guide)，行业做法见[行业方案](/solutions)。

## 参考资料

- [Google：生成式 AI 功能优化指南（2026 年 5 月）](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)：Google 对 AI 搜索优化的官方说明，其中写明可以忽略 llms.txt 这类文件
- [Google：多地区与多语言网站](https://developers.google.com/search/docs/specialty/international)：多语言网址与 hreflang 的官方做法
- [Google Search Central 博客：生成式 AI 效果报告（2026 年 6 月）](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)：Search Console 中 AI 相关数据的发布说明
- [Bing Webmaster Tools 帮助：AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)：Bing 与 Copilot 里网站被引用的统计`,
    faqs: [
      {
        q: '这份年度清单适合多大规模的企业？',
        a: '适合有出海官网、想持续做 AI 可见性的 B2B 制造企业。预算有限时按 Q1 → Q2 → Q3 的顺序做，每季度只做一件核心的事，不要同时铺开。',
      },
      {
        q: '一定要按季度吗？',
        a: '季度只是节奏建议。关键是固定"基线—内容—站外—复盘"的循环，并按月复测；周期可以按团队人力压缩或延长。',
      },
      {
        q: '年度报告里的数据从哪里来？',
        a: '来自你自己的固定问题集复测记录与网站分析（只使用聚合、匿名数据，客户名称与询盘细节不公开，需授权才可引用）。',
      },
    ],
  },
  en: {
    title: 'GEO checklist for 2027: what to do each quarter across site, content, sources and monitoring',
    seoTitle: 'GEO checklist for 2027: what to do each quarter',
    description:
      'An annual GEO checklist: Q1 baseline and website fixes, Q2 content and industry pages, Q3 third-party sources, Q4 review and annual data, with monthly and quarterly checkpoints.',
    answer:
      'GEO is not a one-off project but a quarterly loop: measure a baseline and fix website readability first, then add content and industry pages, then build third-party sources, and finally re-test monthly and review each quarter. This checklist sets out what to do each quarter and how to accept it.',
    body: `## Why an annual checklist

GEO results compound: content, third-party sources, entity information and re-test data all take time. Without a fixed rhythm it becomes "a bit whenever you remember" — change a title one month, publish two articles the next, and at quarter end there is no comparable data.

Here is a yearly loop you can follow.

## Q1: baseline and website fixes (Jan–Mar)

**Goal**: know where you stand in AI answers and make the site readable by AI.

- Fix a question set (start with 8–12) and test on ChatGPT, Perplexity, Gemini and Chinese AI; record mentions, cited URLs and competitors;
- Check the site: are AI crawlers allowed, is there body text without JavaScript, are parameters only in PDFs/images, is structured data present, do sitemap and llms.txt work;
- Fix the foundation: server-side rendering, structured data, titles and descriptions, canonical and hreflang;
- Set up the monitoring sheet and monthly report structure (conclusion, metrics, causes, raw evidence, next actions).

**Acceptance**: a re-testable baseline report; the key website issues are resolved or scheduled.

## Q2: content and industry pages (Apr–Jun)

**Goal**: every question buyers actually ask has a citable answer on the site.

- One page per question: service pages and industry plans each address clear buyer questions;
- Structure: answer in the first paragraph, tables and steps, sourced numbers, FAQs;
- Industry pages: "what buyers ask AI + what verifiable evidence to prepare";
- Refresh old articles: fix outdated data and dead links, update only the updated date.

**Acceptance**: core commercial and industry pages live, each with checkable evidence sections.

## Q3: third-party sources (Jul–Sep)

**Goal**: AI can find consistent descriptions of you beyond your own site.

- Entity profiles: Wikidata, Crunchbase, LinkedIn, Chinese business registries — same name, address and phone;
- Industry directories: Clutch, GoodFirms, Sortlist, DesignRush and similar (free tiers first; do not buy rankings);
- Distribution: Zhihu, WeChat, Toutiao, CSDN, FOB forums; publish on the site first and distribute 1–3 days later with links back;
- Partnerships: customer website backlinks (with permission), trade-media contributions or interviews, trade-show and association listings.

**Acceptance**: every source recorded with URL and date; branded search shows the site and third-party mentions.

## Q4: review and annual data (Oct–Dec)

**Goal**: judge which actions worked and set next year's direction.

- Full 24-question re-test (several runs per question), compared with the January baseline;
- Update the rank tracker: how many target keywords reach the top three pages;
- Review: which pages were cited, which questions had no mentions, which channels brought enquiries;
- Annual report: publish an industry observation using aggregated, anonymised data as content and PR material for next year.

**Acceptance**: year-over-year comparison; a page and content plan for the next year.

## Monthly routine

- Re-test the fixed question set once and fill the monitoring sheet;
- Publish one piece with real information gain and distribute it on one platform;
- Advance one third-party source (submit a directory, answer a question, earn a mention);
- Review enquiry sources: search, AI, direct.

## Common mistakes

- **Content only, no third-party sources**: AI prefers independent sources; self-description is not enough;
- **Doing it once**: AI answers change, so monthly re-testing is essential;
- **Chasing rankings**: most Chinese GEO rankings are contributed posts with low verifiability; your own data and cases are worth more;
- **Promising rankings**: no agency can deliver this; do not spend budget on promises;
- **Ignoring the landing experience**: traffic that cannot understand the page or contact you is wasted.

## Where to start

If you do one thing, measure the baseline first: apply for the [free AI visibility audit](/audit) or test yourself with the [24-question buyer list](/insights/ai-buyer-questions). The method is in [how to do AI search optimization](/insights/ai-search-optimization-guide), and industry approaches are in [industry plans](/solutions).

## Sources

- [Google: optimising for generative AI features (May 2026)](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): Google's official guidance on AI search, including that files like llms.txt can be ignored
- [Google: multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international): the official approach to multilingual URLs and hreflang
- [Google Search Central blog: generative AI performance reports (June 2026)](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports): the announcement of AI-related data in Search Console
- [Bing Webmaster Tools Help: AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c): how citations of your site in Bing and Copilot are reported`,
    faqs: [
      {
        q: 'What size of company is this checklist for?',
        a: 'B2B manufacturers with an export website that want to keep improving AI visibility. On a limited budget, follow Q1 → Q2 → Q3 in order and do one core thing per quarter rather than everything at once.',
      },
      {
        q: 'Does it have to be quarterly?',
        a: 'Quarters are only a suggested rhythm. The important part is the fixed loop of baseline, content, sources and review, with monthly re-testing; the cycle can be compressed or extended to fit your team.',
      },
      {
        q: 'Where does the annual report data come from?',
        a: 'From your own re-test records and site analytics, using aggregated, anonymised data only. Customer names and enquiry details are not published without permission.',
      },
    ],
  },
};
