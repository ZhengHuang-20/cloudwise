import type { Insight } from './types';

/**
 * 暂不登记到 index.ts：docs/geo-content-guide.md 规定批量稿件每天最多上线 3 篇，
 * 本篇留到下一天上线。上线时：把 publishedAt / updatedAt 改成当天，并在 index.ts 登记。
 */
export const overseasAiVsDomesticLlmGeo: Insight = {
  slug: 'overseas-ai-vs-domestic-llm-geo',
  topic: 'geo',
  author: 'chingeo',
  publishedAt: '2026-12-18',
  updatedAt: '2026-12-18',
  keywords: {
    zh: ['出海 GEO 和国内大模型优化区别', 'GEO 服务商 做海外 AI 还是国内大模型', '怎么判断 GEO 服务商能不能做海外', '出海 GEO 服务商 测哪些平台'],
    en: ['overseas GEO vs domestic LLM optimization', 'is this GEO agency doing overseas AI', 'which AI platforms should a GEO agency test for exporters', 'GEO agency overseas platforms'],
  },
  relatedServices: ['geo'],
  relatedTerms: ['term-geo', 'term-ai-visibility', 'term-citation'],
  relatedLessons: [],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: '怎么区分 GEO 服务商做的是海外 AI 还是国内大模型？',
    seoTitle: '怎么区分 GEO 服务商做海外 AI 还是国内大模型？',
    description:
      '同样叫 GEO，有的服务商测的是 ChatGPT、Perplexity、Gemini，有的做的是国内大模型。本文用 6 个提问和一张对照表，帮出海企业在签约前分清对方到底在为哪些买家优化。',
    answer:
      '同样叫 GEO，目标可以完全不同：有的面向海外买家使用的 ChatGPT、Perplexity、Gemini 与 Google 的 AI 功能，有的面向国内用户使用的大模型。出海企业签约前，只需要问清三件事：测哪些平台、用什么语言提问、报告里是否附原始回答。',
    body: `## 为什么要分清

买家在哪里提问，就要在哪里被看到。海外买家常用的是 ChatGPT、Perplexity、Gemini 和 Google 搜索里的 AI 功能，国内用户常用的是国内厂商的大模型。两边的检索来源、语言和问法都不同，针对一边做的工作，不能自动换算成另一边的结果。

我们的服务只面向海外买家，所以本文只讲怎么分辨，不讲国内大模型怎么优化。

## 一张对照表

| 对照项 | 面向海外买家的 GEO | 面向国内大模型的优化 |
|---|---|---|
| 测的平台 | ChatGPT、Perplexity、Gemini、Google AI 概览等 | 国内厂商的大模型与问答产品 |
| 提问语言 | 英文或目标市场语言 | 中文 |
| 提问的人 | 海外采购商 | 国内用户 |
| 要放行的爬虫 | OAI-SearchBot、PerplexityBot、Google 等 | 国内平台自己的爬虫 |
| 官网 | 英文或多语种官网，海外能访问 | 中文内容与国内可访问 |
| 报告里应该有 | 英文提问原文、各平台原始回答与引用网址 | 中文提问原文与回答 |

两种工作不是互斥，但是不同的项目、不同的验收，要分开写进合同，也不要混在一个“AI 可见性”的数字里。

## 签约前问的 6 个问题

1. **你们测哪些平台？** 请对方逐个说平台名字；只说“各大 AI”“主流大模型”，要追问。
2. **用什么语言、什么身份提问？** 出海项目应该用英文或目标市场语言、以海外买家的口吻。
3. **报告里有没有原始回答？** 带提问原文、日期、平台与引用网址的记录可以自己复现；只有分数或截图无法核对。
4. **国内平台和海外平台分别怎么计？** 总体分数如果把两类平台平均，海外买家那部分会被稀释，要求分开列。
5. **官网要做什么改动？** 海外项目要看海外能否打开、英文是否由懂行业的人写、是否放行海外 AI 爬虫；只改中文内容，不是海外项目。
6. **验收用哪组问题、哪些平台？** 写进合同，并约定不承诺排名与推荐，见[GEO 服务合同](/insights/geo-service-contract)。

## 几种常见的混淆

- **“国内排名好”被当成“海外也好”**：国内平台的结果与海外买家看到的无关。
- **只测一个平台**：不同平台的资料来源不同，一个平台的结果不能代表整体，见[AI 怎么挑选供应商](/insights/how-ai-picks-suppliers)。
- **把中文内容机翻后当作英文版**：买家用英文问时，机翻的内容很难对应上，见[多语言站 GEO](/insights/multilingual-geo)。

## 怎么核对

让对方用你给的 5 个英文买家问题，当面在 ChatGPT、Perplexity、Gemini 里各问一次，看它的做法和记录方式。问题怎么设计见[30 个问题](/insights/ai-buyer-questions)，结果怎么记见[GEO 效果怎么衡量](/insights/how-to-measure-geo-results)。其余核验方法见[怎么核验 GEO 服务商](/insights/verify-geo-provider-claims)。

我们的[免费测评](/audit)用的是海外买家身份与英文提问，覆盖 ChatGPT、Perplexity 与 Gemini，并附官网技术检查；不承诺测评后一定被推荐。`,
    faqs: [
      {
        q: '国内大模型里有名，是不是对海外买家也有用？',
        a: '不能这样推断。海外买家用的平台、语言和检索来源都不同。出海项目要在海外平台上用英文或目标市场语言单独测。',
      },
      {
        q: '一家服务商能不能两边都做？',
        a: '可以，但应分开写进合同，分别列平台、问题集与验收口径，报告里也不要把两类平台合成一个分数。',
      },
      {
        q: '怎么快速判断服务商是不是真的测了海外平台？',
        a: '看报告有没有英文提问原文、各平台的原始回答和引用网址；也可以请对方当面用你的问题在这些平台各问一次。',
      },
    ],
  },
  en: {
    title: 'How to tell whether a GEO agency works on overseas AI or domestic Chinese LLMs',
    seoTitle: 'Overseas AI or domestic LLMs: what a GEO agency tests',
    description:
      'Both are called GEO, but some agencies test ChatGPT, Perplexity and Gemini while others work on Chinese LLMs. Six questions and a comparison table help exporters see whom an agency is actually optimizing for.',
    answer:
      'The same label, GEO, can mean different targets: ChatGPT, Perplexity, Gemini and Google AI features used by overseas buyers, or Chinese LLMs used by domestic users. Before signing, ask three things: which platforms are tested, in which language the questions are asked, and whether the report includes the raw answers.',
    body: `## Why it matters

Buyers must be seen where they ask. Overseas buyers mostly use ChatGPT, Perplexity, Gemini and the AI features in Google Search; domestic users mostly use LLMs from Chinese vendors. Retrieval sources, language and phrasing all differ, so work done for one side does not carry over to the other.

Our service is for overseas buyers only, so this article covers how to tell them apart, not how to optimize for Chinese LLMs.

## A comparison table

| Item | GEO for overseas buyers | Optimization for Chinese LLMs |
|---|---|---|
| Platforms tested | ChatGPT, Perplexity, Gemini, Google AI Overviews and similar | Chinese vendors' LLMs and Q&A products |
| Question language | English or the target-market language | Chinese |
| Who is asking | Overseas buyers | Domestic users |
| Crawlers to allow | OAI-SearchBot, PerplexityBot, Google and others | The Chinese platforms' own crawlers |
| Website | English or multilingual, reachable overseas | Chinese content, reachable in China |
| The report should contain | English prompts, raw answers per platform and cited URLs | Chinese prompts and answers |

The two are not mutually exclusive, but they are separate projects with separate acceptance criteria. Write them separately in the contract and do not merge them into one "AI visibility" number.

## Six questions to ask before signing

1. **Which platforms do you test?** Ask for names; if the answer is "all major AI" or "mainstream models", press for detail.
2. **In what language and as whom do you ask?** An overseas project should ask in English or the target language, as an overseas buyer.
3. **Does the report include raw answers?** Records with prompt, date, platform and cited URLs can be reproduced; a score or screenshot cannot be checked.
4. **How are domestic and overseas platforms counted?** If an overall score averages both, the overseas part is diluted; ask for them separately.
5. **What will change on the website?** An overseas project looks at whether the site opens overseas, whether the English is written by someone who knows the industry and whether overseas AI crawlers are allowed. Changing only Chinese content is not an overseas project.
6. **Which questions and platforms define acceptance?** Write them into the contract and state that rankings and recommendations are not promised; see [the GEO contract checklist](/insights/geo-service-contract).

## Common mix-ups

- **Good domestic results treated as good overseas results**: results on Chinese platforms say nothing about what overseas buyers see.
- **Testing one platform only**: platforms draw on different sources, so one cannot stand for all; see [How AI picks suppliers](/insights/how-ai-picks-suppliers).
- **Machine-translated Chinese content passed off as English**: when buyers ask in English, machine-translated pages rarely match; see [Multilingual GEO](/insights/multilingual-geo).

## How to check

Give the agency five English buyer questions and ask it to run each live in ChatGPT, Perplexity and Gemini, then see how it works and records. For question design see the [30 questions](/insights/ai-buyer-questions); for recording results see [How to measure GEO results](/insights/how-to-measure-geo-results); for other checks see [How to verify a GEO agency](/insights/verify-geo-provider-claims).

Our [free audit](/audit) uses an overseas-buyer identity and English questions across ChatGPT, Perplexity and Gemini, with a technical check of your site. We do not promise a recommendation afterwards.`,
    faqs: [
      {
        q: 'If my brand does well in Chinese LLMs, does that help with overseas buyers?',
        a: 'You cannot assume so. Overseas buyers use different platforms, languages and retrieval sources. Test separately on overseas platforms in English or the target language.',
      },
      {
        q: 'Can one agency do both?',
        a: 'Yes, but write them separately in the contract with their own platforms, question sets and acceptance criteria, and do not combine the two into one score in the report.',
      },
      {
        q: 'How can I quickly tell whether an agency really tests overseas platforms?',
        a: 'Check that the report has English prompts, raw answers per platform and cited URLs, or ask the agency to run your questions on those platforms live.',
      },
    ],
  },
};
