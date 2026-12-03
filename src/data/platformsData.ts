/**
 * /ai-platforms「AI 平台优化」专项页的内容：页面、Markdown 版、llms.txt 与 FAQPage 结构化数据共用。
 * 承接「平台名 + 优化 / 推荐 / 引用」这一类词：ChatGPT SEO、Perplexity SEO、Google AI Overviews optimization、
 * Gemini / Claude / Copilot brand visibility，以及中文的「ChatGPT 优化」「让 ChatGPT 推荐」等。
 *
 * 写作约束：
 * - 只写海外买家常用的平台（本站服务对象是海外买家），国内 AI 平台的收录与优化不在本页（见 docs/geo-content-guide.md 第 1 节）；
 * - 平台机制只写官方文档说过的，并附原文链接；没说过的写「官方未公开」。出处与 /insights/geo-agency-selection 第三节一致，
 *   改这里时一并核对那张表；
 * - 不承诺推荐或排名，不写价格；不为每个平台、每种问法单独造页面（Google 的规模化滥用内容政策）。
 */
import type { Bi } from '../lib/i18n';

export interface PlatformsPageContent {
  seo: { title: Bi; description: Bi };
  h1: Bi;
  intro: Bi;
  /** 正文（Markdown 子集，站内链接写相对路径） */
  guide: Bi;
  faqs: { q: Bi; a: Bi }[];
}

export const PLATFORMS_PAGE: PlatformsPageContent = {
  seo: {
    title: {
      zh: 'ChatGPT、Perplexity、Gemini 怎么优化：各 AI 平台引用规则',
      en: 'ChatGPT SEO, Perplexity SEO and AI platform optimization',
    },
    description: {
      zh: 'ChatGPT、Perplexity、Gemini、AI 概览、Copilot 与 Claude 从哪里找资料、放行哪个爬虫、看什么数据，以及出海企业共用的一套做法。',
      en: 'How ChatGPT, Perplexity, Gemini, AI Overviews, Copilot and Claude find sources, which crawler to allow, what data you can see, and one plan for all of them.',
    },
  },
  h1: {
    zh: 'AI 平台优化：ChatGPT、Perplexity、Gemini 与 AI 概览怎么引用你',
    en: 'AI platform optimization: how ChatGPT, Perplexity, Gemini and AI Overviews cite you',
  },
  intro: {
    zh: '海外买家会直接问 ChatGPT、Perplexity、Gemini，或在 Google 的 AI 概览里看答案。各平台没有各自的「秘方」：共同的底座是能被搜索引擎收录、放行对应的搜索爬虫、正文不依赖 JavaScript、资料能被第三方核对。差别在于用哪个索引、哪个爬虫，以及站长能看到哪些数据。',
    en: 'Overseas buyers ask ChatGPT, Perplexity and Gemini directly, or read the answer in Google’s AI Overviews. None of these platforms has a secret recipe of its own. The shared foundation is the same: be indexed by search engines, allow the right search crawler, make body text readable without JavaScript, and give AI material a third party can check. What differs is which index and crawler each uses, and which data site owners can see.',
  },
  guide: {
    zh: `## 先说结论

- **不需要为每个平台单独做一套内容。** Google 在[生成式 AI 功能优化指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)里提醒，为每一种问法单独造页面来操纵 AI 回答，可能违反规模化滥用内容政策。一套真实、可核对的资料，供所有平台检索。
- **平台之间真正不同的是三件事**：资料从哪个索引来、要放行哪个爬虫、站长能看到什么数据。下面的对照表只写各平台官方文档说过的内容（2026 年 11 月查阅），没说过的标为「官方未公开」。
- **没有人能保证某个平台推荐你。** 回答由平台生成，会随时间、地区、账号变化。能做的是把底座做全，再用同一组问题分平台复测。

## 六个平台对照表

| 平台 | 资料从哪里来（官方说法） | 要放行的爬虫 | 站长能看的数据 |
|---|---|---|---|
| ChatGPT 搜索 | 使用第三方搜索服务与合作方内容，并有自己的搜索索引；具体是哪些搜索服务、各占多少，官方未公开 | OAI-SearchBot（搜索）；GPTBot 用于训练，屏蔽它不影响出现在搜索回答里；ChatGPT-User 是用户触发的访问 | 没有公开的引用报表；可在网站分析里看来自 chatgpt.com 的访问 |
| Perplexity | PerplexityBot 为搜索结果建索引，不用于训练基础模型 | PerplexityBot；用户触发的 Perplexity-User 一般不受 robots.txt 约束 | 没有站长报表；回答会列出来源，可人工记录引用了谁 |
| Google AI 概览、AI 模式 | 建立在 Google 搜索现有的排名系统上；页面要能被索引、能显示摘要，没有额外的特殊要求 | Googlebot；Google-Extended 不影响搜索 | Search Console 生成式 AI 报告：展示、点击与点击率、查询组展示份额 |
| Gemini | 开启 Google 搜索工具后，由模型决定是否搜索、执行查询，再基于结果作答并给出来源（Gemini API 文档） | 先被 Google 收录；Google-Extended 控制内容能否用于 Gemini 的训练与联网引用 | 没有单独的站长报表 |
| Microsoft Copilot、Bing | Copilot 与 Bing AI 摘要使用 Bing 的索引 | Bingbot；可用 IndexNow 主动推送更新 | Bing Webmaster Tools 的 AI Performance：引用次数、被引用页面、grounding queries、引用份额（数据为抽样，引用不等于点击） |
| Claude | 检索来源官方未公开 | ClaudeBot（训练）、Claude-SearchBot（搜索索引）、Claude-User（用户触发）三类分开 | 没有站长报表 |

出处见文末「参考资料」。各平台的规则在变，以官方文档的最新版本为准。

## 所有平台共用的底座

不论买家用哪个平台，下面五件事都要先做：

1. **能被 Google 与 Bing 收录。** AI 概览、Gemini 依赖 Google 的索引，Copilot 依赖 Bing 的索引，ChatGPT 也使用第三方搜索服务，所以两家搜索引擎都要验证网站、提交 sitemap。
2. **放行搜索类爬虫。** robots.txt、CDN 与防火墙三处都要检查 OAI-SearchBot、PerplexityBot、Claude-SearchBot、Googlebot、Bingbot 没有被拦。训练类爬虫（GPTBot、ClaudeBot、Google-Extended）放不放行由企业自己决定，见 [AI 爬虫](/glossary/ai-crawlers)。
3. **正文不依赖 JavaScript。** 部分 AI 爬虫不执行 JavaScript，靠浏览器渲染才出现的参数与说明它们读不到。
4. **实体信息一致。** 公司英文名、地址、联系方式、认证编号在官网、LinkedIn、行业目录里写法一致，AI 才能判断它们是同一家公司，见[实体](/glossary/entity)。
5. **有第三方可核对的来源。** 认证机构数据库、行业协会、行业媒体与客户官网里的记录，比自己网站上的说法更容易被 AI 采信。

## 分平台的重点

### ChatGPT：先过 Google 与 Bing 两道收录，再放行 OAI-SearchBot

很多人搜「ChatGPT SEO」「怎么让 ChatGPT 推荐我们」，以为有一套单独的规则。按 OpenAI 的说明，ChatGPT 搜索用第三方搜索服务与合作方内容，再加上自己的 OAI-SearchBot 索引。所以先做好 Google 与 Bing 的基础 SEO，再确认 OAI-SearchBot 没被拦。屏蔽 GPTBot 只影响训练，不影响出现在搜索回答里。ChatGPT 怎么从检索结果里归纳出供应商名单，见 [ChatGPT 和 Gemini 怎么挑选推荐供应商](/insights/how-ai-picks-suppliers)。

### Perplexity：回答带来源，适合观察 AI 引用了谁

Perplexity 的回答会列出引用的网页，这让它成为观察「AI 在你的品类里引用谁」的窗口：竞品被引用的是官网、目录还是媒体，就是你该补的第三方来源。按 Perplexity 的说明，屏蔽 PerplexityBot 后它不会索引正文，但仍可能保留域名、标题和简短的事实摘要。

### Google AI 概览与 AI 模式：没有单独的「AI 优化」，先把 SEO 做对

Google 的口径很明确：AI 概览与 AI 模式基于现有的搜索排名系统，页面能被索引、能显示摘要即可参与，不需要特殊的结构化数据；同一份优化指南还写明可以忽略内容切块、llms.txt 这类文件和不真实的提及。效果看 Search Console 的生成式 AI 报告，报告怎么读见 [Search Console 公布 AI 搜索点击数](/insights/search-console-ai-clicks)与 [Google AI 概览引用哪些网页](/insights/google-ai-overviews-b2b)。

### Gemini：先被 Google 收录，再决定 Google-Extended

Gemini 联网回答时依赖 Google 搜索，所以收录与排名是前提。Google-Extended 不是独立的爬虫，而是 robots.txt 里的一个开关：屏蔽它不影响 Google 搜索，但内容不能再用于 Gemini 的训练与联网引用。想出现在 Gemini 的回答里，就不要屏蔽它。

### Microsoft Copilot 与 Bing：少数给出引用次数的官方报表

Bing Webmaster Tools 的 AI Performance 直接显示网站在 Copilot 与 Bing AI 摘要里被引用的次数、被引用的页面和对应的检索词。海外采购人员常在办公软件里工作，这个入口对 B2B 企业值得重视。实际动作很简单：验证网站、提交 sitemap、开启 IndexNow，开始看引用数据，见 [IndexNow](/glossary/indexnow)。

### Claude：三类爬虫分开放行

Anthropic 把训练（ClaudeBot）、搜索索引（Claude-SearchBot）和用户触发的访问（Claude-User）分开说明。不想让内容用于训练，可以只屏蔽 ClaudeBot；想出现在 Claude 的联网回答里，就要放行 Claude-SearchBot。

## 怎么测：同一组问题，分平台记录

平台报表只能看自己那一家，跨平台比较需要一套固定的买家问题集：

| 平台 | 怎么测 |
|---|---|
| ChatGPT、Perplexity、Gemini | 用固定问题集定期提问，记录是否提及、引用了哪个网址、推荐了哪些竞品；我们的[免费 AI 可见性检测](/audit)覆盖这三个平台 |
| Google AI 概览、AI 模式 | Search Console 生成式 AI 报告 |
| Copilot、Bing | Bing Webmaster Tools 的 AI Performance |
| Claude | 人工用固定问题复测 |

免费检测通过各平台开启联网检索的接口提问（ChatGPT 用联网搜索，Perplexity 用 Sonar，Gemini 用 Google 搜索增强），接口回答和网页版、App 里的回答不完全相同，一次结果只是基线。指标口径见 [GEO 效果怎么衡量](/insights/how-to-measure-geo-results)，月报格式见 [GEO 月报怎么写](/insights/geo-monthly-report)，完整测评方法见 [AI 可见性测评怎么做](/insights/ai-visibility-audit-methodology)。

## 我们怎么做

我们的[出海 GEO 服务](/services/geo)按这套底座展开：先用固定问题集做基线，再修官网的技术底座、整理可核对的资料、补第三方来源，每月分平台复测并如实汇报，包括没有改善的月份。按行业怎么做，见[行业方案](/solutions)；怎么判断服务商，见 [GEO 服务商怎么选](/geo-providers)。

## 参考资料

- [OpenAI：爬虫说明](https://developers.openai.com/api/docs/bots)：OAI-SearchBot、GPTBot、ChatGPT-User 的用途
- [OpenAI 帮助中心：ChatGPT 搜索](https://help.openai.com/en/articles/9237897-chatgpt-search)：ChatGPT 搜索使用第三方搜索服务与合作方内容
- [Perplexity：爬虫说明](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)：PerplexityBot 与 Perplexity-User 的用途
- [Google：AI 功能与网站](https://developers.google.com/search/docs/appearance/ai-features)：AI 概览与 AI 模式如何选用和链接网页
- [Google：生成式 AI 功能优化指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)：Google 对 AI 搜索优化的官方说明
- [Google：Gemini API 的 Google 搜索工具](https://ai.google.dev/gemini-api/docs/google-search)：开启搜索后模型如何检索并给出来源
- [Search Console 帮助：AI 功能的展示统计](https://support.google.com/webmasters/answer/16984139)：AI 概览与 AI 模式里链接到你网站的展示怎么统计
- [Bing Webmaster Tools 帮助：AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)：Bing 与 Copilot 里网站被引用的统计
- [Anthropic：爬虫说明](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)：ClaudeBot、Claude-SearchBot、Claude-User 的用途`,
    en: `## The short answer

- **You do not need a separate set of content for each platform.** In its [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), Google warns that creating pages for every phrasing of a question to manipulate AI answers can violate its scaled content abuse policy. One set of real, checkable material serves every platform’s retrieval.
- **Platforms really differ in three things**: which index their material comes from, which crawler to allow, and what data site owners can see. The table below only states what each vendor’s documentation says (checked in November 2026) and marks the rest "not published".
- **Nobody can guarantee that a platform will recommend you.** Answers are generated by the platform and change with time, region and account. What you can do is complete the foundation, then re-test the same questions on each platform.

## Six platforms side by side

| Platform | Where its material comes from (vendor’s own words) | Crawler to allow | Data site owners can see |
|---|---|---|---|
| ChatGPT search | Third-party search providers and partner content, plus its own search index; which providers and in what share is not published | OAI-SearchBot (search). GPTBot is for training, and blocking it does not stop you appearing in search answers. ChatGPT-User is user-triggered access | No public citation report; you can see visits from chatgpt.com in your analytics |
| Perplexity | PerplexityBot indexes for search results and is not used to train foundation models | PerplexityBot. User-triggered Perplexity-User generally does not follow robots.txt | No site-owner report; answers list their sources, so you can log who gets cited |
| Google AI Overviews, AI Mode | Built on Google Search’s existing ranking systems; a page must be indexed and eligible for a snippet, with no extra requirements | Googlebot. Google-Extended does not affect Search | Search Console generative AI report: impressions, clicks and CTR, query group impression share |
| Gemini | With the Google Search tool on, the model decides whether to search, runs the queries, then answers from the results with sources (Gemini API documentation) | Be indexed by Google first. Google-Extended controls whether content can be used for Gemini training and grounding | No separate site-owner report |
| Microsoft Copilot, Bing | Copilot and Bing AI summaries use Bing’s index | Bingbot; IndexNow pushes updates proactively | Bing Webmaster Tools AI Performance: citation counts, cited pages, grounding queries and citation share (sampled data; a citation is not a click) |
| Claude | Retrieval sources are not published | ClaudeBot (training), Claude-SearchBot (search index) and Claude-User (user-triggered) are separate | No site-owner report |

Sources are listed under "References" at the end. The rules keep changing; the latest vendor documentation always takes precedence.

## The foundation every platform shares

Whichever platform a buyer uses, do these five things first:

1. **Be indexed by both Google and Bing.** AI Overviews and Gemini rely on Google’s index, Copilot relies on Bing’s, and ChatGPT uses third-party search providers, so verify your site and submit a sitemap with both search engines.
2. **Allow the search crawlers.** Check robots.txt, your CDN and your firewall to make sure OAI-SearchBot, PerplexityBot, Claude-SearchBot, Googlebot and Bingbot are not blocked. Whether to allow training crawlers (GPTBot, ClaudeBot, Google-Extended) is your company’s own decision; see [AI crawlers](/glossary/ai-crawlers).
3. **Make body text readable without JavaScript.** Some AI crawlers do not run JavaScript, so parameters and descriptions that only appear after browser rendering are invisible to them.
4. **Keep entity details consistent.** Use the same English company name, address, contacts and certificate numbers on your site, LinkedIn and trade directories, so AI can tell they are the same company; see [entity](/glossary/entity).
5. **Have third-party sources that can be checked.** Records in certification databases, trade associations, trade media and customers’ sites are easier for AI to trust than claims on your own site.

## What matters on each platform

### ChatGPT: pass Google and Bing indexing first, then allow OAI-SearchBot

People search for "ChatGPT SEO" or "how to rank on ChatGPT" expecting a separate rulebook. According to OpenAI, ChatGPT search uses third-party search providers and partner content, plus its own OAI-SearchBot index. So get basic SEO right on Google and Bing, then confirm OAI-SearchBot is not blocked. Blocking GPTBot only affects training, not whether you appear in search answers. For how ChatGPT turns search results into a supplier shortlist, see [how ChatGPT and Gemini pick suppliers](/insights/how-ai-picks-suppliers).

### Perplexity: answers show their sources, so you can see who AI cites

Perplexity lists the pages it cites, which makes it a window onto who AI cites in your category: whether competitors are cited through their own sites, directories or media tells you which third-party sources to build. According to Perplexity, if you block PerplexityBot it will not index your full text, but it may still keep your domain, title and a brief factual summary.

### Google AI Overviews and AI Mode: there is no separate "AI optimization", get SEO right first

Google is explicit: AI Overviews and AI Mode are built on existing Search ranking systems, a page that can be indexed and shown with a snippet is eligible, and no special structured data is needed. The same guide says you can ignore content chunking, files such as llms.txt and inauthentic mentions. Measure results in the Search Console generative AI report; see [Search Console now reports AI search clicks](/insights/search-console-ai-clicks) and [which pages Google AI Overviews cite](/insights/google-ai-overviews-b2b).

### Gemini: be indexed by Google, then decide on Google-Extended

Gemini relies on Google Search when it answers with live results, so indexing and ranking come first. Google-Extended is not a separate crawler but a switch in robots.txt: blocking it does not affect Google Search, but your content can no longer be used for Gemini training and grounding. If you want to appear in Gemini’s answers, do not block it.

### Microsoft Copilot and Bing: one of the few official reports with citation counts

Bing Webmaster Tools AI Performance shows how often your site is cited in Copilot and Bing AI summaries, which pages are cited, and the queries behind them. Procurement staff spend their day in office software, so this entry point deserves attention from B2B companies. The steps are simple: verify the site, submit a sitemap, turn on IndexNow and start watching citation data; see [IndexNow](/glossary/indexnow).

### Claude: three crawlers, allowed separately

Anthropic documents training (ClaudeBot), search indexing (Claude-SearchBot) and user-triggered access (Claude-User) separately. If you do not want content used for training, block only ClaudeBot; to appear in Claude’s web answers, allow Claude-SearchBot.

## How to measure: one question set, recorded per platform

Each platform’s report only covers that platform, so comparing across platforms needs a fixed set of buyer questions:

| Platform | How to measure |
|---|---|
| ChatGPT, Perplexity, Gemini | Ask a fixed question set on a schedule and record whether you are mentioned, which URL is cited and which competitors are recommended; our [free AI visibility audit](/audit) covers these three |
| Google AI Overviews, AI Mode | Search Console generative AI report |
| Copilot, Bing | Bing Webmaster Tools AI Performance |
| Claude | Manual re-tests with the fixed questions |

The free audit asks through each platform’s web-enabled API (web search for ChatGPT, Sonar for Perplexity, Google Search grounding for Gemini). API answers are not identical to the web or app versions, and one run is only a baseline. Metric definitions are in [how to measure GEO results](/insights/how-to-measure-geo-results), the report format in [how to write a GEO monthly report](/insights/geo-monthly-report), and the full method in [how an AI visibility audit works](/insights/ai-visibility-audit-methodology).

## How we work

Our [export GEO service](/services/geo) follows this foundation: a baseline from a fixed question set, then fixing the website’s technical foundation, organising checkable material and building third-party sources, with monthly re-tests per platform reported honestly, including months with no improvement. For industry-specific plans see [industry plans](/solutions); for how to judge an agency see [how to choose a GEO agency](/geo-providers).

## References

- [OpenAI: crawlers](https://developers.openai.com/api/docs/bots): what OAI-SearchBot, GPTBot and ChatGPT-User do
- [OpenAI Help Center: ChatGPT search](https://help.openai.com/en/articles/9237897-chatgpt-search): ChatGPT search uses third-party search providers and partner content
- [Perplexity: crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers): what PerplexityBot and Perplexity-User do
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features): how AI Overviews and AI Mode select and link pages
- [Google: optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): Google’s official guidance on AI search
- [Google: grounding with Google Search in the Gemini API](https://ai.google.dev/gemini-api/docs/google-search): how the model searches and returns sources
- [Search Console Help: AI features performance](https://support.google.com/webmasters/answer/16984139): how impressions of links to your site in AI Overviews and AI Mode are counted
- [Bing Webmaster Tools Help: AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c): citation statistics in Bing and Copilot
- [Anthropic: crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler): what ClaudeBot, Claude-SearchBot and Claude-User do`,
  },
  faqs: [
    {
      q: { zh: 'ChatGPT SEO 和传统 SEO 是两回事吗？', en: 'Is ChatGPT SEO different from traditional SEO?' },
      a: {
        zh: '不是两套。按 OpenAI 的说明，ChatGPT 搜索使用第三方搜索服务与合作方内容，并有自己的 OAI-SearchBot 索引。所以先做好 Google 与 Bing 的基础 SEO，再放行 OAI-SearchBot，资料写得能被核对。',
        en: 'Not as two separate disciplines. According to OpenAI, ChatGPT search uses third-party search providers and partner content plus its own OAI-SearchBot index. So get basic SEO right on Google and Bing, allow OAI-SearchBot, and write material that can be checked.',
      },
    },
    {
      q: { zh: '要为每个 AI 平台单独做一套内容吗？', en: 'Do I need separate content for each AI platform?' },
      a: {
        zh: '不需要。各平台检索的是同一批公开资料，差别在索引、爬虫与数据报表。Google 还提醒，为每种问法单独造页面来操纵 AI 回答可能违反规模化滥用内容政策。',
        en: 'No. The platforms retrieve the same public material; the differences are the index, the crawler and the reporting. Google also warns that creating pages for every phrasing to manipulate AI answers can violate its scaled content abuse policy.',
      },
    },
    {
      q: { zh: '屏蔽 GPTBot，ChatGPT 就不推荐我们了吗？', en: 'If we block GPTBot, will ChatGPT stop recommending us?' },
      a: {
        zh: '按 OpenAI 的说明，GPTBot 用于训练，屏蔽它不影响出现在 ChatGPT 的搜索回答里；搜索回答依赖的是 OAI-SearchBot。想出现在搜索回答里，就不要屏蔽 OAI-SearchBot。',
        en: 'According to OpenAI, GPTBot is for training, and blocking it does not stop you appearing in ChatGPT search answers, which depend on OAI-SearchBot. If you want to appear in search answers, do not block OAI-SearchBot.',
      },
    },
    {
      q: { zh: '能保证在 ChatGPT 或 Google AI 概览里被推荐吗？', en: 'Can you guarantee a recommendation in ChatGPT or Google AI Overviews?' },
      a: {
        zh: '不能。回答由平台生成，会随时间、地区、账号变化。我们能做的是把共用的底座做全、提高被引用的机会，并用同一组问题分平台复测、如实汇报。',
        en: 'No. Answers are generated by the platform and change with time, region and account. What we can do is complete the shared foundation to raise the chance of being cited, then re-test the same questions per platform and report honestly.',
      },
    },
    {
      q: { zh: '免费检测覆盖哪些平台？', en: 'Which platforms does the free audit cover?' },
      a: {
        zh: '自动检测覆盖 ChatGPT、Perplexity、Gemini 三个平台。Google AI 概览与 Copilot 的数据，用 Search Console 与 Bing Webmaster Tools 的官方报表看。',
        en: 'The automated audit covers ChatGPT, Perplexity and Gemini. For Google AI Overviews and Copilot, use the official reports in Search Console and Bing Webmaster Tools.',
      },
    },
  ],
};
