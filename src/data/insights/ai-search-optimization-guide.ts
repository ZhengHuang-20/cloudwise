import type { Insight } from './types';

export const aiSearchOptimizationGuide: Insight = {
  slug: 'ai-search-optimization-guide',
  topic: 'geo',
  author: 'founder',
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-27',
  keywords: {
    zh: ['AI 搜索优化', 'AI 搜索优化怎么做', '怎么让 AI 推荐我的品牌', 'AI 搜索排名优化', '制造业 AI 搜索优化'],
    en: ['how exporters get found in ChatGPT', 'AI search optimization for exporters', 'AI visibility check for exporters'],
  },
  relatedServices: ['geo', 'seo'],
  relatedTerms: ['term-geo', 'term-ai-overviews', 'term-entity', 'term-ai-visibility', 'term-citation'],
  relatedLessons: ['lesson-c-1-1', 'lesson-c-3-1'],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: 'AI 搜索优化怎么做？制造业出海企业的 6 步自测与改进',
    description:
      '海外买家问 ChatGPT、Gemini 找供应商时，怎么让 AI 提到、引用并正确描述你？本文给出 6 步自测清单、常见做法与效果边界，以及制造业出海企业的优先顺序。',
    answer:
      '出海企业的 AI 搜索优化，是让海外买家问 ChatGPT、Gemini 时，AI 能提到、引用并正确描述你：先确认官网能被 AI 读取，再把可核对的资料写成可引用内容，最后用固定问题按月复测。本文不涉及百度、豆包等国内平台。',
    body: `## 先分清三件事：被提到、被引用、被推荐

- **被提到**：AI 的回答里出现了你的品牌名；
- **被引用**：AI 把你的网页列为来源，读者可以点开核对；
- **被推荐**：AI 在候选名单里优先推荐你。

三者难度依次上升。前两个主要取决于内容可读性与可核对性；「被推荐」更多取决于站外的第三方共识（目录、媒体、评价、客户），不是官网单方面能决定的。

## 6 步自测与改进

### 1. 查抓取：AI 能不能读到你的网站

- robots.txt 是否放行 GPTBot、OAI-SearchBot、PerplexityBot、ClaudeBot 等（[AI 爬虫说明](/glossary/ai-crawlers)）；
- 用 \`curl\` 或不执行 JavaScript 的方式打开页面，正文是否还在；
- 参数、认证是否只放在 PDF 与图片里。

### 2. 查结构化：机器能不能理解页面

- 是否有 Organization、Service、Article、FAQPage 等结构化数据；
- 参数表是不是 HTML 表格（而不是图片）；
- 页面标题与 H1 是否讲同一件事。

### 3. 查资料：能不能被第三方核对

认证有没有编号、发证机构与有效期；参数有没有测试标准；案例有没有获得公开授权。没有可核对的资料，内容写得再好也无法被引用。

### 4. 查第三方来源：别人怎么描述你

在行业目录、协会、认证机构数据库、行业媒体、客户官网上搜自己的品牌名。如果只有官网自说自话，AI 缺少独立印证，推荐就难。

### 5. 查基线：现在到底什么位置

准备 10～20 个买家真正会问 AI 的问题（例如「某类中国供应商有哪些」「某认证是否有效」「交期与 MOQ」），在 ChatGPT、Perplexity、Gemini 等平台各问 2～3 次，记录：有没有提到你、引用了哪个 URL、推荐了哪些竞品。

### 6. 查复测：怎么判断变好了

同一组问题、同一批平台，每月复测一次，记录提及率、引用来源与排名的变化；同时看来自 AI 平台的访问与询盘。单次结果不能当成结论——AI 回答本身有随机性。

## 常见做法与效果边界

**有效**：

- 每个页面开头用一两句话直接回答标题里的问题；
- 用表格、步骤、对比组织信息，数字写清出处；
- 公司名称、地址、业务描述在各平台保持一致（实体一致）；
- 行业目录、协会、媒体、客户官网上的第三方提及。

**边界**：

- 不保证被推荐、不保证排名第一——AI 的回答取决于它检索到的公开来源；
- 「被提到」不等于「被推荐」，两者要分开衡量；
- 一次测试不能写成「长期稳定」；
- 买榜单、买链接、刷量不能解决推荐问题，还会带来风险。

## 制造业出海企业的优先顺序

1. 先把产品页的参数、认证与检测报告写成可引用的表格；
2. 再做行业方案页，回答「这类企业该准备什么证据」；
3. 然后建第三方来源：行业目录、协会、展会名录、认证数据库、行业媒体；
4. 最后扩大监测范围与语言市场。

先做前两步，通常比一开始就铺大量文章更有效。

## 自己动手的最小方案

每月留 10 分钟：固定 10 个问题，在本月固定的 3 个平台上各问一次，把「是否提及 / 引用了谁 / 推荐了哪些品牌」记在同一张表里。连续三个月，就能看出趋势。方法细节见[GEO 效果怎么衡量](/insights/how-to-measure-geo-results)。

## 从哪开始

想先看现状，可以申请一次[免费的 AI 可见性测评](/audit)；服务范围见[出海 GEO 服务](/services/geo)；怎么挑服务商见[GEO 服务商怎么选](/geo-providers)；外贸企业的完整做法见[外贸 GEO 优化是什么](/insights/export-geo-guide)。

## 参考资料

- [Google：AI 功能与网站](https://developers.google.com/search/docs/appearance/ai-features)：AI 概览与 AI 模式如何选用和链接网页
- [Google：生成式 AI 功能优化指南（2026 年 5 月）](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)：Google 对 AI 搜索优化的官方说明，其中写明可以忽略 llms.txt 这类文件
- [Google：JavaScript SEO 基础](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)：依赖 JavaScript 渲染的页面为什么可能读不到正文
- [OpenAI：爬虫说明](https://developers.openai.com/api/docs/bots)：OAI-SearchBot、ChatGPT-User、GPTBot 的用途
- [Perplexity：爬虫说明](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)：PerplexityBot 与 Perplexity-User 的用途
- [Anthropic：爬虫说明](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)：ClaudeBot、Claude-User、Claude-SearchBot 的用途`,
    faqs: [
      {
        q: 'AI 搜索优化和 SEO 是一回事吗？',
        a: '不是。SEO 面向搜索结果排序，AI 搜索优化面向 AI 回答里的提及与引用；两者共用同一套官网与内容基础，但衡量方式和部分做法不同。',
      },
      {
        q: '需要为 AI 单独写一套内容吗？',
        a: '不需要。Google 官方明确不建议为 AI 单独写内容或把页面拆成碎片；AI 需要的「可引用结构」就是正常的好内容：先给答案、用表格与步骤、数字带出处。',
      },
      {
        q: '多久能见效？',
        a: '不承诺时间。先做基线，第二个月起每月复测，90 天做一次复盘；观察提及、引用来源、AI 来源访问与询盘的变化。',
      },
      {
        q: '没有预算请服务商，自己能做吗？',
        a: '可以。先修官网可读性与结构化数据、把认证与参数整理成网页表格、每月用固定问题集自测，这三件事不需要外部服务商。',
      },
    ],
  },
  en: {
    title: 'How exporters get found in ChatGPT and Gemini: a six-step check',
    seoTitle: 'How exporters get found in ChatGPT and Gemini',
    description:
      'When overseas buyers ask ChatGPT or Gemini for suppliers, are you mentioned? A six-step check for exporters, with what works, the limits and what manufacturers should do first.',
    answer:
      'For exporters, AI search optimization means being mentioned, cited and described correctly when overseas buyers ask ChatGPT, Gemini or Perplexity for suppliers. First make sure AI can read your website, then turn verifiable material into citable content, and finally re-test a fixed question set monthly. This guide does not cover Baidu, Doubao or marketing to buyers inside China.',
    body: `## Three different goals: mentioned, cited, recommended

- **Mentioned**: your brand name appears in an AI answer;
- **Cited**: AI lists your page as a source readers can open and check;
- **Recommended**: AI puts you near the top of its shortlist.

They get progressively harder. The first two depend mainly on readability and verifiability; being recommended depends more on third-party consensus (directories, media, reviews, customers) and cannot be decided by your own site alone.

## A six-step self-check

### 1. Crawlability: can AI read the site?

- Does robots.txt allow GPTBot, OAI-SearchBot, PerplexityBot and ClaudeBot (see [AI crawlers](/glossary/ai-crawlers))?
- Does the body text remain when JavaScript is not executed (check with \`curl\`)?
- Are parameters and certificates buried in PDFs and images only?

### 2. Structure: can machines understand the page?

- Are there Organization, Service, Article and FAQPage structured data blocks?
- Are parameter tables real HTML tables rather than images?
- Do the page title and H1 describe the same thing?

### 3. Evidence: can a third party check it?

Do certificates have numbers, issuing bodies and validity dates; do parameters reference test standards; can cases be published? Without checkable material, even good writing cannot be cited.

### 4. Third-party sources: what do others say about you?

Search for your brand in industry directories, associations, certification databases, trade media and customer websites. If only your own site describes you, AI lacks independent confirmation and recommendation is difficult.

### 5. Baseline: where do you stand today?

Prepare 10–20 questions buyers actually ask AI (for example "which Chinese suppliers make X", "is this certificate valid", "typical lead time and MOQ"), ask each two or three times on ChatGPT, Perplexity and Gemini, and record: were you mentioned, which URL was cited, which competitors were recommended.

### 6. Re-testing: how do you know it improved?

Use the same question set on the same platforms monthly, recording changes in mention rate, cited sources and position, alongside AI referrals and enquiries. A single run is not a conclusion — AI answers are non-deterministic.

## What works, and the limits

**Works:**

- Answering the page's question in the first one or two sentences;
- Tables, steps and comparisons, with sourced numbers;
- Consistent company name, address and description across platforms;
- Third-party mentions in directories, associations, media and customer sites.

**Limits:**

- No guarantee of being recommended or ranking first — AI answers depend on public sources it can retrieve;
- Being mentioned is not the same as being recommended, and both need separate measurement;
- One test cannot be described as "consistently stable";
- Buying rankings, links or traffic does not solve recommendation and carries risk.

## Priority order for exporting manufacturers

1. Turn product parameters, certificates and test reports into citable tables;
2. Build industry pages answering "what evidence should companies like us prepare";
3. Build third-party sources: industry directories, associations, trade-fair listings, certification databases, trade media;
4. Only then expand monitoring scope and language markets.

The first two steps usually matter more than publishing a large number of articles at once.

## A minimal DIY routine

Ten minutes a month: take ten fixed questions, ask them once each on three fixed platforms, and record "mentioned / cited source / competitors recommended" in the same table. After three months the trend becomes visible. Details are in [how to measure GEO results](/insights/how-to-measure-geo-results).

## Where to start

To see where you stand, apply for the [free AI visibility audit](/audit). Scope is in [export GEO services](/services/geo), provider selection in [how to choose a GEO agency](/geo-providers), and the full exporter playbook in [what export GEO optimization is](/insights/export-geo-guide).

## Sources

- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features): how AI Overviews and AI Mode select and link to pages
- [Google: optimising for generative AI features (May 2026)](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): Google's official guidance on AI search, including that files like llms.txt can be ignored
- [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics): why pages that rely on JavaScript rendering may not expose their text
- [OpenAI: crawlers](https://developers.openai.com/api/docs/bots): what OAI-SearchBot, ChatGPT-User and GPTBot are for
- [Perplexity: crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers): what PerplexityBot and Perplexity-User are for
- [Anthropic: crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler): what ClaudeBot, Claude-User and Claude-SearchBot are for`,
    faqs: [
      {
        q: 'Is AI search optimization the same as SEO?',
        a: 'No. SEO targets ranking in search results; AI search optimization targets being mentioned and cited inside AI answers. Both share the same website and content foundation, but the measurement and some of the work differ.',
      },
      {
        q: 'Do we need a separate content set for AI?',
        a: 'No. Google explicitly advises against writing separate content for AI or chunking pages into fragments; the "citable structure" AI needs is simply good content: answer first, tables and steps, sourced numbers.',
      },
      {
        q: 'How long does it take?',
        a: 'We do not promise a timeline. Start with a baseline, re-test monthly from the second month and review at 90 days, tracking mentions, cited sources, AI referrals and enquiries.',
      },
      {
        q: 'Can we do it ourselves without hiring an agency?',
        a: 'Yes. Fix website readability and structured data, turn certificates and parameters into HTML tables, and run a monthly self-test with a fixed question set — none of these requires an agency.',
      },
    ],
  },
};
