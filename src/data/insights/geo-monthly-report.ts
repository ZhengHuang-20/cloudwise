import type { Insight } from './types';

export const geoMonthlyReport: Insight = {
  slug: 'geo-monthly-report',
  topic: 'geo',
  author: 'founder',
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-03',
  keywords: {
    zh: ['GEO 月报', 'GEO 效果报告', 'AI 可见性报告 模板', '怎么汇报 GEO 效果', 'GEO 数据看板'],
    en: ['GEO monthly report', 'AI visibility report template', 'how to report GEO results', 'GEO reporting metrics'],
  },
  relatedServices: ['geo'],
  relatedTerms: ['term-ai-visibility', 'term-citation', 'term-geo'],
  relatedLessons: ['lesson-c-3-1', 'lesson-c-10-2'],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: 'GEO 月报怎么写：一页表看清 AI 可见性的变化',
    description:
      'GEO 月报不是聊天截图堆砌，而是固定问题集、固定平台、固定口径的对比。本文给出月报的 6 个部分、核心指标表、原始证据要求与常见错误。',
    answer:
      '一份合格的 GEO 月报只需要一页：固定问题集与平台下，本月、上月与基线的提及率、引用来源与竞品对比，附原始回答与引用链接，再加三条下月动作。数字必须能追溯，不能只给结论。',
    body: `## 先定口径，否则数字没法比

月报的价值在于可比。开始前先固定四件事：

1. **问题集**：同一组买家问题，不随意增删；
2. **平台**：同一批 AI 平台（如 ChatGPT、Perplexity、Gemini），记录版本或日期；
3. **采样**：每个问题问几次（建议 2–3 次），避免单次随机结果；
4. **时间窗口**：本月的哪几天到哪几天，与上月同口径。

口径一变，数字就没有可比性——这是月报最常见的失效原因。

## 一页月报的 6 个部分

### 1. 结论摘要（3 条）

老板先看结论：本月最重要的变化是什么、原因判断是什么、下月准备做什么。

### 2. 核心指标表（本月 vs 上月 vs 基线）

| 指标 | 基线 | 上月 | 本月 | 变化 |
|---|---|---|---|---|
| 品牌被提及率（问题 × 平台） | | | | |
| 被引用官网的次数 | | | | |
| 被引用的第三方来源数 | | | | |
| 进入推荐名单的比例 | | | | |
| 竞品被提及次数 | | | | |

数字为空时写「无数据」，不要估算。

### 3. 变化与原因

哪些内容、页面或第三方来源带来了变化；没有变化时也要写清做了什么、为什么还没反映出来。

### 4. 竞品观察

同一组问题里，谁被推荐得更多、引用了哪些来源。只写公开可观察的事实，不做无依据的评价。

### 5. 原始证据

附上问题清单、各平台原始回答与引用 URL（或截图与日期）。没有原始证据的月报，读者无法核对。

### 6. 下月动作（3 条）

按优先级列：补什么内容、建什么第三方来源、修什么技术问题。每条写明负责人与时间点。

## 常见错误

- **用单次聊天截图当结论**：AI 回答有随机性，要多次采样看比例；
- **只报总分不报原始回答**：读者无法核对，也无法判断下一步；
- **把训练型抓取当引用**：爬虫访问量不等于被引用，更不等于被推荐；
- **报无法核对的数字**（如「提及率提升 300%」但没有基数与样本）；
- **承诺下月一定提升**：可以承诺动作，不能承诺结果；
- **每期换问题集**：数字不可比，趋势无法判断。

## 给不同读者看的部分

- **老板**：结论、指标表、下月动作；
- **执行同事**：原始证据、变化原因、具体动作；
- **销售**：可对外复用的观察（需脱敏，客户授权后才能公开）。

## 从哪开始

可以直接用[月报记录表模板（CSV）](/resources/geo-monthly-report-template.csv)开始填。

第一次做月报前，先提交一次基线测评申请（可以用[免费的 AI 可见性测评](/audit)），把问题集固定下来。指标定义见[GEO 效果怎么衡量](/insights/how-to-measure-geo-results)；如果你在选服务商，可以直接要求对方按这个结构交付月报——这也是[GEO 服务商怎么选](/geo-providers)里的一条判断标准。

## 参考资料

- [Search Console 帮助：AI 功能的展示统计](https://support.google.com/webmasters/answer/16984139)：AI 概览与 AI 模式里链接到你网站的展示怎么统计
- [Google Search Central 博客：生成式 AI 效果报告（2026 年 6 月）](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)：Search Console 中 AI 相关数据的发布说明
- [Bing Webmaster Tools 帮助：AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)：Bing 与 Copilot 里网站被引用的统计`,
    faqs: [
      {
        q: '月报需要多少个问题？',
        a: '起步 8–12 个最影响询盘的问题即可，按产品线或市场分组；稳定后再扩展。问题越多，采样与人工成本越高，先保证可比性。',
      },
      {
        q: '没有工具怎么记录？',
        a: '用一张表格即可：日期、平台、问题、原始回答摘要、是否提及、引用了哪个 URL、推荐了哪些品牌、备注。固定模板、每月填一次，趋势就能看出来。',
      },
      {
        q: '每个月数字波动很大怎么办？',
        a: '先看采样次数是否足够（每个问题 2–3 次），再看时间窗口是否一致；单月波动正常，重点看连续三个月的趋势，并记录当月平台或模型的变化。',
      },
      {
        q: '月报可以对外公开吗？',
        a: '内部月报为主。对外公开需要脱敏（去掉客户名与具体询盘数据）并取得客户授权；公开的通常是方法、行业观察或聚合数据，不是单个客户的原始记录。',
      },
    ],
  },
  en: {
    title: 'How to write a GEO monthly report: one page that shows what changed',
    seoTitle: 'How to write a GEO monthly report',
    description:
      'A GEO monthly report is not a pile of chat screenshots. It compares a fixed question set on fixed platforms: this month, last month and the baseline, with raw answers and cited sources, plus three next actions.',
    answer:
      'A good GEO monthly report fits on one page: under a fixed question set and fixed platforms, compare this month, last month and the baseline for mention rate, cited sources and competitor mentions, attach the raw answers and URLs, and add three next actions. Every number must be traceable.',
    body: `## Fix the measurement basis first

A report is only useful if it is comparable. Lock four things before you start:

1. **Question set**: the same buyer questions, without casual additions or removals;
2. **Platforms**: the same AI platforms (for example ChatGPT, Perplexity, Gemini), with dates or versions recorded;
3. **Sampling**: 2–3 runs per question to avoid single random results;
4. **Time window**: the same dates for this month and last month.

If the basis changes, the numbers are not comparable — the most common reason monthly reports fail.

## Six parts of a one-page report

### 1. Three-line summary

What changed most this month, why you think so, and what you will do next month.

### 2. Core metrics table (this month vs last month vs baseline)

| Metric | Baseline | Last month | This month | Change |
|---|---|---|---|---|
| Brand mention rate (question × platform) | | | | |
| Times your site was cited | | | | |
| Number of third-party sources cited | | | | |
| Share of answers where you made the shortlist | | | | |
| Competitor mentions | | | | |

Write "no data" where there is none; do not estimate.

### 3. Changes and causes

Which content, pages or third-party sources drove the change; if nothing changed, state what was done and why it has not shown up yet.

### 4. Competitor watch

Who is recommended more for the same questions, and which sources they cite. Record only publicly observable facts, without unsupported judgements.

### 5. Raw evidence

Attach the question list, the raw answers per platform and cited URLs (or screenshots with dates). Without raw evidence, readers cannot check the report.

### 6. Three next actions

Prioritised: which content to add, which third-party sources to build, which technical issues to fix. Each with an owner and timing.

## Common mistakes

- **Using one chat screenshot as a conclusion**: AI answers vary; sample several times and look at rates;
- **Reporting only a total score without raw answers**: readers cannot verify or decide next steps;
- **Treating training crawls as citations**: crawler visits are not citations, still less recommendations;
- **Reporting unverifiable numbers** (such as "mentions up 300%" with no base or sample size);
- **Promising next month will improve**: you can promise actions, not results;
- **Changing the question set every period**: numbers become incomparable and trends unclear.

## What each reader needs

- **Executives**: conclusions, metrics table, next actions;
- **Execution team**: raw evidence, causes, specific actions;
- **Sales**: reusable observations (anonymised, with customer permission before publishing).

## Where to start

You can start with the [monthly report log template (CSV)](/resources/geo-monthly-report-template.csv).

Before the first report, request a baseline audit (for example the [free AI visibility audit](/audit)) and fix the question set. Metric definitions are in [how to measure GEO results](/insights/how-to-measure-geo-results); when choosing an agency, ask for monthly reports in this structure — it is one of the criteria in [how to choose a GEO agency](/geo-providers).

## Sources

- [Search Console Help: reporting for AI features](https://support.google.com/webmasters/answer/16984139): how impressions of links to your site in AI Overviews and AI Mode are counted
- [Google Search Central blog: generative AI performance reports (June 2026)](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports): the announcement of AI-related data in Search Console
- [Bing Webmaster Tools Help: AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c): how citations of your site in Bing and Copilot are reported`,
    faqs: [
      {
        q: 'How many questions should the monthly report cover?',
        a: 'Start with the 8–12 that most affect enquiries, grouped by product line or market; expand once stable. More questions mean more sampling and manual effort, so guarantee comparability first.',
      },
      {
        q: 'How do we record it without tools?',
        a: 'A spreadsheet is enough: date, platform, question, answer summary, mentioned or not, cited URL, recommended competitors, notes. Keep the template fixed and fill it monthly; the trend becomes visible.',
      },
      {
        q: 'The numbers swing a lot each month. What should we do?',
        a: 'Check whether sampling is sufficient (2–3 runs per question) and the time windows match. Monthly swings are normal; focus on the three-month trend and note platform or model changes in that month.',
      },
      {
        q: 'Can the monthly report be published?',
        a: 'Keep it internal by default. Publishing requires anonymising client names and enquiry data and obtaining customer permission; public material is usually method, industry observations or aggregated data, not one client’s raw records.',
      },
    ],
  },
};
