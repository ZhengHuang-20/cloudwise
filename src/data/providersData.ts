/**
 * /geo-providers 「GEO 服务商怎么选」落地页的内容：页面、Markdown 版、llms.txt 与 FAQPage 结构化数据共用。
 * 这是商业调查类词（GEO 服务商怎么选 / 哪家好 / 出海 GEO 服务商）的承接页。
 * 写作约束：不做榜单、不点名贬低竞品、不承诺排名、不写价格；对竞品的说法只用公开信息并注明查阅日期。
 * 相关深度文章：/insights/geo-agency-selection（选型方法与问题清单）、/insights/geo-90-day-pilot（周期与验收）、
 * /insights/chingeo-asset-ownership（资产归属）。
 */
import type { Bi } from '../lib/i18n';

export interface ProvidersPageContent {
  seo: { title: Bi; description: Bi };
  h1: Bi;
  intro: Bi;
  /** 正文（Markdown 子集，站内链接写相对路径） */
  guide: Bi;
  faqs: { q: Bi; a: Bi }[];
}

export const PROVIDERS_PAGE: ProvidersPageContent = {
  seo: {
    title: {
      zh: 'GEO 服务商怎么选：6 条可核验的标准',
      en: 'How to choose a GEO agency: six checkable criteria',
    },
    description: {
      zh: '选 GEO 服务商别只看榜单和承诺：从方法论与验收方式、可查证的资料、是否承诺排名、资产归属、可复测基线、第三方来源六条标准逐项核对，并说明我们自己的做法。',
      en: 'How to choose a GEO agency: check method and acceptance criteria, evidence, result guarantees, asset ownership, a re-testable baseline and third-party sources.',
    },
  },
  h1: {
    zh: 'GEO 服务商怎么选：6 条可核验的标准',
    en: 'How to choose a GEO agency: six checkable criteria',
  },
  intro: {
    zh: 'GEO 服务商很多，榜单和推荐也很多。与其看排名，不如用可以核对的问题判断：它能不能把方法、证据、归属和验收讲清楚。下面六条，任何一家服务商都可以照着核对我们。',
    en: 'There are many GEO agencies, and many rankings and recommendations. Rather than trusting a ranking, use questions you can check: can the agency explain its method, its evidence, ownership and acceptance clearly? Use the six below to check us, or anyone else.',
  },
  guide: {
    zh: `## 先分清「能做什么」和「承诺了什么」

GEO 的效果取决于 AI 能检索到的公开来源，没有人能保证某个品牌一定被推荐或排名第一。把「提高被检索、被引用和被正确描述的机会」讲清楚、并愿意定期复测汇报的服务商，比给出绝对承诺的更可信。

## 六条判断标准

### 1. 方法论与验收方式是否写清楚

要问清楚：做什么、交什么、周期多长、怎么验收、没有达到时怎么处理。只有「包效果」「按排名付费」这类说法、没有交付物清单和验收方式的，先放在一边。

### 2. 可查证的资料是否能被第三方核对

GEO 靠的是可查证的资料：专利、认证与检测报告、参数与公差、真实工程案例。如果服务商要的证据只是「我们内部有资源」「和平台有合作」这类无法核对的说法，就要谨慎。

### 3. 是否承诺结果

承诺「保证 AI 推荐」「保证排名第一」的服务商，要么不了解 AI 回答的机制，要么准备在验收时换口径。我们不做这种承诺，只做可复测的改进。

### 4. 内容、数据与账号归谁

合同里要写清：内容、数据、网站与账号归企业所有；合作结束后如何交接；服务商能否把客户资料用于自己的宣传。归属不清，后期容易扯皮。

### 5. 是否先给出可复测的基线

靠谱的做法是先做一次基线测评：用固定的买家问题在 ChatGPT、Perplexity、Gemini 等平台提问，记录提及、引用与 URL，再按约定的频率用同一组问题复测（我们是每个季度一次）。没有基线，就无法判断是否真的变好。

### 6. 有没有可公开核对的第三方来源

AI 更愿意引用独立来源：行业目录、协会、认证机构数据库、行业媒体与客户官网。服务商能不能拿出这些来源的清单（网址、日期、对应问题），比它说自己「资源多」更有说服力。

## 我们自己的回答

- 方法、周期与验收：见[90 天 GEO 试点交付什么](/insights/geo-90-day-pilot)与[GEO 效果怎么衡量](/insights/how-to-measure-geo-results)；
- 可查证的资料：只使用企业可公开、可核对的资料，见[出海 GEO 服务](/services/geo)；
- 不承诺结果：页面与合同都不写「保证推荐」「保证排名」；
- 资产归属：见[网站、内容、数据和账号归谁](/insights/chingeo-asset-ownership)；合同里要写清的交付、验收、归属与退出，见[GEO 服务合同](/insights/geo-service-contract)；
- 基线：可以先申请一次[免费的 AI 可见性测评](/audit)；
- 第三方来源：交付清单里登记来源网址与日期，不采购、不伪造；
- 费用：网站上不标价，费用构成与两种合作方式见 [GEO 优化多少钱](/geo-pricing)。

更完整的选型问题清单与公开信息对比方法，见[2026 年及以后，B2B 出海企业 GEO 服务商怎么选](/insights/geo-agency-selection)。

## 不要用榜单代替判断

检索到的不少中文「GEO 服务商榜单」来自投稿或商业频道，同一家服务商在不同文章里的梯队排序经常互相矛盾。榜单可以作为线索，但要回到原始来源核对：谁写的、什么时候发的、依据是什么、有没有可点开的证据。

## 适合先做一次测评的情况

- 不确定自己现在在 AI 回答里是什么位置；
- 已经找过服务商，但拿到的报告只有结论、没有原始回答与引用 URL；
- 想知道现有资料够不够被 AI 引用，再决定预算怎么花。

先看清基线，再决定要不要请服务商，判断会更稳。`,
    en: `## Separate "what it can do" from "what it promises"

GEO results depend on the public sources AI can retrieve. Nobody can guarantee that a brand will be recommended or rank first. An agency that explains "raising the chance of being retrieved, cited and described correctly" and is willing to re-test and report regularly is more credible than one making absolute promises.

## Six criteria

### 1. Is the method and acceptance criteria written down?

Ask: what will be done, what will be delivered, how long it takes, how it will be accepted, and what happens if it falls short. If the answer is only "we guarantee results" or "pay per ranking" with no deliverable list or acceptance method, set it aside.

### 2. Can the evidence chain be checked by a third party?

GEO runs on verifiable material: patents, certifications and test reports, parameters and tolerances, real engineering cases. If the evidence an agency wants is only "we have internal resources" or "we partner with the platform", be cautious.

### 3. Does it promise results?

An agency that guarantees "AI will recommend you" or "number one ranking" either misunderstands how AI answers work or plans to change the metric at acceptance. We do not make such promises; we work on improvements that can be re-tested.

### 4. Who owns the content, data and accounts?

The contract should state that content, data, the website and accounts belong to the company; how hand-over works after the engagement; and whether the agency may use client material in its own marketing. Unclear ownership causes disputes later.

### 5. Does it start with a re-testable baseline?

A credible approach starts with a baseline: ask a fixed set of buyer questions on ChatGPT, Perplexity, Gemini and other platforms, record mentions, citations and URLs, then re-test the same set at an agreed frequency (ours is once a quarter). Without a baseline, you cannot tell whether anything improved.

### 6. Are there third-party sources you can check?

AI prefers independent sources: industry directories, associations, certification databases, trade media and customer websites. An agency that can show a register of these sources (URL, date, question served) is more convincing than one that says it "has resources".

## Our own answers

- Method, schedule and acceptance: see [what a 90-day GEO pilot delivers](/insights/geo-90-day-pilot) and [how to measure GEO results](/insights/how-to-measure-geo-results);
- Evidence chain: only material the company can publish and check, as described in [export GEO services](/services/geo);
- No promises: neither the website nor the contract says "guaranteed recommendation" or "guaranteed ranking";
- Ownership: see [who owns the website, content, data and accounts](/insights/chingeo-asset-ownership); what the contract should state is in [the GEO services contract checklist](/insights/geo-service-contract);
- Baseline: start with a [free AI visibility audit](/audit);
- Third-party sources: the delivery register records source URLs and dates; we never buy or fabricate them;
- Cost: prices are not published; what drives cost and the two models are in [how much GEO costs](/geo-pricing).

A fuller question list and a method for comparing public information are in [how to choose a GEO agency (in depth)](/insights/geo-agency-selection).

## Do not use rankings instead of judgement

Many Chinese "GEO agency rankings" come from contributed posts or commercial channels, and the same agency is often placed in contradictory tiers across articles. Rankings can be a lead, but go back to the original source: who wrote it, when, on what basis, and is there checkable evidence.

## When to start with an audit

- You are not sure where you currently stand in AI answers;
- You have already hired an agency, but the report has conclusions without raw answers or cited URLs;
- You want to know whether your existing material is enough to be cited before deciding on budget.

Seeing the baseline first makes the decision about hiring an agency more stable.`,
  },
  faqs: [
    {
      q: { zh: 'GEO 服务商一般怎么收费？', en: 'How do GEO agencies usually charge?' },
      a: {
        zh: '常见两种方式：按服务周期与交付内容付费，或按有效线索付费。我们网站上不标价，具体范围与报价在诊断会后按方案给出；无论哪种方式，KPI 与合作边界都会在合作前写清楚。按线索付费不代表保证线索数量。',
        en: 'Two models are common: paying for an agreed service period and deliverables, or paying per valid lead. We do not publish prices; scope and a tailored quote follow the diagnosis call. Either way, the KPIs and boundaries are written down before work starts. Paying per lead is not a guarantee of lead volume.',
      },
    },
    {
      q: { zh: '怎么判断服务商给的 GEO 报告是不是真的？', en: 'How can I tell whether a GEO report is real?' },
      a: {
        zh: '要求看原始材料：固定的提问清单、各平台的原始回答、被引用的 URL 与日期，并自己用同样的问题复测一次。只有结论没有原始记录的报告，无法核对。',
        en: 'Ask for the raw material: the fixed question list, the original answers per platform, the cited URLs and dates, then re-test the same questions yourself. A report with conclusions but no raw records cannot be checked.',
      },
    },
    {
      q: { zh: '一定要找本地的 GEO 服务商吗？', en: 'Do I need a local GEO agency?' },
      a: {
        zh: '不一定。更重要的是它是否理解你的行业和目标市场、能否用中文与你高效沟通、是否愿意把方法和证据写清楚。地域本身不决定 GEO 做得好不好。',
        en: 'Not necessarily. What matters more is whether it understands your industry and target markets, can communicate efficiently in your language, and is willing to write down its method and evidence. Location alone does not determine GEO quality.',
      },
    },
    {
      q: { zh: '在找服务商之前，我们自己可以先做什么？', en: 'What can we do ourselves before hiring an agency?' },
      a: {
        zh: '先做一次基线测评，确认品牌在 AI 回答里的位置；再把认证、检测报告与产品参数整理成可公开核对的页面。这两件事做完，和服务商沟通会高效很多。',
        en: 'Run a baseline audit to see where the brand stands in AI answers, then organise certifications, test reports and product parameters into public, checkable pages. Doing these two things first makes agency conversations far more efficient.',
      },
    },
  ],
};
