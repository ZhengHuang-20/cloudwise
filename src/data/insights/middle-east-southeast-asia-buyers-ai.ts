import type { Insight } from './types';

export const middleEastSoutheastAsiaBuyersAi: Insight = {
  slug: 'middle-east-southeast-asia-buyers-ai',
  topic: 'geo',
  author: 'chingeo',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  keywords: {
    zh: ['中东买家 用 AI 找供应商吗', '东南亚采购商 ChatGPT', '海外买家 AI 搜索 地区差异', '中东 东南亚 GEO 要不要做'],
    en: ['do Middle East buyers use AI to find suppliers', 'Southeast Asia buyers ChatGPT sourcing', 'regional differences AI search B2B', 'should exporters do GEO for the Middle East'],
  },
  relatedServices: ['geo'],
  relatedTerms: ['term-ai-visibility', 'term-hreflang'],
  relatedLessons: [],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: '中东和东南亚买家会用 AI 找供应商吗？能查到的和查不到的',
    seoTitle: '中东和东南亚买家会用 AI 找供应商吗？',
    description:
      '中东、东南亚的采购商会不会用 ChatGPT、Perplexity 找中国工厂？本文只写能核对的公开数据，说明它们证明了什么、证明不了什么，并给出用自己的数据判断的方法。',
    answer:
      '公开数据显示，阿联酋和新加坡的 AI 工具使用率在全球居前，但这是对劳动年龄人口的统计，不是 B2B 采购行为。没有可核对的资料能证明某个国家的采购商“用 AI 找工厂”，所以应该用自己的询盘与访问数据，加上直接问买家来判断。',
    body: `## 先说结论：数据能说明一半

| 问题 | 能回答吗 | 依据 |
|---|---|---|
| 这些地区的人在用 AI 工具吗 | 能，部分国家使用率很高 | 微软的全球 AI 使用报告 |
| 他们用 AI 找中国工厂吗 | 不能直接回答 | 没有找到可核对的分国家 B2B 采购数据 |
| 我的买家用不用 | 能，用你自己的数据查 | 询盘、访问来源、直接询问 |

所以别用“这个地区 AI 很普及”来推断“我的买家在用 AI 选供应商”。前者有数据，后者需要你自己验证。

## 能查到的：几个国家的 AI 使用率

微软发布全球 AI 使用报告，统计各经济体劳动年龄人口使用 AI 工具的比例。按其 2026 年 6 月的数据，阿联酋为 73.3%、新加坡为 64.3%，全球为 18.8%，详见[微软发布的报告](https://blogs.microsoft.com/on-the-issues/2026/09/21/the-continued-state-of-global-ai-diffusion-in-2026/)。

读这组数字要注意三点：

1. **统计对象是劳动年龄人口使用 AI 工具**，包括写文案、翻译、办公，不是“用 AI 搜索供应商”；
2. **只覆盖报告列出的经济体**，我们没有找到可核对的沙特、印尼、越南、泰国等国的同口径数据，所以本文不写这些国家的比例；
3. 数据会随季度变化，引用时要写明期间。

另一份与采购更接近的数据来自 Gartner 的 B2B 买家调研：2025 年 8～9 月调研 646 名 B2B 买家，45% 在最近一次采购中用过 AI，见 [Gartner 新闻稿](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience)。我们在[GEO 服务商怎么选](/insights/geo-agency-selection)里引用过完整出处，注意这份调研没有按中东或东南亚拆分，不能直接套用。

## 查不到的：这三件事没有可核对的公开数据

- 某个国家的采购商，采购工业品时会不会先问 ChatGPT 或 Perplexity；
- 他们更常用哪一个平台，是 AI 搜索还是仍以 Google 和 B2B 平台为主；
- 他们用的是母语还是英语提问。

当前没有任何一篇文章（包括本文）能替你回答这三个问题。需要的是你自己的数据。

## 用自己的数据判断：四个动作，半天内做完

| 动作 | 怎么做 | 看什么 |
|---|---|---|
| 1. 查访问来源 | 在 Google Analytics 4 里看来源里是否有 chatgpt.com、perplexity.ai、gemini.google.com 等，按国家筛选 | 近 90 天来自目标国家的 AI 引荐访问是否出现；有或没有都要记下期间 |
| 2. 问询盘买家 | 在询盘跟进时加一句“您是通过什么渠道找到我们的？” | 是否提到 AI 助手；注意样本很小，不要夸大 |
| 3. 问经销商与老客户 | 直接问当地的合作伙伴，找工厂时用不用 AI | 记下原话、日期和样本数 |
| 4. 用当地语言问 AI | 按目标国家的语言，写 5 个买家问题，在主流平台各问几次 | 你的品牌和同行的出现情况，见[30 个问题](/insights/ai-buyer-questions) |

GA4 里看不到访客的职业，所以别把“有 AI 引荐访问”写成“采购工程师来访”。AI 引荐访问少，也可能是因为平台不总是带来源信息，所以只能当参考。

## 如果要做，从哪里开始

- 阿语和东南亚各国语言：先看[多语言站 GEO](/insights/multilingual-geo)，为每种语言做独立、可索引的页面；
- 先做英文：在多数 B2B 场景里，英文仍是共同的语言，官网先做到能被抓取、参数完整；
- 小范围测试：对一个目标国家做 90 天试点，再决定是否扩大，见[90 天 GEO 试点](/insights/geo-90-day-pilot)。

想先看自己官网在 AI 眼里的现状，可以申请[免费测评](/audit)。我们不承诺某个地区的买家一定会通过 AI 找到你。`,
    faqs: [
      {
        q: '中东买家用 ChatGPT 找供应商吗？',
        a: '没有找到可核对的公开数据能证明。公开数据只显示阿联酋等国的 AI 工具使用率较高，不等于用于 B2B 采购。用自己的询盘来源与 GA4 数据判断更可靠。',
      },
      {
        q: '东南亚买家更常用哪个 AI 平台？',
        a: '没有可核对的分国家资料。建议用当地语言在多个平台提问并记录，同时问你的经销商与客户。',
      },
      {
        q: '没有 AI 引荐访问，是不是就不用做 GEO？',
        a: '不一定。AI 引荐不一定带来源信息，样本也可能太小。可以先做官网抓取与参数的基础工作，同时每月复测，再决定投入。',
      },
      {
        q: '做这些地区要先做多语种吗？',
        a: '先看你的询盘语言与目标国家。多数情况下先把英文页做扎实，再按有询盘的语种逐个增加，每个语种要有独立页面和本地化证据。',
      },
    ],
  },
  en: {
    title: 'Do Middle East and Southeast Asian buyers use AI to find suppliers? What can and cannot be checked',
    seoTitle: 'Do Middle East and SE Asian buyers use AI to find suppliers?',
    description:
      'Do buyers in the Middle East and Southeast Asia use ChatGPT or Perplexity to find Chinese factories? Only public data you can check, what it proves and does not, and how to test it with your own data.',
    answer:
      'Public data shows AI tool use in the UAE and Singapore ranks among the highest worldwide, but it measures the working-age population, not B2B sourcing behaviour. No checkable source proves buyers in a given country use AI to find factories, so test it with your own enquiry and traffic data and by asking buyers directly.',
    body: `## The short answer: data covers half the question

| Question | Can it be answered? | Basis |
|---|---|---|
| Do people in these regions use AI tools? | Yes, for some countries usage is high | Microsoft's global AI diffusion report |
| Do they use AI to find Chinese factories? | Not directly | We found no checkable country-level B2B sourcing data |
| Do my buyers use it? | Yes, with your own data | Enquiries, traffic sources, direct questions |

So do not infer "my buyers use AI to pick suppliers" from "AI is popular in this region". The first has data; the second you must verify yourself.

## What can be checked: AI use rates in a few countries

Microsoft publishes a global report on the share of the working-age population using AI tools. Its June 2026 figures put the UAE at 73.3%, Singapore at 64.3% and the world at 18.8%; see [Microsoft's report](https://blogs.microsoft.com/on-the-issues/2026/09/21/the-continued-state-of-global-ai-diffusion-in-2026/).

Three cautions when reading these numbers:

1. **The measure is working-age people using AI tools**, including writing, translation and office tasks, not "using AI to search for suppliers";
2. **It covers only the economies the report lists**; we found no checkable like-for-like figures for Saudi Arabia, Indonesia, Vietnam or Thailand, so this article does not give rates for them;
3. The figures change by quarter, so always state the period.

A source closer to procurement is Gartner's B2B buyer survey: 646 B2B buyers surveyed in August to September 2025, 45% used AI in their most recent purchase; see the [Gartner press release](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience). We cite it in full in [How to choose a GEO agency](/insights/geo-agency-selection). It is not split by Middle East or Southeast Asia, so it cannot be applied directly.

## What cannot be checked: three questions with no checkable public data

- Whether buyers in a given country ask ChatGPT or Perplexity first when sourcing industrial goods;
- Which platform they favour, and whether they still rely mainly on Google and B2B platforms rather than AI search;
- Whether they ask in their own language or in English.

No article, this one included, can answer these for you. You need your own data.

## Test it with your own data: four steps, about half a day

| Step | How | What to look at |
|---|---|---|
| 1. Check traffic sources | In Google Analytics 4, look for chatgpt.com, perplexity.ai, gemini.google.com and similar sources, filtered by country | Whether AI-referred visits from target countries appear in the last 90 days; record the period either way |
| 2. Ask enquirers | Add "How did you find us?" to enquiry follow-up | Whether AI assistants are mentioned; samples are small, so do not overstate |
| 3. Ask distributors and long-term clients | Ask local partners whether they use AI to find factories | Record their words, dates and sample size |
| 4. Ask AI in the local language | Write five buyer questions in the target language and ask them on the main platforms several times | Whether your brand and competitors appear; see the [30 questions](/insights/ai-buyer-questions) |

GA4 cannot tell a visitor's job, so do not write "purchasing engineers visited" from AI referrals. Few AI referrals may also reflect platforms that do not always pass referrer data, so treat it as a clue only.

## If you decide to go ahead

- Arabic and Southeast Asian languages: read [Multilingual GEO](/insights/multilingual-geo) and build independent, indexable pages per language;
- English first: in most B2B settings English is the shared language; make the site crawlable with complete specifications first;
- Small test: run a 90-day pilot for one target country before expanding; see [the 90-day GEO pilot](/insights/geo-90-day-pilot).

To see how AI sees your site today, request a [free audit](/audit). We do not promise that buyers in any region will find you through AI.`,
    faqs: [
      {
        q: 'Do Middle East buyers use ChatGPT to find suppliers?',
        a: 'We found no checkable public data that shows it. Public data only shows high AI tool use in countries such as the UAE, which is not the same as B2B sourcing. Your own enquiry sources and GA4 data are more reliable.',
      },
      {
        q: 'Which AI platform do Southeast Asian buyers use most?',
        a: 'There is no checkable country-level data. Ask in the local language on several platforms and record the results, and ask your distributors and clients.',
      },
      {
        q: 'If I see no AI referrals, should I skip GEO?',
        a: 'Not necessarily. AI referrals do not always carry source data and the sample may be small. Do the basics of crawlability and specifications, re-test monthly, then decide how much to invest.',
      },
      {
        q: 'Do I need multiple languages for these regions?',
        a: 'Start from the languages of your enquiries and target countries. Usually make English solid first, then add languages that bring enquiries, each with its own page and local evidence.',
      },
    ],
  },
};
