import type { Bi } from '../lib/i18n';
import type { ServiceKey } from '../components/ui/serviceIdentity';

/**
 * 核心服务的说明（GEO、外贸独立站、谷歌 SEO、AI 客服）：服务页、服务详情页（/services/<slug>）、llms.txt 与 JSON-LD 共用。
 * GEO 包含社媒运营（不写平台名）；外贸独立站与谷歌 SEO 是一起规划、一起交付的，分成两页介绍（pairedWith 互相指向）。
 * 业务事实同时出现在 AI 顾问知识库（src/server/knowledge.ts）与课程数据里，改动时一并更新。站点不写任何价格。
 */

export interface Service {
  key: ServiceKey;
  /** 详情页地址 /services/<slug>，与课程页 /academy/<slug> 共用 */
  slug: string;
  code: 'A' | 'B' | 'C' | 'D';
  title: Bi;
  friction: Bi;
  oneLiner: Bi;
  desc: Bi;
  deliverables: Bi[];
  courseId: string;
  /** 同一项服务对应多门课程时，其余课程的字母 */
  extraCourseCodes?: Service['code'][];
  /** 与本项一起交付的服务（slug）：外贸独立站与谷歌 SEO 互相指向，详情页写明一起交付并互链 */
  pairedWith?: string;
  caseName: Bi;
  judgement: Bi;
  /** 详情页的 <title> 与 description（含核心搜索词） */
  seo: { title: Bi; description: Bi };
  /** 详情页的常见问题，同时输出为 FAQPage 结构化数据 */
  faqs: { q: Bi; a: Bi }[];
  /**
   * 可选：合作与付费方式。只写方式与口径，不写任何金额、区间或比例（站点不展示价格）。
   * 详情页单独成块，同时进入服务列表页、.md 页面与 llms-full.txt。
   */
  engagement?: Engagement;
  /** 可选：案例数据（来自客户后台截图），单独成块，也进入 .md 页面与 llms-full.txt。每个数字都要能在截图里核对 */
  proof?: Proof;
  /** 可选：详情页的完整说明（Markdown 子集，见 src/lib/markdown.ts，从 ## 开始），也进入 .md 页面与 llms-full.txt */
  guide?: Bi;
  /** 可选：没有客户数据时，首屏用一段标明「示例」的流程说明这项服务（不是真实记录） */
  example?: { title: Bi; steps: { time: string; text: Bi }[] };
}

export interface Proof {
  title: Bi;
  intro: Bi;
  period: Bi;
  stats: { value: string; label: Bi }[];
  milestonesTitle?: Bi;
  milestones?: { date: string; value: string }[];
  notes: Bi[];
  source: Bi;
  images?: { src: string; width: number; height: number; alt: Bi }[];
  caseHref: string;
  /** 一行出处（站点、数据来源、时间），服务页首屏的数据旁使用；必须与 source、period 一致 */
  short: Bi;
  /** 可选：PageSpeed Insights（Lighthouse）的实验室测试分数，单次测试 */
  pagespeed?: {
    title: Bi;
    columns: { mobile: Bi; desktop: Bi };
    rows: { label: Bi; mobile: string; desktop: string }[];
    note: Bi;
  };
}

export interface Engagement {
  /** 一句话概括，服务列表页的侧栏使用 */
  summary: Bi;
  title: Bi;
  intro: Bi;
  /** 可以任选其一的付费方式 */
  options: { title: Bi; desc: Bi }[];
  kpi: { title: Bi; desc: Bi };
  note: Bi;
}

/** 顺序即展示顺序：GEO 是差异点，排在最前；外贸独立站与谷歌 SEO 相邻（code 与课程字母保持不变） */
export const SERVICES: Service[] = [
  {
    key: 'geo',
    slug: 'geo',
    code: 'C',
    title: { zh: '出海 GEO 服务：让 AI 引用你的资料', en: 'GEO services for Chinese manufacturers and exporters' },
    friction: { zh: '不敢信', en: "Don't trust you" },
    oneLiner: {
      zh: '帮出海制造企业和外贸公司，把专利、认证与工程案例整理成 AI 能查证、愿意引用的公开资料，让海外买家问 ChatGPT、Gemini 或 Perplexity 时，更有机会找到你。',
      en: 'We help Chinese manufacturers and exporters turn patents, certifications and engineering cases into public material that AI can verify and cite, so overseas buyers are more likely to find you when they ask ChatGPT, Gemini or Perplexity.',
    },
    desc: {
      zh: '海外买家向 ChatGPT、Perplexity 或 Google AI 概览询问推荐供应商时，AI 会引用它能查到的公开资料。我们通过第三方学术索引、认证与评测机构、真实工程案例整理能查到出处的资料，并运营海外社媒账号，提高被引用的机会。我们无法保证 AI 一定推荐你，所以服务开始时定好一组问题，每个季度用同一组问题复测并汇报。',
      en: 'When overseas buyers ask ChatGPT, Perplexity or Google AI Overviews to recommend suppliers, the AI cites public material it can find. We gather checkable material from third-party academic indexes, certification and testing bodies, and real engineering cases, and run your overseas social media accounts, which raises the chance of being cited. We cannot guarantee that AI will recommend you, so we fix a question set at the start, re-test with it once a quarter and report back.',
    },
    deliverables: [
      { zh: '整理海外决策者会问 AI 的问题（买家问题清单）', en: 'Map the questions overseas decision-makers ask AI' },
      { zh: '全年技术资料与第三方资料规划', en: 'Annual technical content and third-party endorsement plan' },
      { zh: '期刊信源：在期刊、行业媒体与评测报告中建立可被引用的公开来源', en: 'Journal sources: citable public sources in journals, trade media and test reports' },
      { zh: '社媒信源：运营海外社媒账号，在海外社交媒体上持续发布产品、认证与案例内容', en: 'Social media sources: regular posts of product, certification and case content on overseas social media' },
      { zh: '服务开始时定 50–100 个买家问题，每个季度用同一组问题复测一次，并与基线和竞品对比', en: 'A set of 50–100 buyer questions fixed at the start, re-tested once a quarter and compared with the baseline and competitors' },
    ],
    courseId: 'C',
    seo: {
      title: { zh: '出海 GEO 服务商：面向制造企业的外贸 GEO 优化服务', en: 'GEO agency for Chinese manufacturers and exporters' },
      description: { zh: '面向中国制造企业与外贸公司的 GEO 服务：把专利、认证与工程案例整理成 AI 能查证、愿意引用的公开资料，提高海外买家问 AI 时你被推荐的机会，并每季度复测。', en: 'GEO for Chinese exporters: we turn patents, certifications and cases into material AI can verify and cite, so buyers find you when they ask ChatGPT or Gemini.' },
    },
    faqs: [
      {
        q: { zh: 'GEO 能保证 AI 一定推荐我们吗？', en: 'Can GEO guarantee that AI will recommend us?' },
        a: { zh: '不能。AI 的回答取决于它能查到的公开来源，任何人都无法保证结果。我们能做的是积累能查到出处的资料、提高被引用的机会，并每个季度用同一组问题在主流 AI 平台复测，把变化如实汇报给你。如果希望费用和效果挂钩，可以选择按线索付费，KPI 也由双方商定。', en: 'No. AI answers depend on the public sources it can find, and nobody can guarantee the outcome. What we do is build a verifiable evidence chain that raises the chance of being cited, then re-test every quarter with the same question set on the major AI platforms and report the changes honestly. If you want the fee tied to results, you can choose to pay per lead, and the KPIs are agreed between us.' },
      },
      {
        q: { zh: 'GEO 优化有用吗？哪些企业值得做？', en: 'Does GEO actually work, and which companies should do it?' },
        a: { zh: '对面向海外 B2B 买家、又有可公开核对资料（认证、检测报告、参数、工程案例）的企业，GEO 能提高被 AI 找到和引用的机会；有没有用，要先做基线、再定期用同一组问题复测来判断（我们每个季度复测一次），而不是凭感觉。没有可核对的资料、官网无法修改或只想做一次性投放的，建议先做别的，见本页「什么情况下不建议做 GEO」。', en: 'For companies that sell to overseas B2B buyers and have publishable, checkable material (certifications, test reports, parameters, engineering cases), GEO raises the chance of being found and cited by AI. Whether it works for you is judged by setting a baseline and re-testing the same questions regularly (we do it once a quarter), not by feel. If you have no checkable material, cannot change your website or only want a one-off campaign, start with something else; see "When we do not recommend GEO" on this page.' },
      },
      {
        q: { zh: 'GEO 可以按线索付费吗？', en: 'Can we pay for GEO per lead?' },
        a: { zh: '可以。GEO 有两种付费方式，任选其一：按服务周期和交付内容付费，或按官网收到的有效线索付费。按线索付费时，线索按全站统计，什么算有效线索在合作开始前双方约定。无论选哪种，KPI 都由双方商定，每个季度复测汇报。按线索付费不代表保证线索数量。', en: 'Yes. GEO can be paid for in either of two ways: for an agreed service period and deliverables, or per valid lead received by your website. With pay per lead, leads are counted across the whole site, and what counts as a valid lead is agreed before the work starts. Either way, the KPIs are agreed between us and re-tested every quarter. Paying per lead is not a guarantee of a number of leads.' },
      },
      {
        q: { zh: '做 GEO 需要企业提供哪些资料？', en: 'What material does a company need to provide for GEO?' },
        a: { zh: '可以被第三方查证的资料：专利、认证与检测报告、产品参数与公差、真实的工程案例和客户应用。我们把它们整理成结构清楚、带出处的公开内容，并在行业媒体、评测与目录等第三方来源建立引用。', en: 'Material a third party can verify: patents, certifications and test reports, product parameters and tolerances, and real engineering cases and customer applications. We organise it into well-structured public content with sources, and build citations in third-party places such as trade media, reviews and directories.' },
      },
      {
        q: { zh: 'GEO 的效果怎么衡量？', en: 'How are GEO results measured?' },
        a: { zh: '用固定的买家问题集，定期在 ChatGPT、Perplexity、Gemini 等平台提问，统计品牌被提及的比例、排位与引用的来源，并与竞品对比；同时看来自 AI 平台的引荐访问与询盘。', en: 'With a fixed set of buyer questions asked regularly on ChatGPT, Perplexity, Gemini and other platforms, we track how often the brand is mentioned, where it ranks and which sources are cited, compared with competitors. Referral visits and enquiries from AI platforms are tracked too.' },
      },
      {
        q: { zh: 'GEO 服务怎么收费？', en: 'How much does GEO cost?' },
        a: { zh: '网站不公开价格，具体范围与报价在诊断会后按方案给出。合作方式有两种：按服务周期与交付内容付费，或按官网收到的有效线索付费；KPI 由双方一起商定。按线索付费不代表保证线索数量。费用通常取决于目标市场数量、产品线数量、可公开核对的资料量，以及是否需要同步改官网；详细说明见[GEO 优化多少钱](/geo-pricing)。', en: 'Prices are not published on this site; scope and a tailored quote follow the diagnosis call. There are two models: paying for an agreed service period and deliverables, or paying per valid lead received by your website, with KPIs agreed together. Paying per lead is not a guarantee of lead volume. The quote typically depends on the number of target markets and product lines, how much verifiable material you can publish, and whether the website needs work at the same time; more detail is in [how much GEO costs](/geo-pricing).' },
      },
      {
        q: { zh: 'GEO 服务商怎么选？', en: 'How do I choose a GEO agency?' },
        a: { zh: '按六个可以核对的问题判断：它是否愿意把方法论与验收方式写清楚；它要的证据是不是企业能公开核对的专利、认证与案例；它是否承诺 AI 一定推荐或保证排名；内容、数据与账号归谁；能否先给出可复测的基线；有没有可公开核对的第三方来源。我们自己的回答见[GEO 服务商怎么选](/geo-providers)。', en: 'Ask six checkable questions: will it write down its method and acceptance criteria; is the evidence it wants something you can publish and verify (patents, certifications, cases); does it promise that AI will recommend you or that you will rank; who owns the content, data and accounts; can it give you a baseline you can re-test; and does it have third-party sources you can check. Our own answers are in [how to choose a GEO agency](/geo-providers).' },
      },
    ],
    engagement: {
      summary: { zh: '可以按线索付费，KPI 双方商定', en: 'Pay per lead if you prefer, with KPIs agreed together' },
      title: { zh: '可以按线索付费，KPI 一起商定', en: 'Pay per lead if you prefer, and agree the KPIs together' },
      intro: {
        zh: '签约前，你可以在下面两种付费方式中选一种。无论选哪种，衡量效果的 KPI 都由双方根据你的行业和目标市场一起商定。',
        en: 'Before signing, you choose one of the two payment models below. Whichever you choose, the KPIs used to judge results are agreed between us based on your industry and target markets.',
      },
      options: [
        {
          title: { zh: '按服务付费', en: 'Pay for the service' },
          desc: {
            zh: '按约定的服务周期和交付内容付费，交付标准与六步闭环见本页。',
            en: 'Pay for an agreed service period and set of deliverables. The deliverables and the six-step loop are on this page.',
          },
        },
        {
          title: { zh: '按线索付费', en: 'Pay per lead' },
          desc: {
            zh: '按官网收到的有效线索计费，线索按全站统计，不只算来自 AI 平台的。很多买家看完 AI 的回答后会直接搜索品牌名或输入网址进站，这类访问通常带不上来源信息，只按 AI 渠道统计会漏算。什么算有效线索，在合作开始前双方约定。',
            en: 'You pay for valid leads received by your website, counted across the whole site rather than only those from AI platforms. Many buyers read an AI answer and then search your brand name or type your address, and these visits usually carry no source information, so counting only the AI channel would miss them. What counts as a valid lead is agreed before the work starts.',
          },
        },
      ],
      kpi: {
        title: { zh: 'KPI 怎么商定', en: 'How the KPIs are agreed' },
        desc: {
          zh: '先用 AI 可见性测评做出基线，再一起选定要看的指标，例如品牌在 AI 回答里被提及的比例与排位、AI 对品牌信息回答的准确率、来自 AI 平台的访问、官网线索数量。之后每个季度用同一组问题复测一次，按约定的指标汇报，没有达到的也如实写。',
          en: 'We first set a baseline with the AI visibility audit, then choose the metrics together, for example how often and how high the brand is mentioned in AI answers, how accurately AI answers questions about the brand, visits from AI platforms, and website leads. After that we re-test once a quarter with the same question set and report against the agreed metrics, including any that fall short.',
        },
      },
      note: {
        zh: '两种方式都不代表保证 AI 推荐或保证线索数量。网站不公开价格，具体方案在诊断会后给出。',
        en: 'Neither model is a guarantee of AI recommendations or of a number of leads. Prices are not published on this site; a tailored plan follows the diagnosis call.',
      },
    },
    caseName: {
      zh: '爱康医疗：新建海外官网近 3 个月 272 次 Google 搜索点击',
      en: 'Aikang Medical: 272 Google Search clicks to the new overseas site in 3 months',
    },
    judgement: {
      zh: '没有出处的说法，AI 不会引用，采购方也不会采信。',
      en: 'A claim without a source will not be cited by AI, and buyers will not trust it either.',
    },
    guide: {
      zh: `## GEO 服务是什么

GEO（Generative Engine Optimization，生成式引擎优化）是让海外买家问 AI 时，你的品牌能被找到、被准确描述、被列为来源的工作。国内也常把它叫作 AI 搜索优化、大模型搜索优化或 AI 推荐优化，英文里还有 AI SEO、LLM optimization 等说法，指的是同一件事。它覆盖海外买家常用的 ChatGPT、Perplexity、Gemini、Google AI 概览与 Microsoft Copilot，各平台从哪里找资料、要放行哪个爬虫，见 [AI 平台优化](/ai-platforms)；概念与 AEO 的区别见术语 [GEO](/glossary/geo) 与 [AEO](/glossary/aeo)。

## 适合谁

- 产品面向海外 B2B 买家的中国制造企业：工业设备、零部件、材料、新能源、医疗器械、电子制造等；
- 替合作工厂做出口的贸易型外贸公司：以外贸公司自己的主体做官网与 AI 可见性，产品资料来自合作工厂；
- 有可以公开、可以被核对的资料：认证与检测报告、专利、参数与公差、工程案例；资料由合作工厂持有时，写明持有人，经工厂同意后再公开；
- 愿意让工程师（或合作工厂的技术人员）参与审核技术内容。GEO 靠真实资料，资料越扎实，被引用的机会越大。

如果产品还没有任何海外认证或案例，建议先补资料，再做 GEO；否则 AI 没有可以引用的东西。外贸公司品类多、工厂多时，建议先选 1～3 个主力品类做深，不用同一模板铺满所有产品页，见[定制化 GEO / SEO 和批量发稿有什么区别](/insights/custom-vs-bulk-geo-seo)。

## 服务区域

我们服务中国的出海制造企业和 B2B 贸易公司，帮它们让海外买家在 Google 和海外 AI 里找到；不做豆包、DeepSeek 等中国境内 AI 平台的优化。

总部在深圳罗湖，珠三角与全国各地的制造企业、外贸公司都可以线上合作；深圳本地的说明见[深圳 GEO 优化公司](/geo/shenzhen)。

## GEO 服务的周期与验收

GEO 不是一次性交付。典型节奏是：第 1 周做基线测评、确认问题清单；第 2–4 周把官网与可公开的资料改成 AI 能读、能引用的形式；第 5–8 周建设第三方来源、统一各处的公司信息；每个季度末用同一组问题复测一次，汇报变化并做阶段复盘。合作周期最短一个季度。验收看的是「约定的动作有没有完成、复测数据有没有变化」，不是承诺某个排名。完整排期见[90 天 GEO 试点交付什么](/insights/geo-90-day-pilot)。

## 怎么判断一家 GEO 服务商是否靠谱

可以按六个可核对的问题判断：

1. 它是否愿意把方法论与验收方式写清楚；
2. 它要的证据是不是企业能公开核对的专利、认证与案例，而不是「内部资源」「平台合作」这类无法验证的说法；
3. 它是否承诺 AI 一定推荐、或保证排名；
4. 内容、数据与账号归谁；
5. 它能否先给出可复测的基线；
6. 它有没有可公开核对的第三方来源。

我们对这六个问题的回答见[GEO 服务商怎么选](/geo-providers)，更完整的选型问题清单与公开信息对比方法见[2026 年及以后，B2B 出海企业 GEO 服务商怎么选](/insights/geo-agency-selection)，资产归属见[网站、内容、数据和账号归谁](/insights/chingeo-asset-ownership)。

## 我们怎么做：六步闭环

| 步骤 | 做什么 | 你能看到的结果 |
|---|---|---|
| 1. 诊断 | 用固定问题集在 ChatGPT、Perplexity、Gemini 上提问，检查官网能否被 AI 爬虫读取 | 基线报告，含各平台原始回答与引用来源 |
| 2. 建模 | 梳理采购、工程师、合规、分销商各自会问 AI 的问题 | 问题清单，经你确认后固定下来 |
| 3. 内容 | 把参数、认证、案例写成 AI 能直接引用的页面与技术文章 | 已发布的页面，参数为 HTML 表格，数字带出处 |
| 4. 第三方资料 | 在行业媒体、展会名录、认证机构数据库、协会目录建立可查证的第三方来源 | 第三方来源登记表（网址、日期、对应问题） |
| 5. 社媒与更正 | 运营海外社媒账号，统一各平台的公司信息，整理客户评价与工程案例，纠正错误信息 | 社媒发布记录与实体信息统一记录 |
| 6. 监测 | 每个季度用同一组问题复测一次，与基线和竞品对比 | 季度复测报告，没有改善的指标也如实写 |

完整的 90 天排期与验收方式见[90 天 GEO 试点交付什么](/insights/geo-90-day-pilot)，指标定义见[GEO 效果怎么衡量](/insights/how-to-measure-geo-results)。

## 按行业的技术实施方案

不同行业的买家问的问题、要核对的证据差别很大。行业方案页写清这类企业该准备什么证据、我们怎么做；对应的实操长文补充技术细节：

- [制造业出海 GEO](/solutions/manufacturing)：工厂能力、认证与交付证据
- [光伏出海 GEO](/solutions/solar-pv)：按国家的认证矩阵、并网文件与质保说明
- [储能出海 GEO](/solutions/energy-storage)：安全测试、运输合规与电池护照
- [医疗器械](/solutions/medical)与[环保市政工程](/solutions/environmental)：行业方案
- 其他行业方案：[智慧停车](/solutions/smart-parking)、[电子元器件](/solutions/electronic-components)、[轨道交通与机场设备](/solutions/rail-airport)
- 细分长文：[机械设备与机床](/insights/geo-industrial-machinery)、[汽车零部件](/insights/geo-auto-parts)、[PCB 与电子制造](/insights/geo-electronics-pcb)

## 和 SEO、独立站的关系

AI 联网回答时，常常先检索搜索引擎的结果，所以页面要先能被收录、被读懂。官网如果是只在浏览器里渲染的单页应用，或者参数都在 PDF 和图片里，要先修好这些，AI 才读得到内容。属于[外贸独立站](/services/website)或[谷歌 SEO](/services/seo)范围的工作不含在 GEO 服务里，需要时可以另外委托我们，或由你的技术团队按清单修；两者的区别见[GEO 和 SEO 有什么区别](/insights/geo-vs-seo)。

## 什么情况下不建议做 GEO

- **没有可公开、可核对的资料**：没有认证、检测报告或真实案例，先补资料；否则 AI 没有可引用的内容，做的事也很难验收；
- **期待「保证被 AI 推荐」「保证排名第一」**：任何服务商都做不到，遇到这种承诺建议直接跳过；
- **只想买外链、刷量或批量发低质内容**：这些做法对 GEO 无效还有风险，我们不做；
- **官网无法修改**（集团统一模板、没有技术权限）：先解决权限问题，否则只能做有限的站外工作；
- **预算只够做一次性投放**：GEO 是持续工作，这种情况建议先做 SEO 与官网基础。

## 我们不做什么

- 不承诺“保证 AI 推荐”或“保证排名第一”；
- 不刷量、不批量发布低质内容、不在问答平台冒充用户、不买卖链接；
- 不编造数据、案例或客户评价，没有授权的客户信息不公开；
- 账号用你的企业主体注册，内容与数据归你，见[网站、内容、数据和账号归谁](/insights/chingeo-asset-ownership)。

想先看看现状，[申请一次免费的 AI 可见性测评](/audit)；怎么评估任何一家服务商，见[GEO 服务商怎么选](/insights/geo-agency-selection)。`,
      en: `## What GEO services are

GEO (Generative Engine Optimization) is the work of making sure that when overseas buyers ask AI, your brand can be found, described accurately and listed as a source. It also goes by AI SEO, AI search optimization and LLM optimization; they all mean the same thing. It covers the platforms overseas buyers use: ChatGPT, Perplexity, Gemini, Google AI Overviews and Microsoft Copilot. For where each platform finds its material and which crawler to allow, see [AI platform optimization](/ai-platforms); for the concept and how it differs from AEO, see the glossary entries [GEO](/glossary/geo) and [AEO](/glossary/aeo).

## Who it is for

- Chinese manufacturers selling to overseas B2B buyers: industrial equipment, components, materials, new energy, medical devices, electronics manufacturing and similar;
- Export trading companies that sell for partner factories: the website and AI visibility are built under the trading company's own entity, with product material coming from the partner factories;
- Companies with material that can be published and checked: certifications and test reports, patents, parameters and tolerances, engineering cases; when a partner factory holds the material, name the holder and publish it with the factory's consent;
- Teams willing to have engineers (or the partner factories' technical staff) review technical content. GEO runs on real material, and the more solid it is, the better the chance of being cited.

If a product has no overseas certifications or cases yet, build that material first. Otherwise AI has nothing to cite. A trading company with many categories and factories should pick one to three main categories and go deep rather than apply one template to every product page; see [Custom vs bulk GEO and SEO](/insights/custom-vs-bulk-geo-seo).

## Service area

ChinGEO is a GEO agency in China, headquartered in Luohu, Shenzhen. Our clients are Chinese export manufacturers and B2B trading companies that want overseas buyers to find them on Google and in AI answers. We do not work on AI platforms in mainland China, such as Doubao and DeepSeek.

We work online with manufacturers and trading companies across the Pearl River Delta and the rest of China; the local page is [GEO agency in Shenzhen](/geo/shenzhen).

## How long a GEO engagement takes

GEO is not a one-off deliverable. A typical schedule: week 1 sets the baseline and confirms the question clusters; weeks 2–4 turn the website and publishable material into a form AI can read and cite; weeks 5–8 build third-party sources and align entity details; at the end of each quarter we re-test the same question set, report the change and review the work. The minimum term is one quarter. Acceptance looks at whether the agreed actions were completed and whether the re-test data moved, not at a promised ranking. The full schedule is in [what a 90-day GEO pilot delivers](/insights/geo-90-day-pilot).

## How to tell whether a GEO agency is credible

Six questions you can check:

1. Does it write down its method and acceptance criteria?
2. Is the evidence it wants something you can publish and verify — patents, certifications, cases — rather than unverifiable claims about internal resources or platform partnerships?
3. Does it promise that AI will recommend you, or guarantee rankings?
4. Who owns the content, data and accounts?
5. Can it give you a baseline you can re-test?
6. Does it have third-party sources you can check?

Our own answers are in [how to choose a GEO agency](/geo-providers); a fuller question list and a method for comparing public information are in [the in-depth guide](/insights/geo-agency-selection), and ownership is covered in [who owns the website, content, data and accounts](/insights/chingeo-asset-ownership).

## How we work: a six-step loop

| Step | What we do | What you see |
|---|---|---|
| 1. Diagnosis | Ask a fixed question set on ChatGPT, Perplexity and Gemini, and check whether AI crawlers can read your site | A baseline report with raw answers and cited sources per platform |
| 2. Modelling | Map the questions procurement, engineers, compliance and distributors each ask AI | A question cluster list, fixed once you confirm it |
| 3. Content | Turn parameters, certifications and cases into pages and technical articles AI can cite directly | Published pages with HTML parameter tables and sourced figures |
| 4. Sources | Build verifiable third-party sources in trade media, trade-fair listings, certification databases and association directories | A third-party source register (URL, date, question served) |
| 5. Reputation | Run your overseas social media accounts, align company details across platforms, gather customer reviews and engineering cases, correct wrong information | A posting log and a record of aligned entity details |
| 6. Monitoring | Re-test once a quarter with the same questions against the baseline and competitors | A quarterly re-test report, including metrics that did not improve |

The full 90-day schedule and acceptance method are in [what a 90-day GEO pilot delivers](/insights/geo-90-day-pilot), and the metrics in [how to measure GEO results](/insights/how-to-measure-geo-results).

## Implementation guides by industry

Buyers in different industries ask different questions and check different evidence. The industry plans set out what evidence companies should prepare and how we work; the linked articles add the technical detail:

- [GEO for manufacturers](/solutions/manufacturing): factory capability, certification and delivery evidence
- [GEO for solar exporters](/solutions/solar-pv): a certification matrix by country, grid files and warranty terms
- [GEO for energy storage](/solutions/energy-storage): safety tests, transport compliance and battery passports
- [Medical devices](/solutions/medical) and [environmental and municipal engineering](/solutions/environmental): industry plans
- Other industry plans: [smart parking](/solutions/smart-parking), [electronic components](/solutions/electronic-components) and [rail and airport equipment](/solutions/rail-airport)
- Detailed guides: [machinery and machine tools](/insights/geo-industrial-machinery), [auto parts](/insights/geo-auto-parts), [PCB and electronics manufacturing](/insights/geo-electronics-pcb)

## How it relates to SEO and your website

When AI answers with live search, it often retrieves search engine results first, so pages must be indexable and readable. If your site is a single-page app that only renders in the browser, or the parameters live in PDFs and images, that needs fixing first so that AI can read the content. Work that belongs to an [export website](/services/website) or [Google SEO](/services/seo) project is not part of the GEO service: you can commission it from us separately, or your own team can work through the checklist; the difference between the two is in [GEO vs SEO](/insights/geo-vs-seo).

## When we do not recommend GEO

- **No publishable, checkable material**: without certifications, test reports or real cases, build the material first — otherwise AI has nothing to cite and acceptance is hard to prove;
- **Expecting "guaranteed AI recommendations" or "guaranteed number one ranking"**: nobody can deliver this, and such promises are a reason to walk away;
- **Only wanting paid links, fake traffic or mass low-quality content**: ineffective and risky for GEO, and we do not do it;
- **A website that cannot be changed** (locked group template, no technical access): fix access first, or only limited off-site work is possible;
- **A budget that only covers a one-off campaign**: GEO is ongoing work; in that case start with SEO and website foundations.

## What we do not do

- No promise that AI will recommend you or that you will rank first;
- No fake traffic, no mass low-quality content, no posing as users on Q&A sites, no buying or selling links;
- No invented data, cases or reviews, and no customer details published without permission;
- Accounts are registered under your company, and the content and data are yours; see [who owns the website, content, data and accounts](/insights/chingeo-asset-ownership).

To see where you stand, [apply for a free AI visibility audit](/audit). To evaluate any provider, see [how to choose a GEO agency](/insights/geo-agency-selection).`,
    },
  },
  {
    key: 'site',
    slug: 'website',
    code: 'A',
    title: { zh: '外贸独立站建设：让海外买家看得懂、信得过', en: 'Export website development: a site buyers can read and trust' },
    friction: { zh: '看不懂', en: 'Hard to follow' },
    oneLiner: {
      zh: '按采购、技术、合规三种买家建英文官网，参数、认证与案例都能核对；与谷歌 SEO 一起交付。',
      en: 'An English website for procurement, technical and compliance readers, with specs, certifications and cases they can check. Delivered with Google SEO.',
    },
    desc: {
      zh: '很多企业的英文站是中文画册直译，海外工程师找不到公差、标准编号和可下载的资料，看完也不知道该不该联系你。我们按采购、技术、合规三种买家组织页面，把制造能力整理成参数与公差、国际标准编号和可下载的工程资料；正文直接写在页面 HTML 里，并内置结构化数据，Google 与不执行脚本的 AI 爬虫都能读到。官网既是买家的落脚点，也是 Google 与 AI 识别你的来源，所以它是谷歌 SEO 与 GEO 的基础。',
      en: "Many companies' English sites are literal translations of Chinese brochures: overseas engineers cannot find tolerances, standard numbers or downloadable material, and leave without knowing whether to get in touch. We organise pages for procurement, technical and compliance readers, and turn your manufacturing capability into parameters and tolerances, international standard numbers and downloadable engineering material. The text sits in the page HTML with built-in structured data, so Google and AI crawlers that do not run scripts can read it. The website is where buyers land and the source Google and AI use to recognise you, which makes it the foundation of Google SEO and GEO.",
    },
    deliverables: [
      { zh: '按采购、技术、合规三种买家分流的页面结构', en: 'Page structure routed by procurement, technical and compliance readers' },
      { zh: '参数与公差做成 HTML 表格，标准编号与工程资料可查、可下载', en: 'Parameters and tolerances as HTML tables, with standard numbers and engineering material to check and download' },
      { zh: '正文写在页面 HTML 里，不执行脚本的 AI 爬虫也能读到', en: 'Text in the page HTML, readable by AI crawlers that do not run scripts' },
      { zh: 'Schema.org 结构化数据，便于搜索引擎与 AI 读取', en: 'Schema.org structured data for search engines and AI to read' },
      { zh: 'Core Web Vitals 优化，目标：海外主要地区 LCP ≤ 1.8 秒', en: 'Core Web Vitals tuning, target: LCP ≤ 1.8 seconds in key overseas regions' },
      { zh: '访客行为与表单线索同步到企业自己的 CRM', en: 'Visitor behaviour and form leads synced to your own CRM' },
    ],
    courseId: 'A',
    pairedWith: 'seo',
    seo: {
      title: { zh: '外贸独立站建设：B2B 英文官网，买家与 AI 都能读懂', en: 'Export website development for Chinese B2B manufacturers' },
      description: {
        zh: '为外贸 B2B 企业建英文独立站：按采购、技术、合规三种买家组织页面，参数与认证可核对，内置结构化数据，与谷歌 SEO 一起规划、一起交付。',
        en: 'English B2B websites for exporters: pages for procurement, engineering and compliance readers, checkable specs and structured data, delivered with Google SEO.',
      },
    },
    proof: {
      title: { zh: '爱康医疗新建的海外官网', en: 'The new Aikang Medical overseas site' },
      intro: {
        zh: '爱康医疗（港股上市的骨科植入物企业）的国内官网英文内容是中文画册机翻，我们为其新建了英文海外官网 ak-medical-global.com。下面是该站首页在 Google PageSpeed Insights 里的测试分数。',
        en: 'Aikang Medical (a Hong Kong-listed orthopaedic implant maker) had a domestic site whose English content was machine-translated from a Chinese brochure, so we built a new English overseas site, ak-medical-global.com. Below are the home page scores from Google PageSpeed Insights.',
      },
      period: {
        zh: '测试日期：2026-11-24，手机端与桌面端各测一次（实验室测试）',
        en: 'Test date: 24 Nov 2026, one mobile and one desktop run (lab test)',
      },
      stats: [],
      pagespeed: {
        title: { zh: '官网首页的 PageSpeed Insights 测试（2026-11-24）', en: 'PageSpeed Insights test of the home page (24 Nov 2026)' },
        columns: { mobile: { zh: '手机端', en: 'Mobile' }, desktop: { zh: '桌面端', en: 'Desktop' } },
        rows: [
          { label: { zh: '性能', en: 'Performance' }, mobile: '100', desktop: '100' },
          { label: { zh: '无障碍', en: 'Accessibility' }, mobile: '100', desktop: '100' },
          { label: { zh: '最佳实践', en: 'Best practices' }, mobile: '96', desktop: '96' },
          { label: { zh: 'SEO', en: 'SEO' }, mobile: '100', desktop: '100' },
        ],
        note: {
          zh: '分数会随网络与测试时间波动，不代表真实访客的体验数据；我们会定期复测。',
          en: 'Scores vary with network and test time and are not field data from real visitors; we re-test regularly.',
        },
      },
      notes: [
        {
          zh: '这是一个客户站点的单次测试，不代表其他企业会得到同样结果。该站上线后的 Google 搜索数据（Search Console）见谷歌 SEO 服务页。',
          en: 'This is one test of one client site and does not mean other companies will get the same result. The site’s Google Search data (Search Console) is on the Google SEO service page.',
        },
      ],
      source: {
        zh: '来源：Google PageSpeed Insights（Lighthouse）对 www.ak-medical-global.com 首页的单次实验室测试截图，2026-11-24 手机端与桌面端各一次。',
        en: 'Source: screenshots of one mobile and one desktop lab test of the www.ak-medical-global.com home page with Google PageSpeed Insights (Lighthouse), 24 Nov 2026.',
      },
      caseHref: '/cases/ak-medical',
      short: {
        zh: '爱康医疗海外官网首页，2026-11-24 单次测试',
        en: 'Aikang Medical overseas site home page, one test, 24 Nov 2026',
      },
    },
    faqs: [
      {
        q: { zh: '独立站和阿里巴巴国际站等平台店铺有什么区别？', en: 'How is an independent export website different from a marketplace store such as Alibaba.com?' },
        a: { zh: '平台店铺借平台流量，规则由平台决定，客户数据也留在平台；独立站是企业自己的海外网站，访客与询盘数据归企业所有，也是 Google 和 AI 识别品牌实体的权威来源。两者可以并存，但独立站不能缺。', en: 'A marketplace store borrows the platform’s traffic: the platform sets the rules and keeps the customer data. An independent website is your own base overseas: visitor and enquiry data belong to you, and it is the authoritative source Google and AI use to recognise your brand. The two can coexist, but you cannot do without the website.' },
      },
      {
        q: { zh: '网站要写给谁看？', en: 'Who is an export website written for?' },
        a: { zh: '写给人，也让 Google 和 AI 读得懂。人是海外买家（采购、技术、合规负责人）。买家要能找到参数与资质，搜索引擎要能读懂页面结构，AI 要能引用可查证的事实。', en: 'It is written for people and must also be readable by Google and AI. The people are overseas buyers (procurement, technical and compliance leads). Buyers need to find specs and credentials, search engines need to understand the page structure, and AI needs verifiable facts it can cite.' },
      },
      {
        q: { zh: '网站上线后怎么验收？', en: 'How is the website accepted after launch?' },
        a: { zh: '按交付标准逐项验收：三种买家的页面结构、海外主要地区的 Core Web Vitals、Schema 结构化数据校验、表单线索进入企业自己的 CRM。上线后接入 Search Console 与访问、线索数据看板。', en: 'Item by item against the deliverables: page structure for the three readers, Core Web Vitals in key overseas regions, Schema validation, and form leads reaching your own CRM. After launch, Search Console and a visit and lead dashboard are connected.' },
      },
    ],
    caseName: {
      zh: '爱康医疗：新建英文海外官网，首页 PageSpeed Insights 测试手机端与桌面端性能均为 100（2026-11-24，单次实验室测试）',
      en: 'Aikang Medical: a new English overseas site whose home page scored 100 for performance on mobile and desktop in PageSpeed Insights (24 Nov 2026, single lab test)',
    },
    judgement: {
      zh: '工程师核对不了的参数，不会被当作依据。所以先把能核对的东西摆出来。',
      en: 'Parameters an engineer cannot verify will not be used as evidence. So publish what can be checked first.',
    },
  },
  {
    key: 'seo',
    slug: 'seo',
    code: 'B',
    title: { zh: '谷歌 SEO 优化：让海外买家在 Google 搜到你', en: 'Google SEO for exporters: get found by overseas buyers' },
    friction: { zh: '搜不到', en: "Can't find you" },
    oneLiner: {
      zh: '按买家的搜索意图建核心词库，一个词对应一个页面；与外贸独立站一起交付。',
      en: 'A keyword library built on buyer search intent, with one page per term. Delivered together with your export website.',
    },
    desc: {
      zh: '海外采购和工程师找供应商时，常会在 Google 搜产品名、参数和标准编号；搜不到你，他们就不会知道你。我们按信息型、对比型、采购型意图建立核心词库，一个词对应一个页面，把技术资料写成能回答这些搜索的内容；再从行业协会与专业媒体获得外部链接（不买卖链接），用 Search Console 与 GA4 跟踪排名、点击、询盘来源和流失的位置。页面先被 Google 收录、排得上，AI 联网回答时也更容易找到并引用它。',
      en: 'Overseas buyers and engineers looking for suppliers often search Google for product names, parameters and standard numbers; if they cannot find you, they will not know you exist. We build a core keyword library by informational, comparison and procurement intent, with one page per term, and write technical material that answers those searches. We earn links from industry associations and trade media (no paid links), and track rankings, clicks, enquiry sources and drop-off points in Search Console and GA4. Pages that Google indexes and ranks are also easier for AI to find and cite when it answers with live search.',
    },
    deliverables: [
      { zh: '按信息型、对比型、采购型意图建立核心采购词库，一个词对应一个页面', en: 'A core procurement keyword library by informational, comparison and procurement intent, one page per term' },
      { zh: '技术 SEO 缺陷清单与修复：收录、索引、内链与结构化数据', en: 'Technical SEO defect list and fixes: crawling, indexing, internal links and structured data' },
      { zh: '技术白皮书与工程规格主题内容', en: 'Technical white papers and engineering specification content' },
      { zh: '行业协会与专业媒体的外部链接（不买卖链接）', en: 'Links from industry associations and trade media (no paid links)' },
      { zh: '用 Search Console 与 GA4 追踪搜索表现、询盘来源与转化流失的位置', en: 'Search Console and GA4 tracking of search performance, enquiry sources and where conversions drop off' },
    ],
    courseId: 'B',
    pairedWith: 'website',
    seo: {
      title: { zh: '谷歌 SEO 优化：外贸 B2B 企业的 Google 搜索获客', en: 'Google SEO for Chinese B2B exporters' },
      description: {
        zh: '外贸 B2B 谷歌 SEO：按采购意图建词库、每个词单独做一页，做技术 SEO 与行业外链（不买卖链接），用 Search Console 跟踪排名与询盘来源，与独立站一起交付。',
        en: 'Google SEO for Chinese B2B exporters: an intent-based keyword library with one page per term, technical SEO, industry links and Search Console tracking.',
      },
    },
    proof: {
      title: { zh: '爱康医疗新建海外官网的 Google 搜索表现', en: 'Google Search performance of the new Aikang Medical overseas site' },
      intro: {
        zh: '我们为爱康医疗（港股上市的骨科植入物企业）新建了英文海外官网 ak-medical-global.com。下面是该站在 Google Search Console 里的真实数据。',
        en: 'We built a new English overseas site, ak-medical-global.com, for Aikang Medical (a Hong Kong-listed orthopaedic implant maker). Below is that site’s real data from Google Search Console.',
      },
      period: {
        zh: '统计区间：2026-08-15 至 2026-11-13（Search Console「近 3 个月」），搜索类型：网页（文本）',
        en: 'Period: 2026-08-15 to 2026-11-13 (Search Console, last 3 months), search type: web (text)',
      },
      stats: [
        { value: '272', label: { zh: 'Google 搜索总点击次数', en: 'Total clicks from Google Search' } },
        { value: '8,315', label: { zh: '总展示次数', en: 'Total impressions' } },
        { value: '3.3%', label: { zh: '平均点击率', en: 'Average click-through rate' } },
        { value: '8', label: { zh: '平均排名（所有查询的平均值）', en: 'Average position (across all queries)' } },
      ],
      milestonesTitle: { zh: 'Google「搜索影响力成就」：28 天内的点击次数达到', en: 'Google “search impact” achievements: clicks within 28 days reached' },
      milestones: [
        { date: '2026-09-17', value: '60' },
        { date: '2026-09-20', value: '70' },
        { date: '2026-09-30', value: '90' },
        { date: '2026-11-04', value: '100' },
      ],
      notes: [
        {
          zh: '需要说明：点击最多的两个查询是品牌词，“ak medical”（60 次点击、1,882 次展示）与“ak medical china”（12 次点击、126 次展示），所以这组数据主要说明品牌词在 Google 上能搜到官网，不代表非品牌的采购词都已排在前列。',
          en: 'A note on scope: the two queries with the most clicks are brand terms, “ak medical” (60 clicks, 1,882 impressions) and “ak medical china” (12 clicks, 126 impressions). So this data mainly shows that the brand can be found on Google, not that non-brand procurement terms already rank near the top.',
        },
        {
          zh: '这是一个客户站点、一个统计区间的数据，不代表其他企业会得到同样结果。我们会按你的站点与行业，用同样的算法定期复盘。',
          en: 'This is one client site over one period and does not mean other companies will get the same result. We review your own site and industry on the same basis at regular intervals.',
        },
      ],
      source: {
        zh: '来源：ak-medical-global.com 的 Google Search Console「效果」与「成就」页面截图。',
        en: 'Source: screenshots of the Google Search Console “Performance” and “Achievements” pages for ak-medical-global.com.',
      },
      images: [
        {
          src: '/cases/ak-medical/gsc-performance-2026-11-13.jpg',
          width: 1600,
          height: 716,
          alt: { zh: 'Google Search Console 效果报告截图：近 3 个月 272 次点击、8,315 次展示、平均点击率 3.3%、平均排名 8', en: 'Google Search Console performance report: 272 clicks, 8,315 impressions, 3.3% average CTR and average position 8 over the last 3 months' },
        },
        {
          src: '/cases/ak-medical/gsc-achievements.jpg',
          width: 1000,
          height: 1088,
          alt: { zh: 'Google Search Console 成就页面截图：28 天点击次数达到 60、70、90、100 的日期', en: 'Google Search Console achievements page: the dates when 28-day clicks reached 60, 70, 90 and 100' },
        },
      ],
      caseHref: '/cases/ak-medical',
      short: {
        zh: '爱康医疗海外官网，Search Console，2026-08-15 至 11-13',
        en: 'Aikang Medical overseas site, Search Console, 15 Aug to 13 Nov 2026',
      },
    },
    faqs: [
      {
        q: { zh: '谷歌 SEO 和独立站为什么放在一起做？', en: 'Why are Google SEO and the website done together?' },
        a: { zh: '官网的页面结构决定了搜索引擎能不能收录、读懂它。先建好站再补 SEO，往往要返工页面；一起做，可以在建站时就按“一个词一个页面”规划页面与内链，上线后直接接入 Search Console 追踪表现。', en: 'The structure of your pages decides whether search engines can index and understand them. Adding SEO after the site is built often means reworking pages. Done together, pages and internal links are planned around “one page per term” from the start, and Search Console tracking is connected at launch.' },
      },
      {
        q: { zh: '为什么要“一个词对应一个页面”？', en: 'Why “one page per keyword”?' },
        a: { zh: '多个页面抢同一个词，会互相稀释排名，搜索引擎也难判断该展示哪一页。按信息型、对比型、采购型意图把词分配到具体页面，每个页面才有明确的排名目标。', en: 'When several pages compete for the same term they dilute each other, and search engines struggle to decide which to show. Assigning terms to specific pages by informational, comparison and procurement intent gives every page a clear ranking target.' },
      },
      {
        q: { zh: '外贸 SEO 和 Google 付费广告有什么区别？', en: 'How is export SEO different from Google Ads?' },
        a: { zh: '付费广告按点击付费，预算一停流量就没了；SEO 积累的是网站自身的自然排名，被收录的技术内容会长期带来访问。两者可以配合：广告测试关键词，SEO 沉淀长期资产。', en: 'Ads charge per click, and the traffic stops when the budget stops. SEO builds your site’s own organic rankings, and indexed technical content keeps bringing visits over time. They work together: ads test keywords, and SEO builds the long-term asset.' },
      },
      {
        q: { zh: 'SEO 和 GEO 是什么关系？', en: 'How do SEO and GEO relate?' },
        a: { zh: 'AI 联网回答问题时，检索的往往就是搜索引擎的结果。页面先被搜索引擎收录、排得上，AI 才更容易找到并引用它，所以独立站与谷歌 SEO 是 GEO 的基础。', en: 'When AI answers with live search, it often retrieves search engine results. A page that is indexed and ranks well is easier for AI to find and cite, so the website and Google SEO are the foundation of GEO.' },
      },
    ],
    caseName: {
      zh: '爱康医疗：新建海外官网，Google 搜索近 3 个月 272 次点击、8,315 次展示（2026-08-15 至 2026-11-13，Search Console）',
      en: 'Aikang Medical: the new overseas site had 272 clicks and 8,315 impressions on Google Search in 3 months (15 Aug to 13 Nov 2026, Search Console)',
    },
    judgement: {
      zh: '买家搜不到你，就不会知道你。所以页面要对得上买家搜的词。',
      en: 'Buyers who cannot find you will never know you exist, so your pages must match what buyers search for.',
    },
  },
  {
    key: 'chat',
    slug: 'ai-customer-service',
    code: 'D',
    title: { zh: '外贸 AI 客服：多语种接待海外询盘', en: 'AI customer service for exporters: multilingual enquiry handling' },
    friction: { zh: '没人回', en: 'No reply' },
    oneLiner: {
      zh: '欧美买家深夜来信，也能在几秒内得到第一次回复。',
      en: 'When European and US buyers write late at night, they still get a first reply within seconds.',
    },
    desc: {
      zh: '欧美买家在他们的工作时间来信，往往正是北京时间的深夜；等第二天人工回复，买家可能已经联系了别的供应商。AI 客服依据企业自己的技术参数库，用多语种回答公差、认证、交期等问题，提取采购信息并判断意向等级；超出资料范围的问题转给销售。',
      en: 'European and US buyers usually write during their working day, which is often late at night in Beijing. If you reply the next morning, they may already have contacted another supplier. Using your own technical parameter library, the AI customer service answers questions on tolerances, certifications and lead times in several languages, extracts purchase details, grades buying intent, and passes questions beyond the material to sales.',
    },
    deliverables: [
      { zh: '整理企业参数与资质资料，建立多语种知识库', en: 'Product parameters and certifications organised into a multilingual knowledge base' },
      { zh: '官网、邮件、WhatsApp 等渠道接入', en: 'Connected to your website, email, WhatsApp and other channels' },
      { zh: '抽取采购数量、交期、目标港等询盘信息', en: 'Extracts enquiry details such as order quantity, lead time and destination port' },
      { zh: '高意向线索即时推送到企业微信与 CRM', en: 'High-intent leads pushed instantly to WeCom (WeChat Work) and your CRM' },
    ],
    courseId: 'D',
    seo: {
      title: { zh: '外贸 AI 智能客服：7×24 小时多语种接待海外询盘', en: 'AI customer service for exporters: 24/7 multilingual replies' },
      description: { zh: '基于企业自己的参数与资质知识库，AI 客服用多语种回答公差、认证、交期问题，抽取询盘信息、判断意向，并推送到企业微信与 CRM，超出范围转人工。', en: 'Multilingual AI customer service built on your own specs and certifications: it answers tolerance, certificate and lead-time questions, then hands off to sales.' },
    },
    faqs: [
      {
        q: { zh: 'AI 客服答错了怎么办？', en: 'What if the AI customer service gives a wrong answer?' },
        a: { zh: 'AI 只依据企业审定过的知识库回答，超出资料范围的问题会转给销售，而不是自己编答案。上线前用评测问题集检查回答质量，上线后按周根据真实对话补充资料。', en: 'The AI answers only from the knowledge base your company has approved, and passes questions beyond that material to sales instead of inventing answers. Answer quality is checked against an evaluation question set before launch, and the material is extended weekly from real conversations.' },
      },
      {
        q: { zh: '可以接入哪些渠道和系统？', en: 'Which channels and systems can it connect to?' },
        a: { zh: '常见的有官网在线咨询、邮件、WhatsApp 等询盘渠道，以及企业微信和 CRM；具体按企业现有系统评估对接方式。', en: 'Typically website chat, email and WhatsApp for enquiries, plus WeCom and your CRM. The integration approach is assessed against your existing systems.' },
      },
      {
        q: { zh: '为什么夜间询盘特别重要？', en: 'Why do night-time enquiries matter so much?' },
        a: { zh: '欧美买家的工作时间往往是北京时间的深夜，等到第二天上午才回复，买家可能已经联系了别的供应商。第一次回复要快，而且要答对。', en: 'European and US buyers often write during what is late night in Beijing. If the reply waits until the next morning, the buyer may already have contacted another supplier. The first reply must be fast, and it must be right.' },
      },
    ],
    caseName: {
      zh: '示例：凌晨 03:12 收到欧美采购询问，03:14 完成回复并生成线索档案',
      en: 'Example: an overseas purchase enquiry arrives at 03:12, is answered by 03:14, and a lead record is created',
    },
    example: {
      title: { zh: '一次夜间询盘', en: 'A night-time enquiry' },
      steps: [
        { time: '03:12', text: { zh: '收到欧美采购询问', en: 'Purchase enquiry arrives' } },
        { time: '03:14', text: { zh: '完成首次回复', en: 'First reply sent' } },
        { time: '03:14', text: { zh: '生成线索档案', en: 'Lead record created' } },
      ],
    },
    judgement: {
      zh: '买家等不到回复，就会去问别人。所以第一次回复要快，而且要答对。',
      en: 'Buyers who do not get a reply go elsewhere. So the first reply must be fast, and it must be right.',
    },
  },
];
