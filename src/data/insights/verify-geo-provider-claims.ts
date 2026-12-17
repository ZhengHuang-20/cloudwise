import type { Insight } from './types';

export const verifyGeoProviderClaims: Insight = {
  slug: 'verify-geo-provider-claims',
  topic: 'geo',
  author: 'chingeo',
  publishedAt: '2026-12-17',
  updatedAt: '2026-12-17',
  keywords: {
    zh: ['GEO 服务商 靠谱吗', '怎么核实 GEO 服务商案例', 'GEO 服务商 背调', 'GEO 公司 资质 查询', 'GEO 服务商 投诉'],
    en: ['how to verify a GEO agency', 'GEO agency due diligence', 'check GEO agency case studies', 'is this GEO agency legitimate'],
  },
  relatedServices: ['geo'],
  relatedTerms: ['term-ai-visibility', 'term-citation', 'term-entity'],
  relatedLessons: [],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: '怎么核验一家 GEO 服务商的案例、投诉和资质？',
    seoTitle: '怎么核验 GEO 服务商的案例、投诉和资质？',
    description:
      '把 GEO 服务商的案例、资质与口碑逐项变成可以自己查的证据：主体信息、案例客户、AI 回答记录、投诉与司法记录，各查什么、去哪查、查不到时怎么判断。',
    answer:
      '核验一家 GEO 服务商，分四层各自去查：主体是否真实存在，案例客户是否愿意出面确认，案例里的 AI 回答能否自己复现，有没有公开的投诉或司法记录。查不到不等于有问题，但“只给截图、不给来源”的材料不该作为签约依据。',
    body: `## 先分清：哪些说法能查，哪些只能听

服务商的介绍里有三类说法，核验方式不同：

| 类型 | 例子 | 能不能自己查 |
|---|---|---|
| 主体信息 | 公司全称、成立时间、经营范围、荣誉资质 | 能，有官方公示系统 |
| 案例与结果 | “某客户在 ChatGPT 里排到前三”“询盘增长” | 部分能：回答能自己复现，客户数据只能请客户确认 |
| 口碑与评价 | “客户都说好”“口碑很好” | 只能看公开渠道里有没有可追溯的记录 |

下面按这三类，列出每一项查什么、去哪查。没有一个渠道能单独证明服务商“靠谱”，目的是让夸大的说法露出来。

## 第一层：主体信息，十分钟能查完

| 查什么 | 去哪查 | 要注意 |
|---|---|---|
| 公司是否存在、成立时间、经营范围、股东、年报 | [国家企业信用信息公示系统](https://www.gsxt.gov.cn/) | 营业执照名称要和合同主体一致；成立很短不是问题，但“多年经验”要和成立时间对得上 |
| 官网是否备案 | [工信部 ICP 备案查询](https://beian.miit.gov.cn/) | 备案主体和服务商是否是同一家 |
| 官网域名多久了 | [Internet Archive](https://web.archive.org/) 查官网历史快照 | 快照能看出官网早先写的是什么业务，是否刚改名做 GEO |
| 自称的“高新技术企业” | [高新技术企业认定管理工作网](https://www.innocom.gov.cn/) 的公示名单 | 只认公示名单，不认证书照片 |
| 自称的专利、软件著作权、商标 | 国家知识产权局、中国版权保护中心的公开查询 | 看权利人是不是服务商本身，而不是关联公司 |

资质有两个常见的偏差：把关联公司或合作伙伴的资质写成自己的；把“参加过某活动”写成“获得某荣誉”。只要能在官方名单里按全称查到，就是真的；查不到，请对方给出官方链接。

## 第二层：案例，核验“能复现的”和“要客户确认的”

GEO 案例里有两类内容，要分开核验。

**能自己复现的：AI 回答。**

1. 让服务商给出案例里的原始提问、平台、提问日期，而不是一张截图；
2. 自己用同样的提问，在 ChatGPT、Perplexity、Gemini 里各问几次，看品牌是否出现；
3. 回答是动态的，今天问不到不等于造假，但服务商应能给出带日期的原始记录，并说明采样方式；
4. 对方只给“排名第一”之类的结论、不给提问，是警示信号。

**要客户确认的：询盘、流量与业务结果。**

- 请服务商安排你和案例客户直接沟通，问三件事：服务期多长、交付了什么、数据是不是客户自己后台导出的；
- 数据要写明来源系统（GA4、CRM、Search Console）、时间段和口径。没有基数的“增长 300%”无法判断；
- 案例客户不愿出面，可以理解，但对方应能解释原因，并给出替代材料，例如客户书面确认或脱敏后的后台截图。

## 第三层：投诉与司法记录，查公开的、别信“零投诉”

| 渠道 | 能看到什么 |
|---|---|
| [黑猫投诉](https://tousu.sina.com.cn/) | 消费者对该公司或品牌的公开投诉及回复 |
| [中国裁判文书网](https://wenshu.court.gov.cn/) | 公开的裁判文书，可按公司全称搜索 |
| [中国执行信息公开网](http://zxgk.court.gov.cn/) | 是否被列为失信被执行人 |
| 搜索引擎 + “公司全称 投诉 / 纠纷” | 论坛与社媒里的讨论，来源不统一，只能当线索 |

没有记录有两种可能：公司没有问题，或者记录没有被公开。所以这一层只能排除明显的风险，不能证明口碑好。

## 第四层：看它怎么对待你的核验

比材料更能说明问题的是对方的反应：

- 你提出要看原始回答、要联系案例客户、要把验收口径写进合同，对方是配合，还是回避；
- 对方的材料有没有写明“哪些是已核实、哪些是初步判断”。把假设写成事实的服务商，在交付报告里也会这样做。

## 我们自己怎么做

可以用这套方法核对我们：公司主体全称与统一社会信用代码写在[关于页](/about)，可以到公示系统自行核对。案例页标明数据范围，例如[爱康医疗案例](/cases/ak-medical)里的 Search Console 数据写明了时间段，并说明点击最多的是品牌词，不当作非品牌词排名；几个客户诊断案例标明是“初诊讨论稿，含待验证假设”。这些材料之外，我们没有核实过的说法不会写进网站，见[客户案例](/cases)。

选型时还可以对照[GEO 服务商怎么选](/insights/geo-agency-selection)的 8 个面谈问题、[合同要写清什么](/insights/geo-service-contract)，也可以先申请[免费测评](/audit)，看服务商拿什么材料来回答你的问题。`,
    faqs: [
      {
        q: '服务商不给案例客户的联系方式，是不是就不可信？',
        a: '不一定，客户可能有保密约定。但对方应给出替代材料，例如客户书面确认、带日期的原始提问记录或脱敏的后台数据；一样都给不出来，再谨慎。',
      },
      {
        q: '只看资质证书够吗？',
        a: '不够。证书照片无法核对，应到官方公示名单里按公司全称查；资质也不等于 GEO 做得好，还要核对案例与交付方式。',
      },
      {
        q: '案例里的 AI 回答我自己问不出来，是造假吗？',
        a: '不能直接下结论。AI 回答会随时间和采样变化。可以要求对方提供提问原文、日期与平台，多问几次；对方只给结论、不给提问，才是警示信号。',
      },
      {
        q: '网上查不到这家服务商的任何投诉，能说明它好吗？',
        a: '不能。没有公开记录只说明没有被公开的问题，不能证明口碑。要结合案例客户的直接确认和合同里的验收口径来判断。',
      },
    ],
  },
  en: {
    title: 'How to verify a GEO agency: case studies, complaints and credentials',
    seoTitle: 'How to verify a GEO agency',
    description:
      'Turn a GEO agency’s claims into evidence you can check yourself: company records, case-study clients, reproducible AI answers, complaints and court records, with where to look and what a missing record means.',
    answer:
      'Verify a GEO agency in four layers: whether the company exists, whether case-study clients will confirm the work, whether the AI answers in the cases can be reproduced by you, and whether public complaint or court records exist. Missing records prove nothing either way, but screenshots without sources should not be the basis for signing.',
    body: `## First separate what can be checked from what must be taken on trust

An agency's pitch contains three kinds of claims, and each is checked differently:

| Type | Example | Can you check it yourself? |
|---|---|---|
| Company facts | Legal name, founding date, business scope, awards and qualifications | Yes, through official registries |
| Cases and results | "A client was ranked in the top three in ChatGPT", "enquiries grew" | Partly: AI answers can be reproduced, client data needs the client's confirmation |
| Reputation | "Clients love us" | Only through public records that can be traced |

No single channel proves an agency is reliable. The aim is to make inflated claims visible.

## Layer one: company records, about ten minutes

| What to check | Where | Watch for |
|---|---|---|
| Existence, founding date, scope, shareholders, annual reports | [National Enterprise Credit Information Publicity System](https://www.gsxt.gov.cn/) (Chinese) | The registered name must match the contract party; a young company is fine, but "years of experience" must fit the founding date |
| Website filing | [MIIT ICP filing lookup](https://beian.miit.gov.cn/) | Is the filing holder the same company? |
| Age of the website | [Internet Archive](https://web.archive.org/) snapshots | Shows what the site said earlier, and whether it recently relabelled itself as GEO |
| "High-tech enterprise" status | The published list on [innocom.gov.cn](https://www.innocom.gov.cn/) | Trust the published list, not a photo of a certificate |
| Patents, software copyrights, trademarks | Public lookups at the national IP administration and copyright office | Is the holder the agency itself, or an affiliate? |

Two common distortions: presenting an affiliate's or partner's credentials as the agency's own, and turning "took part in an event" into "won an honour". If a credential can be found on the official list under the full legal name, it is real; if not, ask for the official link.

## Layer two: case studies, split into reproducible and client-confirmed

GEO cases contain two kinds of content, and they are verified differently.

**Reproducible: AI answers.**

1. Ask for the original prompt, platform and date, not a single screenshot;
2. Ask the same prompt yourself several times in ChatGPT, Perplexity and Gemini and see whether the brand appears;
3. Answers change, so not seeing it today is not proof of fakery, but the agency should hold dated raw records and explain its sampling;
4. A conclusion such as "ranked first" without the prompt is a warning sign.

**Client-confirmed: enquiries, traffic and business results.**

- Ask to speak to the client directly, covering three points: how long the engagement ran, what was delivered, and whether the data was exported from the client's own systems;
- Data should name its source system (GA4, CRM, Search Console), period and definition. "300% growth" without a base cannot be judged;
- If clients cannot be named, that can be reasonable, but the agency should explain why and offer substitutes such as written client confirmation or redacted dashboards.

## Layer three: complaints and court records, public ones only

| Channel | What it shows |
|---|---|
| [Black Cat Complaints](https://tousu.sina.com.cn/) | Public consumer complaints and responses |
| [China Judgments Online](https://wenshu.court.gov.cn/) | Published judgments, searchable by company name |
| [China Enforcement Information Disclosure](http://zxgk.court.gov.cn/) | Whether the company is listed as a dishonest judgment debtor |
| Search engine plus "company name complaint / dispute" | Forum and social discussion; leads only, not evidence |

An empty result means either no problem or no public record. This layer rules out obvious risk; it cannot prove a good reputation.

## Layer four: how the agency handles your checks

The reaction says more than the paperwork:

- When you ask for raw answers, a call with a case client, and acceptance criteria written into the contract, does the agency cooperate or deflect?
- Does its material separate verified facts from preliminary judgements? An agency that presents assumptions as facts will do the same in your delivery reports.

## How to check us

Our legal name and unified social credit code are on the [About page](/about) and can be checked in the registry. Case pages state their data scope: the [AK Medical case](/cases/ak-medical) gives the Search Console period and says the top query was the brand name, so it is not presented as a non-brand ranking, and the client diagnostic cases are labelled as first-pass discussion drafts with assumptions still to be tested. Claims we have not verified are not published; see [our cases](/cases).

For selection, also use the eight interview questions in [How to choose a GEO agency](/insights/geo-agency-selection), the [contract checklist](/insights/geo-service-contract), or request a [free audit](/audit) and see what evidence an agency brings to your own questions.`,
    faqs: [
      {
        q: 'Is an agency untrustworthy if it will not share case-study contacts?',
        a: 'Not necessarily; there may be confidentiality terms. But it should offer substitutes: written client confirmation, dated raw prompt records or redacted dashboards. If it can offer none, be more careful.',
      },
      {
        q: 'Are credential certificates enough?',
        a: 'No. A photo cannot be checked; look the company up on the official list by legal name. A credential also does not show GEO skill, so check cases and delivery methods too.',
      },
      {
        q: 'I cannot reproduce the AI answer in a case study. Is it fake?',
        a: 'Not necessarily. AI answers vary over time and by sample. Ask for the prompt, date and platform and repeat it several times; an agency that gives only a conclusion without the prompt is the warning sign.',
      },
      {
        q: 'No complaints show up online. Does that mean the agency is good?',
        a: 'No. It only means no problem has been made public. Combine it with direct confirmation from case clients and acceptance criteria in the contract.',
      },
    ],
  },
};
