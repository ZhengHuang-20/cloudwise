import type { Insight } from './types';

export const aiCrawlerLogs: Insight = {
  slug: 'ai-crawler-logs',
  topic: 'geo',
  author: 'founder',
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-03',
  keywords: {
    zh: ['AI 爬虫 日志', '怎么看 AI 爬虫访问', 'GPTBot 日志', 'AI 爬虫 UA', '网站日志 AI 抓取'],
    en: ['AI crawler logs', 'how to find GPTBot in server logs', 'AI crawler user agents', 'log analysis for AI crawlers'],
  },
  relatedServices: ['geo', 'seo-website'],
  relatedTerms: ['term-ai-crawlers', 'term-ai-visibility', 'term-indexnow'],
  relatedLessons: ['lesson-c-1-1', 'lesson-b-1-3'],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: '服务器日志里怎么看 AI 爬虫：GPTBot、PerplexityBot 与 Bytespider 怎么识别',
    seoTitle: '服务器日志怎么看 AI 爬虫访问',
    description:
      'AI 爬虫访问网站会留下日志。本文说明三类 AI 爬虫的区别、如何在访问日志里筛选与统计、UA 可伪造时怎么验证，以及看到数据后该做什么。',
    answer:
      '看服务器访问日志里的 User-Agent，把已知 AI 爬虫筛出来，按天、页面与状态码统计。关键不是「有多少访问」，而是：AI 爬虫有没有抓到你的关键页面、抓取是否顺畅、robots 有没有误拦。UA 可能被伪造，重要判断要结合 IP 段验证。',
    body: `## 为什么要看日志

站长平台能告诉你收录与抓取的一部分信息，但很多问题只在日志里能看到：

- AI 爬虫到底有没有来、多久来一次；
- 有没有抓到你新发布的页面，还是只反复抓首页；
- 有没有大量 404、5xx，或者被 robots 规则挡住；
- 哪些页面被 AI 检索型爬虫持续读取。

这些信息决定你下一步是补内链、修链接、改 robots，还是提交 sitemap。

## 先分清三类 AI 爬虫

不同类型的爬虫代表不同的用途，处理方式完全不同：

| 类型 | 常见 UA | 作用 | 建议 |
|---|---|---|---|
| 搜索发现型 | OAI-SearchBot、PerplexityBot、Claude-SearchBot、meta-webindexer | 为 AI 搜索建立索引，回答时可能被检索与引用 | 建议放行，这是 GEO 的入口 |
| 用户触发型 | ChatGPT-User、Claude-User、Perplexity-User | 用户提问时实时抓取页面 | 建议放行，否则可能看不到你的内容 |
| 训练型 | GPTBot、ClaudeBot、meta-externalagent | 可能用于模型训练 | 可自行选择；放行不代表会被引用，屏蔽也未必影响引用 |
| 平台控制型 | Google-Extended | 控制 Gemini 的部分训练与 grounding 用途 | 不影响 Google 搜索收录与排名 |

中文生态常见的还有 Bytespider（字节系）、Doubaobot（豆包）、KimiBot / Kimi-User / Kimi-SearchBot（Kimi）、ChatGLM-Spider、PetalBot（华为）等。部分平台的爬虫文档不完整，第三方的对照表要交叉验证，不要只看一张表就下结论。

本站的做法是显式放行搜索型、用户触发型与训练型爬虫，只挡住后台与接口路径——做 GEO 的公司如果连 AI 都读不到自己的网站，很难说服客户。

## 日志里怎么筛

一条访问日志通常包含：IP、时间、请求方法、路径、状态码、User-Agent、来源页。做法：

1. 取出最近 7–30 天的访问日志；
2. 按 UA 关键词筛选：GPTBot、OAI-SearchBot、ChatGPT-User、PerplexityBot、Perplexity-User、ClaudeBot、Claude-SearchBot、Bytespider、Doubaobot、KimiBot、PetalBot 等；
3. 按天统计次数与抓取页面数；
4. 看状态码分布：200 正常，404 说明链接有问题，5xx 说明服务器或防护在拦；
5. 看抓取路径：关键产品页、行业页、文章页有没有被读到。

如果网站前面有 CDN 或 WAF（本站用 Vercel），日志可能在平台侧；也可以在服务端记录，或临时用一份探针页面验证抓取。

## UA 可能被伪造，怎么验证

UA 是客户端自己声明的，任何人都能写「我是 GPTBot」。重要判断建议加一层验证：

- 查对方公布的 IP 段或反向 DNS（主流 AI 厂商会公布爬虫 IP 列表）；
- 对同一 IP 的行为做交叉验证：只请求页面、频率固定、不执行 JS，符合爬虫特征；
- 不要把日志里的「AI 爬虫访问」直接当成流量或收录证据。

## 看到数据后该做什么

- **新页面一直没被抓**：提交 sitemap / IndexNow，补内链，确认页面没有 noindex 或 robots 拦截；
- **只抓首页不抓内页**：补站内链接，让页面离首页更近；
- **大量 404**：修复链接或做 301，别让爬虫把预算浪费在死链上；
- **关键页 5xx**：检查服务器、CDN 与 WAF 规则，测试不同 UA 是否被误拦；
- **训练型抓取多、搜索型不来**：说明内容被用于训练但没有进入搜索索引，重点应放在收录与可检索性上，而不是只看训练抓取量。

## 常见误区

- 只看 UA 就下结论，不验证 IP；
- 把爬虫访问当成真实访客，或反过来把真实访客当成爬虫；
- 屏蔽训练型爬虫后，以为搜索型也一起被屏蔽（两者是独立的 UA 分组）；
- 只在 robots.txt 里写规则，不检查 CDN / WAF 是否另有一层拦截。

## 从哪开始

如果不想碰日志，可以先看两个地方：站长平台的抓取统计，以及[免费的 AI 可见性测评](/audit)（提交申请后，会检查 AI 爬虫能否访问官网、不执行 JavaScript 时有没有正文）。想系统排查抓取与收录，见[AI 爬虫是什么](/glossary/ai-crawlers)与[IndexNow](/glossary/indexnow)。

## 参考资料

- [OpenAI：爬虫说明](https://developers.openai.com/api/docs/bots)：OAI-SearchBot、ChatGPT-User、GPTBot 的用途
- [Perplexity：爬虫说明](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)：PerplexityBot 与 Perplexity-User 的用途
- [Anthropic：爬虫说明](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)：ClaudeBot、Claude-User、Claude-SearchBot 的用途
- [IndexNow](https://www.indexnow.org/)：IndexNow 协议的官方网站`,
    faqs: [
      {
        q: '日志里看到 GPTBot 访问，说明 AI 会推荐我吗？',
        a: '不等于。GPTBot 抓取可能用于训练；被推荐需要内容进入可检索的来源并被引用。判断 AI 可见性要看搜索型爬虫、固定题库的提及与引用，而不是单看训练型抓取。',
      },
      {
        q: '屏蔽训练型爬虫（GPTBot）会影响被引用吗？',
        a: '训练型与搜索发现型是不同 UA 分组。原则上屏蔽训练型不影响搜索型抓取与引用，但各平台规则会变，改 robots 前先看官方文档，改后观察抓取日志与引用变化。',
      },
      {
        q: '日志被 CDN 或 WAF 接管了，怎么看 AI 爬虫？',
        a: '可以在平台侧查看请求日志或安全事件；也可以自建探针页并记录请求，或临时在服务器层记录。关键是确认没有一层默认拦掉 AI 爬虫的 UA。',
      },
      {
        q: 'AI 爬虫一直不抓新页面怎么办？',
        a: '先确认页面可索引、没有 noindex、robots 放行；再提交 sitemap 与 IndexNow、补内链；如果仍不抓，检查是否有 CDN/WAF 拦截，并观察是否只有首页被持续抓取。',
      },
    ],
  },
  en: {
    title: 'Reading AI crawler traffic in server logs: GPTBot, PerplexityBot and Bytespider',
    seoTitle: 'Reading AI crawler logs: a practical guide',
    description:
      'AI crawlers leave traces in server logs. This guide explains the three crawler types, how to filter and count them, how to verify user agents that can be spoofed, and what to do with the data.',
    answer:
      'Look at the User-Agent in server access logs, filter known AI crawlers, and count them by day, page and status code. What matters is not raw visits but whether key pages are crawled, whether crawling is blocked, and whether robots rules accidentally stop it. User agents can be spoofed, so verify important findings against published IP ranges.',
    body: `## Why look at logs

Search console data shows part of the picture; logs show issues you cannot see elsewhere:

- Whether AI crawlers visit at all, and how often;
- Whether they reach new pages or only revisit the homepage;
- Whether there are many 404s, 5xx errors or robots-blocked requests;
- Which pages search-discovery crawlers keep reading.

That determines whether you add internal links, fix broken URLs, adjust robots, or submit a sitemap.

## Three kinds of AI crawlers

Different crawlers mean different things:

| Type | Common user agents | Purpose | Recommendation |
|---|---|---|---|
| Search discovery | OAI-SearchBot, PerplexityBot, Claude-SearchBot, meta-webindexer | Builds an index for AI search; may be retrieved and cited when answering | Allow — this is the GEO entry point |
| User-triggered | ChatGPT-User, Claude-User, Perplexity-User | Fetches pages live when a user asks | Allow, or your content may be invisible |
| Training | GPTBot, ClaudeBot, meta-externalagent | May be used for model training | Your choice; allowing does not guarantee citation, blocking does not necessarily remove citations |
| Platform control | Google-Extended | Controls some Gemini training and grounding uses | Does not affect Google Search inclusion or ranking |

In the Chinese ecosystem you may also see Bytespider (ByteDance), Doubaobot (Doubao), KimiBot / Kimi-User / Kimi-SearchBot (Kimi), ChatGLM-Spider and PetalBot (Huawei). Some crawler documentation is incomplete, so cross-check third-party tables rather than trusting a single list.

This site explicitly allows search-discovery, user-triggered and training crawlers, and blocks only admin and API paths — a GEO company whose own site AI cannot read is hard to take seriously.

## How to filter logs

A typical access log line has IP, time, method, path, status, User-Agent and referrer. The routine:

1. Pull 7–30 days of access logs;
2. Filter by user-agent keywords: GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot, Bytespider, Doubaobot, KimiBot, PetalBot and similar;
3. Count hits and crawled URLs per day;
4. Look at status codes: 200 normal, 404 broken links, 5xx server or WAF blocking;
5. Look at paths: are key product, industry and article pages being read?

If a CDN or WAF sits in front (this site uses Vercel), logs may live in the platform; otherwise record at the server, or temporarily place a probe page to verify crawling.

## User agents can be spoofed

A User-Agent is a claim made by the client; anyone can write "GPTBot". For important decisions, add a verification layer:

- Check published IP ranges or reverse DNS (major AI vendors publish crawler IP lists);
- Cross-check behaviour: page-only requests, fixed frequency, no JavaScript execution — that is crawler-like;
- Never treat "AI crawler in the log" as traffic or as proof of citation.

## What to do with the data

- **New pages never crawled**: submit sitemap / IndexNow, add internal links, check for noindex or robots blocks;
- **Homepage only**: add internal links so pages sit closer to the homepage;
- **Many 404s**: fix links or add 301 redirects so crawl budget is not wasted;
- **5xx on key pages**: check server, CDN and WAF rules, and test different user agents for false blocking;
- **Plenty of training crawls but no search discovery**: content may be used for training but not indexed; focus on indexability and retrievability rather than training volume.

## Common mistakes

- Judging by user agent alone without verifying IP ranges;
- Treating crawler visits as real visitors, or real visitors as crawlers;
- Blocking training crawlers and assuming search-discovery crawlers are blocked too (they are separate UA groups);
- Setting robots.txt rules without checking whether the CDN or WAF blocks AI crawlers separately.

## Where to start

If log analysis is too much for now, start with two places: crawl statistics in each webmaster platform, and the [free AI visibility audit](/audit) (which tests whether AI crawlers can access the site and whether body text exists without JavaScript). For a systematic crawl and indexing review, see [what AI crawlers are](/glossary/ai-crawlers) and [IndexNow](/glossary/indexnow).

## Sources

- [OpenAI: crawlers](https://developers.openai.com/api/docs/bots): what OAI-SearchBot, ChatGPT-User and GPTBot are for
- [Perplexity: crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers): what PerplexityBot and Perplexity-User are for
- [Anthropic: crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler): what ClaudeBot, Claude-User and Claude-SearchBot are for
- [IndexNow](https://www.indexnow.org/): the official site of the IndexNow protocol`,
    faqs: [
      {
        q: 'If GPTBot appears in my logs, will AI recommend me?',
        a: 'Not necessarily. GPTBot crawling may be for training; recommendations require content to be in retrievable sources and cited. Measure AI visibility with search-discovery crawlers and the mention/citation rate on a fixed question set, not by training crawl volume alone.',
      },
      {
        q: 'Does blocking GPTBot affect being cited?',
        a: 'Training and search-discovery are different user-agent groups. In principle blocking training crawlers does not affect search crawling or citations, but platform rules change; read the official documentation before changing robots, and observe crawl logs and citations afterwards.',
      },
      {
        q: 'Our logs are handled by a CDN or WAF. How do we see AI crawlers?',
        a: 'Use the platform request logs or security events, deploy a probe page that records requests, or log at the server temporarily. The key is to confirm no layer blocks AI crawler user agents by default.',
      },
      {
        q: 'AI crawlers never fetch new pages. What should we do?',
        a: 'Confirm pages are indexable with no noindex or robots block, submit sitemap and IndexNow, add internal links, then check for CDN/WAF blocking and whether only the homepage keeps being crawled.',
      },
    ],
  },
};
