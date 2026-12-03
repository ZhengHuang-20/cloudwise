import type { Insight } from './types';

export const searchConsoleAiClicks: Insight = {
  slug: 'search-console-ai-clicks',
  topic: 'geo',
  author: 'chingeo',
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  keywords: {
    zh: ['Search Console 生成式 AI 报告', 'AI 搜索点击', 'AI 点击率', 'AI 查询组 展示份额', 'GEO 怎么做'],
    en: ['Search Console generative AI report', 'AI search clicks', 'AI Overviews clicks', 'AI query groups impression share', 'how to measure GEO'],
  },
  relatedServices: ['geo', 'seo-website'],
  relatedTerms: ['term-ai-visibility', 'term-ai-overviews', 'term-zero-click'],
  relatedLessons: ['lesson-c-3-1'],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: 'Google 终于公布 AI 搜索点击数了：出海企业先看懂这 4 个新指标，再决定 GEO 怎么做',
    seoTitle: 'Google 公布 AI 搜索点击数：4 个新指标怎么读',
    description:
      'Search Console 生成式 AI 报告新增点击、点击率、AI 查询组展示份额、社交视频报告和资产组。本文说明四个指标怎么读、回答不了什么，以及本周该做什么。',
    answer:
      '2026 年 12 月 1 日起，Search Console 生成式 AI 报告新增点击与点击率、查询组展示份额，社交视频资产也有同样报告。它们回答 AI 带来多少访问、哪些主题进了 AI 回答、品牌位置在变好还是变差。',
    body: `2026 年 12 月 1 日，Google 在 [Search Central 博客](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) 宣布，Search Console 的生成式 AI 报告新增点击数与平均点击率等四项内容。该报告今年 6 月上线时只有展示数，不告诉你有多少人真的点了进来。点击数补上之后，AI 搜索效果第一次有了 Google 官方给出的、可核对的数字。

## 四个新指标分别是什么

**第一，点击数与平均点击率。** 报告现在同时显示点击、展示和点击率，覆盖 AI 概览、AI 模式与 Discover 里的 AI 功能。入口在效果报告下的「生成式 AI」，可按页面、国家、设备和日期拆分。

**第二，AI 查询组与展示份额。** 洞察报告新增一张「生成式 AI 功能」卡片，把触发 AI 回答并链接到你网站的相似查询归成一组，显示展示量和展示份额——即这组查询触发的 AI 回答里，有多大比例至少链接了一次你的网站。展示份额按 20 个百分点一档显示，只对展示量超 100 的查询组开放。

**第三，社交与视频资产的 AI 报告。** 已验证的 YouTube、Instagram、TikTok 和 X 账号，也能看到同样的 AI 展示、点击与点击率。

**第四，资产组。** 网站加上这些社交账号，会自动归入同一个资产组，在一张总览里看品牌整体在 AI 功能里的表现。后三项正在逐步推送，后台还没有的，过几天再看，不要当成没开通。

## 它们回答了出海企业过去只能猜的三个问题

一是 **AI 搜索到底带来多少访问**。展示只是链接出现在 AI 回答里，点击才是用户真的进了网站；把 AI 点击率和全站点击率并排对比，才能判断 AI 流量是补充还是替代。

二是 **哪些主题真正进了 AI 回答**。查询组不给具体查询词，只给主题分组——比如围绕某类产品认证、某国并网标准的问题会被归在一起。能看到哪个主题组展示份额高、哪个在涨在跌。这比盯单个关键词更适合 B2B：买家问 AI 的问题本来就是一类一类出现的。

三是 **品牌在 AI 回答里的位置是变好还是变差**。展示份额是一个相对数：同一组查询里，你的链接出现的比例高了还是低了。配合固定问题集复测（每月同一批问题、同一批平台、未登录全新会话），官方数据和人工复测可以互相印证：一个看 Google 一家，一个看四家。复测方法见 [AI 可见性测评](/audit)，指标口径见 [怎么衡量 GEO 效果](/insights/how-to-measure-geo-results)。

## 新报告回答不了的四件事

**第一，它只覆盖 Google。** ChatGPT、Perplexity、Gemini 至今没有向网站主提供官方引用与点击数据，那几家仍要靠人工提问复测，不能用 Google 的数去推。

**第二，它不给具体查询词**，也不展示 AI 回答原文和引用上下文。想知道 AI 具体怎么描述你的品牌，仍要自己去问、截图、留原始记录。

**第三，展示份额是区间不是精确值**，20 个百分点一档，只能看趋势、不能算精确排名。

**第四，别把 Google 的一句话当成自家预期。** Google 在公告里说，在 AI 功能里有每日展示的网站中，50% 的网站从这些功能获得的点击率高于全站搜索平均水平。这是 Google 自己的统计口径，不是你一定能达到的水平，更不是任何人能承诺的排名——[官方 SEO 指南](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) 的口径一直没变：没有人能保证排名第一。

## 出海制造企业本周可以做的四步

**第一步，打开 Search Console 的生成式 AI 报告**，把总点击数和平均点击率勾上，记下最近 28 天的基线：多少点击、点击率多少、哪些页面拿到了点击。

**第二步，把 AI 点击率和全站点击率并排记下来**，只记绝对值没用。

**第三步，按页面看。** 拿到 AI 点击的页面集中在哪些主题——产品页、认证页，还是行业应用页？这直接决定下一批内容先写什么。

**第四步，把这组数写进 [GEO 月报](/insights/geo-monthly-report)**，和人工复测放在同一页：官方数看 Google 一家，人工复测看四家，对不上时先信原始记录、再找原因。

另外注意：Google 已预告 12 月核心更新，更新期间排名与 AI 引用都可能波动，基线要现在记——等更新滚完再记，就分不清变化来自更新还是你自己的改动。预公告在 [Search Status Dashboard](https://status.search.google.com/) 上。

## 来源与口径

- 官方公告：Google Search Central 博客，2026 年 12 月 1 日，[Deeper insights into your Search generative AI and property group performance in Search Console](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)。
- 资产组说明：[Search Console 帮助中心 · Property groups](https://support.google.com/webmasters/answer/18965102)。
- 口径说明：本文依据 Google 官方博客与公开解读整理；ChinGEO 尚未在自有或客户 Search Console 账号上实测这次新报告的实际展示效果（查询组与资产组正在逐步推送中）。

要把「官方数 + 人工复测」落成一套可执行的方案，可以从 [GEO 服务](/services/geo) 或一次 [AI 可见性测评](/audit) 开始。`,
    faqs: [
      {
        q: 'Search Console 的生成式 AI 报告在哪里看？',
        a: '在效果报告下的「生成式 AI」。Search 与 Discover 两个报告都显示点击、展示与平均点击率，并可按页面、国家、设备和日期拆分。',
      },
      {
        q: '展示份额为什么只给区间？',
        a: 'Google 按 0–20%、20–40% 等五个区间显示，且只对展示量超过 100 的查询组开放，适合看趋势，不适合算精确排名。',
      },
      {
        q: '这些点击数据能代表 ChatGPT 或 Perplexity 吗？',
        a: '不能。报告只覆盖 Google 的 AI 功能，其他平台目前仍要靠固定问题集人工复测。',
      },
      {
        q: '新指标上线后，GEO 的做法要改吗？',
        a: '先记 28 天基线，把 AI 点击率与全站点击率并排看，再按拿到 AI 点击的页面主题调整内容优先级。',
      },
    ],
  },
  en: {
    title: 'Google now reports AI search clicks: how to read the 4 new metrics',
    seoTitle: "How to read Google's 4 new AI search metrics",
    description:
      'Google added clicks and CTR to Search Console generative AI reports on 1 Dec 2026, plus query groups, impression share, platform reports and property groups.',
    answer:
      'On 1 December 2026 Google added clicks and average CTR to Search Console generative AI reports, along with AI query groups, impression share, reports for social and video properties, and property groups. The four metrics show how much traffic AI features send, which topics get cited, and whether your brand is gaining or losing ground in AI answers.',
    body: `On 1 December 2026, Google [announced](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) four additions to the generative AI reports in Search Console. When the reports launched in June, they showed impressions only: you could see that a link appeared in an AI answer, but not whether anyone clicked it. Clicks close that gap, and give AI search performance a number that comes from Google itself.

## What the four new metrics are

**Clicks and average CTR.** The reports now show clicks, impressions and click-through rate together, covering AI Overviews, AI Mode and AI features in Discover. You will find them under Performance → Generative AI, and can break them down by page, country, device and date.

**AI query groups and impression share.** A new "Generative AI features" card in the Insights report groups similar queries that triggered an AI answer linking to your site, and shows impressions plus impression share: the share of AI answers for that group that linked to you at least once. Impression share is shown in five bands of 20 percentage points each, and only for groups with more than 100 impressions.

**Generative AI reporting for platform properties.** Verified YouTube, Instagram, TikTok and X properties now show the same AI impressions, clicks and CTR.

**Property groups.** Search Console groups related web and platform properties into one property group, so you can read brand-level AI performance in a single overview. The last three are still rolling out; if you do not see them yet, check again in a few days rather than assuming they are unavailable.

## The three questions they answer

**How much traffic AI search actually sends.** An impression means a link appeared; a click means someone arrived. Compare AI CTR with your site-wide CTR side by side before deciding whether AI traffic adds to search or replaces part of it.

**Which topics make it into AI answers.** Query groups do not reveal the individual queries, only the theme — for example, questions about a product certification or a country's grid standard. You can see which groups have high impression share and which are rising or falling. For B2B this is more useful than tracking single keywords, because buyers ask AI in clusters of related questions.

**Whether your position in AI answers is improving.** Impression share is relative: within the same group, is your link appearing more or less often? Pair it with a fixed question set re-tested every month (same questions, same platforms, fresh logged-out sessions) so official data and manual checks validate each other: one covers Google, the other covers the rest. See how we test in the [AI visibility audit](/audit) and how to define the metrics in [how to measure GEO results](/insights/how-to-measure-geo-results).

## Four things the report cannot tell you

**It only covers Google.** ChatGPT, Perplexity and Gemini still do not give site owners official citation or click data. Keep testing them manually, and do not project Google's numbers onto them.

**It does not show query text, AI answer copy or citation context.** If you want to know how AI describes your brand, you still have to ask, screenshot and keep the original record.

**Impression share is a range, not a precise value.** With 20-point bands you can read a trend, not calculate a ranking.

**Do not turn one Google statistic into your own target.** Google says that among sites receiving daily impressions in its AI features, 50% see a higher CTR from those features than from Search overall. That is Google's own baseline, not a level you are guaranteed to reach, and not a ranking anyone can promise. Google's [SEO guidance](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) has not changed: no one can guarantee a #1 ranking.

## Four things an exporter can do this week

**Open the generative AI report and record a 28-day baseline.** Turn on total clicks and average CTR, then write down clicks, CTR and the pages that received clicks.

**Put AI CTR next to site-wide CTR.** The absolute number alone tells you little.

**Look at pages, not just totals.** Are the pages earning AI clicks product pages, certification pages or application pages? That decides what to write next.

**Add the numbers to your [GEO monthly report](/insights/geo-monthly-report)**, on the same page as your manual re-test: official data for Google, manual checks for the other platforms. When they disagree, trust the raw record first and then find out why.

One more thing: Google has pre-announced a December core update. Rankings and AI citations may move while it rolls out, so record the baseline now — if you wait until the update finishes, you will not be able to tell its effect from your own changes. The notice is on the [Search Status Dashboard](https://status.search.google.com/).

## Sources and scope

- Announcement: Google Search Central Blog, 1 December 2026, [Deeper insights into your Search generative AI and property group performance in Search Console](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights).
- Property groups: [Search Console Help · Property groups](https://support.google.com/webmasters/answer/18965102).
- Scope: this article is based on Google's official blog and public coverage. ChinGEO has not yet measured the new reports in its own or a client's Search Console account; query groups and property groups are still rolling out.

If you want to turn official numbers and manual re-tests into one operating routine, start with our [GEO service](/services/geo) or run an [AI visibility audit](/audit).`,
    faqs: [
      {
        q: 'Where are the generative AI reports in Search Console?',
        a: 'Under Performance → Generative AI. Both the Search and Discover reports show clicks, impressions and average CTR, and can be broken down by page, country, device and date.',
      },
      {
        q: 'Why is impression share shown as a range?',
        a: 'Google displays five bands of 20 percentage points and only for query groups with more than 100 impressions, so use it for trends rather than exact rankings.',
      },
      {
        q: 'Do these clicks include ChatGPT or Perplexity?',
        a: 'No. The reports cover Google AI features only; other platforms still need manual re-testing with a fixed question set.',
      },
      {
        q: 'Should our GEO approach change now?',
        a: 'Record a 28-day baseline first, compare AI CTR with site-wide CTR, then adjust content priorities based on the pages earning AI clicks.',
      },
    ],
  },
};
