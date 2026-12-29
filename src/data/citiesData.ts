/**
 * 区域页（/geo/<slug>）的内容：页面、Markdown 版、llms.txt 与 FAQPage 结构化数据共用。
 * 首期只做深圳（总部所在地，地址与工商信息已在 docs/fact-check.md 登记为已核实）；
 * 新增城市前先确认：有真实可写的地方信息（办公室、团队、可核实的本地关联），否则不做，避免 doorway page。
 * 红线：不编造本地资源与客户、不写价格、不承诺排名/AI 推荐。
 */
import type { Bi } from '../lib/i18n';
import { COMPANY } from '../lib/site';

export interface CityPageContent {
  /** URL slug：/geo/<slug> */
  slug: string;
  /** 城市名（用于面包屑与 schema） */
  city: Bi;
  seo: { title: Bi; description: Bi };
  h1: Bi;
  intro: Bi;
  /** 正文（Markdown 子集，站内链接写相对路径） */
  guide: Bi;
  faqs: { q: Bi; a: Bi }[];
}

export const CITIES: CityPageContent[] = [
  {
    slug: 'shenzhen',
    city: { zh: '深圳', en: 'Shenzhen' },
    seo: {
      title: {
        zh: '深圳 GEO 优化公司：制造业出海 AI 搜索获客',
        en: 'GEO agency in Shenzhen for manufacturers',
      },
      description: {
        zh: '云端智荐总部位于深圳罗湖，是 GEO 定制化服务专家。面向深圳、东莞、广州、佛山等珠三角制造企业，提供 GEO 服务、行业方案与免费 AI 可见性测评；网站上不标价。',
        en: 'ChinGEO, a custom GEO specialist headquartered in Luohu, Shenzhen, offers GEO for exporters across Shenzhen, Dongguan, Guangzhou and Foshan. Free AI visibility check available.',
      },
    },
    h1: {
      zh: '深圳 GEO 优化公司：珠三角制造企业的 AI 搜索获客',
      en: 'GEO agency in Shenzhen: AI search visibility for manufacturers',
    },
    intro: {
      zh: '我们的总部在深圳。深圳和珠三角的制造企业是典型的 B2B 出海客户：产品参数复杂、认证多、买家决策周期长，最需要把资料整理成 AI 能查证、愿意引用的公开内容。',
      en: 'We are headquartered in Shenzhen. Manufacturers in Shenzhen and the Pearl River Delta are typical B2B exporters: complex specifications, many certifications and long buying cycles. They benefit most from material organised so AI can verify and cite it.',
    },
    guide: {
      zh: `## 为什么深圳的制造企业要关注 GEO

深圳及珠三角是出口制造最密集的区域之一。海外买家在筛选供应商时，越来越多先问 AI「哪家中国工厂可靠」「这个认证是否有效」「交期与 MOQ 大概多少」，再根据 AI 给出的名单去核对。

AI 依据的是它能检索到的公开资料。如果官网的资料 AI 读不到、第三方来源里也没有你，买家在第一步就看不到你。

## 深圳企业常见的三个资料问题

- **英文官网是中文画册的直译**：海外工程师找不到公差、标准编号和可下载的技术资料；
- **认证与检测报告只在 PDF 或图片里**：没有标准号、证书编号、发证机构与有效期，买家无法核对；
- **没有第三方来源**：只有官网自说自话，行业目录、协会、认证数据库与媒体里都找不到你，AI 缺少独立印证。

## 我们在深圳的服务与协作方式

- 总部位于深圳市罗湖区（${COMPANY.address.full.zh}）；
- 项目以线上协作为主，需要时安排会议沟通，具体节奏在诊断会上确定；
- 服务：GEO 优化（含社媒运营）、外贸独立站与谷歌 SEO（一起交付）、AI 客服；
- 行业方案：[制造业](/solutions/manufacturing)、[光伏](/solutions/solar-pv)、[储能](/solutions/energy-storage)、[机械设备](/solutions/machinery)、[汽车零部件](/solutions/auto-parts)、[PCB 与电子制造](/solutions/pcb-electronics)、[医疗器械](/solutions/medical)、[环保市政工程](/solutions/environmental)、[智慧停车](/solutions/smart-parking)、[电子元器件](/solutions/electronic-components)、[轨道交通与机场设备](/solutions/rail-airport)。

## 从深圳开始的典型路径

1. 先申请[免费的 AI 可见性测评](/audit)，拿到基线：品牌在 ChatGPT、Perplexity、Gemini 里有没有被提到、引用了哪些网页；
2. 预约诊断会，确认目标市场、产品线与资料情况；
3. 按[90 天 GEO 试点](/insights/geo-90-day-pilot)推进，每个季度用同一组问题复测并汇报变化；
4. 需要同时修官网的，按[外贸独立站](/services/website)与[谷歌 SEO](/services/seo)的方式一起做。

## 区域与市场覆盖

服务不限深圳：珠三角、长三角与其他地区的制造企业都可以线上合作。做 GEO 时按目标出口市场组织内容，而不是按公司所在地组织——买家在哪个国家、用什么语言提问，决定了内容该怎么做。

如果你正在比较服务商，可以用[GEO 服务商怎么选](/geo-providers)的 6 条标准逐项核对，包括我们。`,
      en: `## Why manufacturers in Shenzhen should care about GEO

Shenzhen and the Pearl River Delta are among the densest export-manufacturing regions. When screening suppliers, overseas buyers increasingly ask AI first: "which Chinese factory is reliable?", "is this certificate valid?", "what are typical lead times and MOQs?" They then check the shortlist.

AI works from public material it can retrieve. If your website cannot be read by AI and you are absent from third-party sources, buyers do not see you at the first step.

## Three common material problems

- **The English site is a literal translation of a Chinese brochure**: overseas engineers cannot find tolerances, standard numbers or downloadable technical material;
- **Certificates and test reports exist only as PDFs or images**: no standard number, certificate number, issuing body or validity, so buyers cannot check them;
- **No third-party sources**: only your own site describes you; industry directories, associations, certification databases and trade media do not, so AI lacks independent confirmation.

## Our services and how we work from Shenzhen

- Headquartered in Luohu District, Shenzhen (${COMPANY.address.full.en});
- Projects are run online by default, with meetings arranged when needed; the rhythm is agreed at the diagnosis call;
- Services: GEO (including social media), export websites and Google SEO (delivered together), and multilingual AI customer service;
- Industry plans: [manufacturing](/solutions/manufacturing), [solar](/solutions/solar-pv), [energy storage](/solutions/energy-storage), [machinery](/solutions/machinery), [auto parts](/solutions/auto-parts), [PCB and electronics](/solutions/pcb-electronics), [medical devices](/solutions/medical), [environmental engineering](/solutions/environmental), [smart parking](/solutions/smart-parking), [electronic components](/solutions/electronic-components) and [rail and airport equipment](/solutions/rail-airport).

## A typical path from Shenzhen

1. Apply for the [free AI visibility audit](/audit) for a baseline: is the brand mentioned by ChatGPT, Perplexity and Gemini, and which pages are cited;
2. Book a diagnosis call to confirm target markets, product lines and available material;
3. Run a [90-day GEO pilot](/insights/geo-90-day-pilot), re-testing the same question set each quarter and reporting changes;
4. If the website also needs work, combine it with our [export website](/services/website) and [Google SEO](/services/seo) work.

## Service area and markets

We work beyond Shenzhen: manufacturers in the Pearl River Delta, the Yangtze River Delta and elsewhere can work with us online. GEO content is organised by target export market rather than by company location — the country and language of the buyer decide how the content should be built.

If you are comparing providers, use the six criteria in [how to choose a GEO agency](/geo-providers) to check each one, including us.`,
    },
    faqs: [
      {
        q: { zh: '深圳本地找 GEO 服务商和找外地服务商有区别吗？', en: 'Does a local Shenzhen agency differ from an out-of-town one?' },
        a: {
          zh: '沟通与协作会更直接，但决定效果的关键还是方法论、可查证的资料与验收方式是否可核对。可以用[GEO 服务商怎么选](/geo-providers)的 6 条标准核对任何一家，包括我们。',
          en: 'Communication and collaboration are more direct, but what determines results is whether the method, evidence chain and acceptance are checkable. Use the six criteria in [how to choose a GEO agency](/geo-providers) to check any provider, including us.',
        },
      },
      {
        q: { zh: '你们的深圳总部在哪里？', en: 'Where is your Shenzhen headquarters?' },
        a: {
          zh: `公司注册地址为${COMPANY.address.full.zh}，公司全称与统一社会信用代码见[关于我们](/about)。项目以线上协作为主。`,
          en: `Our registered address is ${COMPANY.address.full.en}. The legal name and unified social credit code are on the [about page](/about). Projects are run online by default.`,
        },
      },
      {
        q: { zh: '深圳企业做 GEO 怎么收费？', en: 'How much does GEO cost for a Shenzhen company?' },
        a: {
          zh: '网站上不标价。费用取决于目标市场、产品线、官网现状与可公开资料量，合作方式有按服务周期与按有效线索两种。详见[GEO 优化多少钱](/geo-pricing)。',
          en: 'Prices are not published. Cost depends on target markets, product lines, the current website and how much verifiable material exists; there are two models, paying for a service period or per valid lead. See [how much GEO costs](/geo-pricing).',
        },
      },
      {
        q: { zh: '不在深圳的企业可以合作吗？', en: 'Can companies outside Shenzhen work with you?' },
        a: {
          zh: '可以。项目以线上交付为主，地域不限制；需要时安排会议沟通。',
          en: 'Yes. Projects are delivered online by default and are not limited by location; meetings can be arranged when needed.',
        },
      },
    ],
  },
];

export const findCity = (slug: string) => CITIES.find((c) => c.slug === slug);
