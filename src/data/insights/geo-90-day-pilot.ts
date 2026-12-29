import type { Insight } from './types';

export const geo90DayPilot: Insight = {
  slug: 'geo-90-day-pilot',
  topic: 'geo',
  author: 'founder',
  publishedAt: '2026-11-20',
  updatedAt: '2026-12-29',
  keywords: {
    zh: ['GEO 试点', '90 天 GEO', 'GEO 交付物', 'GEO 怎么验收', 'GEO 项目周期'],
    en: ['GEO pilot', '90-day GEO', 'GEO deliverables', 'how to accept a GEO project', 'GEO project timeline'],
  },
  relatedServices: ['geo', 'website'],
  relatedTerms: ['term-geo', 'term-ai-crawlers'],
  relatedLessons: ['lesson-c-3-1', 'lesson-c-10-2'],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: '2026 年 90 天 GEO 试点交付什么？怎么验收',
    description:
      '90 天 GEO 试点按周写清时间线与交付物：先测基线，再查技术、写内容、建第三方来源，季度末复测后交接。验收分交付物与效果指标，并列出企业需配合的事项。',
    answer:
      '90 天 GEO 试点分三段：第 1～2 周测基线，第 3～12 周规划、写内容、建第三方来源，第 12 周末用同一组问题复测，第 13 周交接。验收分两部分：交付物按清单逐项核对，效果指标与基线对比并如实汇报，不承诺 AI 一定推荐。',
    body: `## 试点的目标：用 90 天证明方向对不对

试点要回答一个问题：按这套方法做，买家问 AI 时，你的品牌有没有出现得更多、被引用得更准。90 天够做完一轮“测基线、改资料、建来源、复测”，得到一次与基线的完整对比。它不是完整项目，也不替代长期积累。

下面是典型安排。具体排期按官网现状、产品线数量与目标市场，在方案规划里确定。

## 按周的时间线与交付物

| 周 | 做什么 | 交付物 |
|---|---|---|
| 第 1～2 周 | **基线与诊断**：用固定问题集在 ChatGPT、Perplexity、Gemini 上测试；检查官网的技术底座（AI 爬虫权限、服务端正文、结构化数据、实体信息）；盘点可公开的资料 | 基线报告（含各平台原始回答）、技术检查清单、经你确认的问题集（50–100 个） |
| 第 3～4 周 | **规划**：整理买家的问题簇，定重点产品线，规划内容与第三方来源 | 双方确认的 GEO 策略、内容与来源计划（含排期） |
| 第 5～8 周 | **官网与社媒内容**：按策略在官网发布 AI 能引用的内容，运营海外社媒，统一各平台的公司信息 | 已发布的内容、社媒发布记录、实体信息统一记录 |
| 第 9～12 周 | **第三方来源与迭代**：在期刊、行业媒体、行业目录等建立可查证的公开来源；第 12 周末用同一组问题复测 | 第三方来源登记表（网址、日期、对应问题簇）、季度复测报告 |
| 第 13 周 | **总结与交接**：汇总 90 天数据，交接资产，提出下一阶段建议 | 90 天总报告、资产交接清单、下一阶段建议 |

官网的技术修复由谁做，要在启动时说清：建站与技术 SEO 不含在 GEO 服务里。我们给出逐项清单，由你的技术团队按清单修复，也可以另外委托我们做。

## 验收一：交付物（按清单核对）

交付物验收看“有没有、能不能复核”，不看主观感受。

| 交付物 | 验收标准 |
|---|---|
| 基线报告 | 含问题清单、各平台原始回答、提问日期与引用来源，你可以自己复核 |
| 问题集 | 经你确认；90 天内措辞不变 |
| 技术检查清单 | 逐项标明通过或不通过及原因 |
| 页面与文章 | 已发布、能在公网访问；英文经审校，技术参数经你的工程师确认 |
| 第三方来源登记表 | 每条有网址、发布日期、对应的问题簇 |
| 季度复测报告 | 同一问题集、同一口径、保留原始回答 |
| 资产交接清单 | 内容见[网站、内容、数据和账号归谁](/insights/chingeo-asset-ownership) |

## 验收二：效果指标（与基线对比，不设保证值）

效果指标用来判断方向，口径见[GEO 效果怎么衡量](/insights/how-to-measure-geo-results)：

- **提及率、推荐率与排位**：重点问题簇里，与基线相比有没有提高；
- **引用率与新增来源**：AI 引用你官网的比例，以及被收录的新第三方来源数量；
- **AI 引荐访问与询盘**：来自 AI 助手的访问与询盘，来源以表单自述和销售确认为准。

规则有三条：

1. **启动时书面写下判断标准**，例如“重点问题簇里提及率高于基线”，具体门槛在方案里约定；
2. **不设保证数值，也不承诺 AI 一定推荐**。AI 的回答由平台生成，会随时间与地区变化；
3. **没有改善的指标，报告里也要写**，并说明可能的原因和下一步。收录与引用需要时间，90 天内可能只看到方向性的变化。

## 企业需要配合什么

GEO 靠的是你的真实资料，企业配合得越到位，结果越可靠。

1. **指定一位对接人**，并在启动会上约定固定的沟通节奏；
2. **工程师确认技术内容**：参数、公差、材料、应用场景，写错的技术内容不会被 AI 采信，也会伤害信任；
3. **提供可查证的资料**：认证证书、检测报告、专利、真实的工程案例；
4. **书面确认哪些客户信息可以公开**，没有授权的案例不写；
5. **授权账号**：用企业主体注册并授权的 Search Console、GA4、Bing Webmaster 工具与域名、托管账号；
6. **网站修改权限**，或一位能按清单修改网站的技术对接人。

## 90 天之后

试点结束时，你手里有一份基线、一次复测对比、一批已发布的内容与第三方来源，以及所有资产。是继续做、扩到更多产品线或市场，还是停下来自己维护，由你决定。

想先知道基线，可以直接[申请一次免费测评](/audit)；我们的[出海 GEO 服务](/services/geo)就按这套流程交付。关于怎么评估一家 GEO 服务商，见[8 个评估问题](/insights/geo-agency-selection)；想先理解概念，读术语 [GEO](/glossary/geo)。

## 参考资料

- [Google：你需要 SEO 吗](https://developers.google.com/search/docs/fundamentals/do-i-need-seo)：写明没有人能保证在 Google 排名第一
- [Search Console 帮助：AI 功能的展示统计](https://support.google.com/webmasters/answer/16984139)：AI 概览与 AI 模式里链接到你网站的展示怎么统计
- [Bing Webmaster Tools 帮助：AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)：Bing 与 Copilot 里网站被引用的统计`,
    faqs: [
      {
        q: '为什么试点是 90 天？',
        a: '90 天是一个季度，够完成一轮测基线、改资料、建来源，并用同一组问题复测一次。AI 的回答有波动，一次对比只能看方向；要看趋势，需要连续几个季度的复测。',
      },
      {
        q: '90 天内能保证被 ChatGPT 推荐吗？',
        a: '不能。AI 的回答由平台生成，会随时间、地区和账号变化，没有人能保证。验收看交付物是否齐全，以及效果指标与基线对比的真实结果。',
      },
      {
        q: '试点的费用怎么算？',
        a: '官网不展示价格。费用取决于产品线数量、目标市场与现有基础，请先做测评，再在诊断会上按交付物清单讨论。',
      },
      {
        q: '官网本身有技术问题，试点还能做吗？',
        a: '可以，但要先修技术底座。建站与技术 SEO 不含在 GEO 服务里：我们给出逐项清单，由你的技术团队处理，也可以另外委托我们。',
      },
    ],
  },
  en: {
    title: 'What does a 90-day GEO pilot deliver in 2026, and how is it accepted?',
    seoTitle: 'A 90-day GEO pilot in 2026: deliverables and acceptance',
    description:
      'A week-by-week 90-day GEO pilot plan: baseline, technical checklist, content, third-party sources and a re-test at quarter end. Acceptance covers deliverables and metrics.',
    answer:
      'A 90-day GEO pilot runs in three parts: weeks 1 to 2 set the baseline; weeks 3 to 12 plan, write content and build third-party sources, with a re-test on the same questions at the end of week 12; week 13 wraps up and hands over. Acceptance has two parts: deliverables checked against a list, and metrics compared with the baseline and reported honestly, with no promise that AI will recommend you.',
    body: `## What the pilot is for: proving the direction in 90 days

The pilot answers one question: if we follow this method, does your brand appear more often, and get cited more accurately, when buyers ask AI? Ninety days is enough for one round of "measure the baseline, fix the material, build sources, re-test", and gives one full comparison with the baseline. It is not a full programme and does not replace long-term accumulation.

What follows is a typical schedule. The actual plan depends on the state of your site, the number of product lines and your target markets, and is set during planning.

## Week-by-week timeline and deliverables

| Week | What happens | Deliverables |
|---|---|---|
| 1 to 2 | **Baseline and diagnosis**: test a fixed question set on ChatGPT, Perplexity and Gemini; check the site’s technical foundation (AI crawler access, server-rendered text, structured data, entity details); take stock of material that can be made public | Baseline report with raw answers per platform, technical checklist, a question set you have confirmed (50–100 questions) |
| 3 to 4 | **Planning**: map buyer question clusters, pick priority product lines, plan content and third-party sources | The GEO strategy we have agreed, content and source plan with a schedule |
| 5 to 8 | **Website and social media content**: publish content AI can cite on your website, run overseas social media, align company details across platforms, all following the strategy | Published content, a posting log, a record of aligned entity details |
| 9 to 12 | **Third-party sources and iteration**: build verifiable public sources in journals, trade media and directories; re-test with the same questions at the end of week 12 | Third-party source register (URL, date, question cluster), quarterly re-test report |
| 13 | **Wrap-up and handover**: consolidate 90 days of data, hand over assets, recommend next steps | 90-day report, asset handover list, next-step recommendations |

Who fixes the site’s technical problems needs to be stated at kick-off. Website builds and technical SEO are not part of the GEO service. We give you an itemised list for your own team to work through, or you can commission us separately.

## Acceptance, part one: deliverables (checked against a list)

Deliverable acceptance asks "does it exist, and can it be checked", not "how does it feel".

| Deliverable | Acceptance standard |
|---|---|
| Baseline report | Contains the question list, raw answers per platform, the date asked and cited sources, so you can check it yourself |
| Question set | Confirmed by you; wording unchanged for the 90 days |
| Technical checklist | Each item marked pass or fail, with the reason |
| Pages and articles | Published and publicly reachable; English reviewed, technical parameters confirmed by your engineers |
| Third-party source register | Each entry has a URL, a publication date and the question cluster it serves |
| Quarterly re-test report | Same question set, same definitions, raw answers kept |
| Asset handover list | Contents described in [who owns the website, content, data and accounts](/insights/chingeo-asset-ownership) |

## Acceptance, part two: metrics (compared with the baseline, no guaranteed values)

Metrics show direction. The definitions are in [how to measure GEO results](/insights/how-to-measure-geo-results):

- **Mention rate, recommendation rate and position**: in the priority question clusters, are they higher than the baseline?
- **Citation rate and new sources**: the share of answers citing your site, and how many new third-party sources have been indexed.
- **AI referral visits and enquiries**: visits and enquiries from AI assistants, with the source confirmed through form answers and sales follow-up.

Three rules apply:

1. **Write the judgement criteria down at kick-off**, for example "mention rate in the priority clusters is above the baseline", with the exact thresholds agreed in the plan.
2. **No guaranteed values, and no promise that AI will recommend you.** Answers are generated by the platform and change with time and region.
3. **Metrics that did not improve are reported too**, with the likely reasons and the next step. Indexing and citation take time, and within 90 days you may only see a change of direction.

## What you need to provide

GEO runs on your real material, and the more fully you take part, the more reliable the result.

1. **Name a contact person**, and agree a regular rhythm for check-ins at kick-off.
2. **Have your engineers confirm technical content**: parameters, tolerances, materials and applications. Wrong technical content will not be trusted by AI and damages credibility.
3. **Supply verifiable material**: certificates, test reports, patents and real engineering cases.
4. **Confirm in writing which customer details may be made public.** Cases without permission are not written.
5. **Authorise accounts**: Search Console, GA4, Bing Webmaster Tools, the domain and hosting accounts, registered under your company.
6. **Give website edit access**, or name a technical contact who can work through the checklist.

## After the 90 days

At the end you hold a baseline, one re-test to compare with it, a set of published content and third-party sources, and every asset. Whether to continue, extend to more product lines or markets, or stop and maintain it yourself is your decision.

To see your baseline first, [apply for a free audit](/audit). Our [export GEO service](/services/geo) is delivered on this process. For how to evaluate any GEO provider, see [8 questions to ask](/insights/geo-agency-selection), and for the concept, the glossary entry on [GEO](/glossary/geo).

## Sources

- [Google: Do you need an SEO?](https://developers.google.com/search/docs/fundamentals/do-i-need-seo): states that no one can guarantee a #1 ranking on Google
- [Search Console Help: reporting for AI features](https://support.google.com/webmasters/answer/16984139): how impressions of links to your site in AI Overviews and AI Mode are counted
- [Bing Webmaster Tools Help: AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c): how citations of your site in Bing and Copilot are reported`,
    faqs: [
      {
        q: 'Why is the pilot 90 days?',
        a: 'Ninety days is one quarter: enough for one round of baseline, material fixes and source building, and one re-test with the same questions. AI answers fluctuate, so one comparison shows direction only; a trend takes re-tests over several quarters.',
      },
      {
        q: 'Can you guarantee ChatGPT will recommend us within 90 days?',
        a: 'No. Answers are generated by the platform and change with time, region and account, so nobody can guarantee it. Acceptance looks at whether the deliverables are complete and at the real metrics compared with the baseline.',
      },
      {
        q: 'How is the pilot priced?',
        a: 'We do not show prices on the website. The cost depends on the number of product lines, target markets and your starting point. Run an audit first, then discuss it against the deliverables list at a diagnosis call.',
      },
      {
        q: 'Can the pilot go ahead if our website has technical problems?',
        a: 'Yes, but the technical foundation has to be fixed first. Website builds and technical SEO are not part of the GEO service: we give you an itemised list for your own team, or you can commission us separately.',
      },
    ],
  },
};
