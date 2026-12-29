/**
 * /geo-pricing 「GEO 优化多少钱」落地页的内容：页面、Markdown 版、llms.txt 与 FAQPage 结构化数据共用。
 * 目标词：GEO 优化多少钱 / GEO 优化价格 / GEO 服务收费 / geo 优化多久见效（商业调查类，网站上不写金额）。
 * 写作约束：不写价格、不写预算区间、不承诺效果；只解释费用构成、合作方式与验收方式。
 * 相关页面：/services/geo、/geo-providers、/insights/geo-90-day-pilot、/insights/how-to-measure-geo-results、/audit。
 */
import type { Bi } from '../lib/i18n';

export interface PricingPageContent {
  seo: { title: Bi; description: Bi };
  h1: Bi;
  intro: Bi;
  /** 正文（Markdown 子集，站内链接写相对路径） */
  guide: Bi;
  faqs: { q: Bi; a: Bi }[];
}

export const PRICING_PAGE: PricingPageContent = {
  seo: {
    title: {
      zh: 'GEO 优化多少钱？费用构成与合作方式',
      en: 'How much does GEO optimization cost?',
    },
    description: {
      zh: 'GEO 优化多少钱没有统一报价：费用取决于目标市场、产品线与官网现状。本文说明两种合作方式、费用构成、钱该花在哪、不该花在哪，以及怎么验收；网站上不标价。',
      en: 'GEO has no fixed quote: cost depends on target markets, product lines and site readiness. Here is how the two payment models work and where budget helps most.',
    },
  },
  h1: {
    zh: 'GEO 优化多少钱？费用构成与合作方式',
    en: 'How much does GEO optimization cost?',
  },
  intro: {
    zh: '「GEO 优化多少钱」没有统一答案。我们不公开价格，但可以把费用由什么决定、钱花在哪里、怎么验收讲清楚，方便你判断一份报价是否合理。',
    en: 'There is no single answer to "how much does GEO cost". We do not publish prices, but we can explain what drives the cost, where the budget goes and how acceptance works, so you can judge whether a quote is reasonable.',
  },
  guide: {
    zh: `## GEO 服务包含什么

GEO 服务做三方面的信源建设，再用固定问题集复测：

| 项目 | 做什么 | 数量与频率 |
|---|---|---|
| 官网信源 | 在你的官网上发布 AI 能读、能引用的内容 | 按双方确认的 GEO 策略执行 |
| 社媒信源 | 运营海外社媒账号，发布产品、认证与案例内容 | 按双方确认的 GEO 策略执行 |
| 期刊信源 | 在期刊类来源上建立可以查到出处的公开内容 | 按双方确认的 GEO 策略执行 |
| 问题集 | 服务开始时与你一起定下买家会问 AI 的问题 | 50–100 个，之后措辞不变 |
| 复测 | 用同一组问题再问一遍，与开始时的基线对比 | 每个季度 1 次 |

- **为什么不写每月固定几篇**：每家企业缺的信源不同，做多少、先做哪一项，由我们和你一起商量 GEO 策略时定下来，再按策略执行；
- **合作周期**：最短一个季度，因为一个季度才有一次完整的复测对比；
- **不包含**：外贸独立站建设、谷歌 SEO 和 AI 客服。这三项是单独的服务，需要时另外约定范围，见[服务列表](/services)。

## 为什么网站上不标价

每家企业的目标市场、产品线、官网现状与可公开资料量都不一样。先做诊断、再给范围和报价，比先报一个数字、后面不断追加更清楚。网站上不写金额，也不写预算区间；需要时在诊断会后按方案给出。

## 费用由什么决定

- **目标市场数量与语言**：一个市场还是多国多语言；
- **产品线数量**：需要建多少个可被引用的产品页与参数表；
- **官网现状**：页面能否被 AI 读取、有没有结构化数据、参数是否只放在 PDF 里；
- **可公开资料量**：认证、检测报告、专利与工程案例是否齐全；
- **第三方来源建设**：行业目录、协会、展会名录、认证机构数据库与媒体的工作量；
- **监测与报告深度**：固定问题集的规模、平台数量与复测频率；
- **是否需要同步改官网**：建站、技术修复与谷歌 SEO 不含在 GEO 服务里，需要时另外约定范围。

## 两种合作方式

1. **按服务周期与交付内容付费**：约定周期、交付物与验收方式，按阶段推进；
2. **按官网有效线索付费**：线索按全站统计，什么算有效线索在合作开始前约定。

无论选哪种，KPI 都由双方一起商定，每个季度用同一组问题复测一次并汇报。按线索付费不代表保证线索数量。合同里要写清的交付、验收、资产归属与退出方式，见[GEO 服务合同要写清什么](/insights/geo-service-contract)。

## 钱应该花在哪

- 把能查到出处的资料整理成 AI 能直接引用的页面与表格；
- 修官网的可读性问题（服务端渲染、结构化数据、参数不要只放在图片里）；
- 建设可公开核对的第三方来源，并登记网址与日期；
- 固定问题集的基线、季度复测与对比报告。

## 不该花的钱

- 买榜单、买链接、刷量、批量发布低质内容；
- 承诺「保证 AI 推荐」「保证排名第一」的服务；
- 无法核对的「内部资源」「平台关系」；
- 只给结论、不给原始回答与引用 URL 的报告。

## 多久见效与怎么验收

GEO 不承诺时间表。我们的节奏是：先做基线测评，按商定的 GEO 策略执行，每个季度用同一组问题复测一次并做阶段复盘。验收看的是约定的动作有没有完成、复测数据有没有变化，而不是某个排名承诺。

验收时可以让服务商提供：交付物清单、各平台的原始回答与引用 URL、第三方来源登记表（网址与日期）、复测对比报告。少一项，就无法核对。

## 下一步

可以先申请[免费的 AI 可见性测评](/audit)看基线，再决定预算怎么花；周期与交付物见[90 天 GEO 试点交付什么](/insights/geo-90-day-pilot)，指标定义见[GEO 效果怎么衡量](/insights/how-to-measure-geo-results)，选型标准见[GEO 服务商怎么选](/geo-providers)。`,
    en: `## What the GEO service includes

The GEO service builds three kinds of sources, then re-tests with a fixed question set:

| Item | What we do | Volume and frequency |
|---|---|---|
| Website sources | Publish content on your website that AI can read and cite | As set in the GEO strategy we agree |
| Social media sources | Run overseas social media accounts with product, certification and case content | As set in the GEO strategy we agree |
| Journal sources | Build public content in journals and periodicals that can be traced to its source | As set in the GEO strategy we agree |
| Question set | Agree with you, at the start, the questions buyers ask AI | 50–100 questions, wording then unchanged |
| Re-test | Ask the same questions again and compare with the starting baseline | Once a quarter |

- **Why there is no fixed monthly article count**: every company lacks different sources. How much to do, and what comes first, is decided when we work out the GEO strategy with you, and we then follow it;
- **Minimum term**: one quarter, because one quarter gives one full re-test comparison;
- **Not included**: building an export website, Google SEO and AI customer service. These are separate services with their own scope; see [services](/services).

## Why prices are not published

Every company has different target markets, product lines, website readiness and publishable material. A diagnosis first, then a scope and quote, is clearer than naming a number up front and adding to it later. This site publishes no amounts and no budget ranges; a tailored quote follows the diagnosis call.

## What drives the cost

- **Number of target markets and languages**: one market or several countries and languages;
- **Number of product lines**: how many citable product pages and parameter tables are needed;
- **Current website**: whether pages can be read by AI, whether structured data exists, whether parameters live only in PDFs;
- **Publishable material**: whether certifications, test reports, patents and engineering cases are complete;
- **Third-party sources**: the work of building listings in industry directories, associations, trade-fair listings, certification databases and trade media;
- **Monitoring depth**: the size of the fixed question set, number of platforms and re-test frequency;
- **Whether the website needs work**: website builds, technical fixes and Google SEO are not part of the GEO service and are scoped separately when needed.

## Two ways to work together

1. **Pay for an agreed service period and deliverables**: the period, deliverables and acceptance method are agreed and delivered in stages;
2. **Pay per valid lead received by the website**: leads are counted across the whole site, and what counts as a valid lead is agreed before work starts.

Either way, KPIs are agreed together, and we re-test the same question set once a quarter and report the change. Paying per lead is not a guarantee of lead volume. What the contract should state about deliverables, acceptance, ownership and exit is covered in [what a GEO services contract should state](/insights/geo-service-contract).

## Where the budget should go

- Turning verifiable material into pages and tables AI can quote directly;
- Fixing website readability problems (server-side rendering, structured data, parameters not buried in images);
- Building public, checkable third-party sources and recording their URLs and dates;
- A baseline, quarterly re-tests and comparison reports on a fixed question set.

## Where the budget should not go

- Buying rankings, links or traffic, or mass-publishing low-quality content;
- Agencies that promise "guaranteed AI recommendations" or "guaranteed number one ranking";
- Unverifiable claims about "internal resources" or "platform relationships";
- Reports that give conclusions without raw answers and cited URLs.

## How long it takes and how acceptance works

GEO comes with no guaranteed timeline. Our rhythm is a baseline audit first, then work that follows the agreed GEO strategy, with a re-test on the same question set and a review once a quarter. Acceptance looks at whether the agreed work was completed and whether the re-test data moved, not at a ranking promise.

At acceptance, ask for: the deliverable list, the raw answers and cited URLs per platform, a third-party source register (URLs and dates), and re-test comparison reports. Without these, nothing can be checked.

## Next step

Apply for the [free AI visibility audit](/audit) to see the baseline, then decide where the budget should go. The schedule and deliverables are in [what a 90-day GEO pilot delivers](/insights/geo-90-day-pilot), the metrics in [how to measure GEO results](/insights/how-to-measure-geo-results), and the selection criteria in [how to choose a GEO agency](/geo-providers).`,
  },
  faqs: [
    {
      q: { zh: 'GEO 服务包含独立站、谷歌 SEO 和 AI 客服吗？', en: 'Does the GEO service include a website, Google SEO or AI customer service?' },
      a: {
        zh: '不包含。GEO 服务做官网、社媒、期刊三方面的信源建设，加上固定问题集的季度复测。外贸独立站、谷歌 SEO 和 AI 客服是单独的服务，需要时另外约定范围。',
        en: 'No. The GEO service covers website, social media and journal sources, plus a quarterly re-test on a fixed question set. Export websites, Google SEO and AI customer service are separate services, scoped on their own when needed.',
      },
    },
    {
      q: { zh: 'GEO 服务最短签多久？每月交付多少？', en: 'What is the minimum term, and how much is delivered each month?' },
      a: {
        zh: '最短一个季度。我们不按每月固定篇数交付：做哪些内容、做多少，由双方一起商定 GEO 策略后执行。固定的是问题集和复测：服务开始时定 50–100 个问题，每个季度用同一组问题复测一次。',
        en: 'The minimum term is one quarter. We do not deliver a fixed number of articles a month: what to produce, and how much, follows the GEO strategy we agree together. What is fixed is the measurement: 50–100 questions set at the start, re-tested once a quarter.',
      },
    },
    {
      q: { zh: 'GEO 优化大概多少钱？', en: 'Roughly how much does GEO optimization cost?' },
      a: {
        zh: '没有统一报价。费用取决于目标市场数量、产品线数量、官网现状、可公开资料量与第三方来源建设的工作量。我们不在网站上写金额，诊断会后按方案范围给出报价；具体范围、交付物与验收方式会写在方案里。',
        en: 'There is no standard quote. Cost depends on the number of target markets and product lines, the current website, how much verifiable material exists, and the work of building third-party sources. We do not publish amounts; a quote follows the diagnosis call based on the agreed scope, which is written into the plan together with deliverables and acceptance.',
      },
    },
    {
      q: { zh: '为什么有的服务商报价很低？', en: 'Why do some agencies quote much less?' },
      a: {
        zh: '低价通常意味着范围更小：可能只做内容发布，不做第三方来源与复测；或者用低价吸引签约后再追加。判断时看交付物清单与验收方式，而不是只看总价。',
        en: 'A low price usually means a smaller scope: content publishing only, without third-party sources or re-testing, or a low entry price followed by add-ons. Judge by the deliverable list and acceptance method, not the headline price.',
      },
    },
    {
      q: { zh: '可以按效果付费吗？', en: 'Can we pay for results?' },
      a: {
        zh: '可以选按官网有效线索付费的方式，线索按全站统计，什么算有效线索与 KPI 在合作前约定。但按线索付费不代表保证线索数量，我们也不承诺 AI 一定推荐或排名。',
        en: 'You can choose to pay per valid lead received by the website, counted across the whole site, with what counts as a valid lead and the KPIs agreed before work starts. Paying per lead is not a guarantee of lead volume, and we do not promise AI recommendations or rankings.',
      },
    },
    {
      q: { zh: 'GEO 多久能看到效果？', en: 'How long before we see results?' },
      a: {
        zh: '不承诺时间。我们先做基线测评，之后每个季度用同一组问题复测一次并复盘；观察指标包括品牌被提及的比例、排位、引用的来源，以及来自 AI 平台的访问与询盘。',
        en: 'We do not promise a timeline. We start with a baseline audit, then re-test with the same question set and review once a quarter. Metrics include how often the brand is mentioned, its position, the sources cited, and visits and enquiries from AI platforms.',
      },
    },
    {
      q: { zh: '预算有限，应该先做什么？', en: 'With a limited budget, what should we do first?' },
      a: {
        zh: '先修官网的可读性与结构化数据，再把认证、检测报告与产品参数整理成可公开核对的页面，这两步的成本最低、对 AI 是否引用影响最大；第三方来源与更大范围的监测可以放在第二阶段。',
        en: 'Fix website readability and structured data first, then turn certifications, test reports and product parameters into public, checkable pages. These two steps cost least and matter most to whether AI cites you; third-party sources and larger-scale monitoring can come in a second phase.',
      },
    },
  ],
};
