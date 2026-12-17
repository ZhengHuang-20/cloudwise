import type { Insight } from './types';

export const whyAiRecommendsCompetitors: Insight = {
  slug: 'why-ai-recommends-competitors',
  topic: 'audit',
  author: 'chingeo',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  keywords: {
    zh: ['为什么 AI 推荐竞争对手不推荐我', 'ChatGPT 不推荐我们公司', 'AI 没有提到我的品牌怎么办', '外贸官网 AI 不引用 原因'],
    en: ['why does ChatGPT recommend my competitor not me', 'why is my company not recommended by AI', 'AI does not mention my brand', 'diagnose AI visibility gap'],
  },
  relatedServices: ['geo'],
  relatedTerms: ['term-ai-visibility', 'term-citation', 'term-entity'],
  relatedLessons: [],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: '为什么 AI 推荐了竞品、没推荐我？5 步自查',
    description:
      '买家问 AI 找供应商，名单里有同行没有你。本文用 5 步先看清对手被引用的来源，再逐项核对你的官网、实体信息与第三方来源，并按症状对应到修复动作。',
    answer:
      'AI 推荐了同行而没有推荐你，通常不是一个原因。先看 AI 引用的是同行的哪些页面和第三方来源，再核对自己：爬虫能不能抓到、参数能不能读懂、公司信息是否统一、有没有可核对的外部来源。按症状逐项排查，比盲目多发内容有效。',
    body: `## 先别猜，把现场留下来

这个问题没有统一答案，因为 AI 的回答来自检索结果、页面内容和模型本身，平台没有公开完整的选择规则。可以做的是把现象记录清楚，再逐项排除。

**第 1 步：用买家的话问，并记下事实。**

- 用英文（或目标市场语言）写 5 个买家会问的问题，不带你的品牌名，例如“推荐有 CE 认证的 XX 中国工厂”；
- 在 ChatGPT、Perplexity、Gemini 里各问 3～5 次，记录日期、平台、提问原文；
- 只记事实：你有没有被提到、同行有没有被提到、回答里附了哪些网址。题目怎么设计见[海外买家会问 AI 的 30 个问题](/insights/ai-buyer-questions)。

## 第 2 步：拆开对手被引用的来源

在回答附带的链接里，把同行被引用的地方分成四类：

| 来源类型 | 说明 | 你要查什么 |
|---|---|---|
| 同行官网的产品页 | 参数、认证、应用写得具体 | 你的对应产品页有没有同样具体的内容 |
| 目录、B2B 平台、行业协会名录 | 第三方对它的收录 | 你在同样的名录里有没有，信息是否一致 |
| 媒体、展会、认证机构记录 | 独立来源的提及 | 你有没有可查证的外部记录 |
| 与同行品牌相关的问答、评测、论坛 | 他人讨论 | 只作线索，别去制造 |

这一步的价值在于：你知道的不再是“同行排在前面”，而是“同行因为哪几类来源被引用，我缺哪几类”。

## 第 3 步：按症状对照排查

下面的表按现象排，不按“重要性”排。每一项都能自己检查。

| 你看到的 | 可能的原因 | 怎么检查 | 修复动作 |
|---|---|---|---|
| 回答里从来没有你的网址 | AI 爬虫没抓到：robots.txt 或防火墙拦截、海外访问慢、正文靠 JavaScript 渲染 | 看 robots.txt；在海外网络打开网站；关掉 JavaScript 看正文是否还在 | 放行爬虫、服务器端渲染正文、用海外节点 |
| 提到了你，但参数、认证说错 | 页面读不懂或来源冲突：参数在 PDF 或图片里，各平台信息不一致 | 把官网、目录页、B2B 平台上的同一参数并排比较 | 参数写进页面正文，统一各处信息，见[AI 把品牌信息说错了](/insights/ai-answer-accuracy) |
| 提到的是母公司或同名公司 | 实体不清：公司英文名不统一，没有可以互相印证的资料 | 搜品牌名，看搜索结果与目录里是不是同一家 | 统一英文全称、地址与联系方式，见[实体](/glossary/entity) |
| 同行出现在所有平台，你只在一个平台 | 不同平台的检索来源不同，你可能只被其中一个渠道收录 | 分平台对比，再看 Google 与 Bing 是否都收录 | 先确保 Google、Bing 都能收录，再补第三方来源 |
| 整体都没有，同行被引用的几乎都是第三方页面 | 缺少独立来源 | 对照第 2 步的表 | 在认证机构、行业协会、行业媒体留下可查证记录 |
| 你的页面被引用了，但排在同行后面 | 同行的页面更具体或有更多印证 | 把你和同行的同类产品页逐项对比 | 补型号、尺寸、材料、认证编号与应用场景，见[产品页自查清单](/insights/ai-supplier-search-product-page-checklist) |

## 第 4 步：区分“我没被看见”和“我被看见但没被选”

- 完全没出现：先解决抓取与读取，再谈内容；
- 出现但排位靠后：重点在页面的具体程度和外部印证；
- 出现但被当成“不推荐”：回答里可能写了限制条件（起订量、地区、认证），逐条核对是否属实、是否已在官网写清。

排位和列几家由平台决定，我们看不到也控制不了，所以不要把某次回答当作规律，要在固定问题集上多次观察。

## 第 5 步：先修三件事，再复测

1. 抓取与读取：爬虫放行、正文可读、海外可打开；
2. 核心产品页：参数完整，认证编号可核对，英文由懂行业的人审校；
3. 实体与来源：公司信息各处统一，补上至少一两处可查证的第三方记录。

每月用同一组问题复测，记录变化；收录和引用需要时间，不要在观察期内反复推翻重来。方法见[GEO 效果怎么衡量](/insights/how-to-measure-geo-results)，平台选择资料的环节见[AI 怎么挑选供应商](/insights/how-ai-picks-suppliers)。

不想自己逐项查，可以提交[免费测评](/audit)：由我们用买家身份提问，并检查官网技术底座，之后有顾问联系交付；我们不承诺测评后一定被推荐。`,
    faqs: [
      {
        q: '同行为什么一定会被推荐？是不是买了什么服务？',
        a: '不一定，也看不出来。AI 的选择规则平台没有公开，建议先从回答附带的来源链接看同行被引用的页面类型，再对照自己缺什么，不要凭猜测下结论。',
      },
      {
        q: '只在一次提问里没被提到，需要处理吗？',
        a: '一次结果不能说明规律。用固定问题集在多个平台各问几次、隔段时间再复测，看是否稳定缺席，再决定是否处理。',
      },
      {
        q: '多发文章能让 AI 推荐我吗？',
        a: '不能指望靠数量。先确认爬虫能抓到、参数写得具体、公司信息统一、有可核对的外部来源，内容才有可能被用上。同质化的批量内容反而增加风险。',
      },
      {
        q: '可以让 AI 平台直接纠正或收录我吗？',
        a: '平台没有对外统一的付费或申请入口。能做的是把官网、目录与第三方来源上的信息写准、写一致，并在站长平台提交收录。',
      },
    ],
  },
  en: {
    title: 'Why does AI recommend your competitor and not you? A five-step check',
    seoTitle: 'Why AI recommends your competitor, not you',
    description:
      'Buyers ask AI for suppliers and your competitor is listed, you are not. Five steps: see what sources the competitor is cited from, then check your crawlability, entity data and third-party sources, matched to symptoms.',
    answer:
      'When AI names a competitor and not you, there is rarely a single cause. First see which pages and third-party sources the competitor is cited from, then check your own site: can crawlers reach it, are specifications readable, is company data consistent, and are there verifiable outside sources. Working through symptoms beats publishing more content blindly.',
    body: `## Do not guess; preserve the evidence

There is no single answer, because an AI answer comes from retrieval results, page content and the model itself, and platforms do not publish their full selection rules. What you can do is record the symptom clearly and rule causes out one by one.

**Step 1: Ask in the buyer's words and record facts.**

- Write five questions a buyer would ask in English (or the target-market language), without your brand name, such as "recommend Chinese manufacturers of XX with CE certification";
- Ask each in ChatGPT, Perplexity and Gemini three to five times, recording date, platform and exact prompt;
- Record facts only: whether you were named, whether competitors were named, and which URLs the answer cites. For question design see [30 questions overseas buyers ask AI](/insights/ai-buyer-questions).

## Step 2: Break down where the competitor is cited from

In the links attached to the answers, sort the places your competitor is cited into four types:

| Source type | What it is | What to check on your side |
|---|---|---|
| Competitor product pages | Specific specifications, certifications, applications | Does your matching product page hold equally specific content? |
| Directories, B2B platforms, trade association lists | Third-party listings | Are you listed in the same places, with consistent data? |
| Media, trade shows, certification body records | Independent mentions | Do you have verifiable outside records? |
| Q&A, reviews, forums about the competitor | Discussion by others | Leads only; do not try to manufacture it |

The value of this step: instead of "the competitor ranks above me" you learn "the competitor is cited through these source types, and I lack these".

## Step 3: Match what you see to likely causes

The table is ordered by symptom, not by importance. Each item can be checked yourself.

| What you see | Likely cause | How to check | Fix |
|---|---|---|---|
| Your URL never appears | Crawlers cannot reach the site: robots.txt or firewall blocks, slow overseas access, text rendered by JavaScript | Read robots.txt; open the site from an overseas network; turn JavaScript off and see whether the text remains | Allow crawlers, render text on the server, use overseas nodes |
| You are named, but specifications or certificates are wrong | Pages are hard to read or sources conflict: data in PDFs or images, inconsistent across platforms | Put the same specification from your site, directories and B2B platforms side by side | Put specifications in page text and align every listing; see [AI gets your brand wrong](/insights/ai-answer-accuracy) |
| A parent or same-name company is named | Entity is unclear: inconsistent English name, no corroborating records | Search the brand and see whether results and directories point to one company | Align legal English name, address and contacts; see [entity](/glossary/entity) |
| The competitor appears on every platform, you on one | Platforms retrieve from different sources; you may be indexed by only one channel | Compare platform by platform, then check Google and Bing indexing | Make sure Google and Bing both index you, then add third-party sources |
| You are absent overall and citations are mostly third-party pages | Independent sources are missing | Compare against the table in step 2 | Leave verifiable records with certification bodies, associations and trade media |
| Your page is cited but ranks below the competitor | The competitor's page is more specific or better corroborated | Compare equivalent product pages line by line | Add models, dimensions, materials, certificate numbers and use cases; see the [product page checklist](/insights/ai-supplier-search-product-page-checklist) |

## Step 4: Separate "not seen" from "seen but not chosen"

- Not appearing at all: fix crawling and readability first, then content;
- Appearing but ranked low: focus on how specific the page is and on outside corroboration;
- Appearing with a caveat: the answer may state limits (minimum order, region, certification). Check each against the facts and make sure your site states them clearly.

Ranking and how many suppliers are listed are decided by the platform, which we cannot see or control, so do not treat one answer as a pattern. Observe over a fixed question set, repeatedly.

## Step 5: Fix three things, then re-test

1. Crawling and reading: crawlers allowed, text readable, site opens overseas;
2. Core product pages: complete specifications, checkable certificate numbers, English reviewed by someone who knows the industry;
3. Entity and sources: consistent company data everywhere, plus at least one or two verifiable third-party records.

Re-test monthly with the same questions and record the change. Indexing and citation take time, so do not start over during the observation period. Method: [How to measure GEO results](/insights/how-to-measure-geo-results); how platforms get their material: [How AI picks suppliers](/insights/how-ai-picks-suppliers).

If you would rather not check each item yourself, submit a [free audit](/audit): we ask as a buyer would and check your site's technical base, and an adviser follows up. We do not promise to be recommended after the audit.`,
    faqs: [
      {
        q: 'Why is my competitor always recommended? Did they buy something?',
        a: 'Not necessarily, and you cannot tell from outside. Platforms do not publish their selection rules. Look at which page types the competitor is cited from, compare what you lack, and avoid conclusions based on guesses.',
      },
      {
        q: 'I was missing from one answer. Should I act?',
        a: 'One result shows no pattern. Ask a fixed question set several times across platforms, re-test after some time, and act only if you are consistently absent.',
      },
      {
        q: 'Will publishing more articles get AI to recommend me?',
        a: 'Do not count on volume. First confirm crawlers can reach the site, specifications are specific, company data is consistent and there are verifiable outside sources. Bulk, similar content adds risk.',
      },
      {
        q: 'Can I ask an AI platform to correct or include me directly?',
        a: 'There is no uniform paid or application channel across platforms. What you can do is make your site, directory entries and third-party sources accurate and consistent, and submit your site in the webmaster tools.',
      },
    ],
  },
};
