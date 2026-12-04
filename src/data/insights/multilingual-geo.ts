import type { Insight } from './types';

export const multilingualGeo: Insight = {
  slug: 'multilingual-geo',
  topic: 'geo',
  author: 'founder',
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-03',
  keywords: {
    zh: ['多语言独立站 GEO', '西语市场 SEO', '阿语网站优化', '多语言 GEO', 'hreflang 外贸站', '小语种市场 获客'],
    en: ['multilingual GEO', 'Spanish market SEO for exporters', 'Arabic website optimization', 'multilingual website hreflang', 'export website in local languages'],
  },
  relatedServices: ['seo-website', 'geo'],
  relatedTerms: ['term-hreflang', 'term-entity', 'term-ai-visibility'],
  relatedLessons: ['lesson-a-1-1', 'lesson-b-1-3'],
  relatedSolutions: ['manufacturing', 'solar-pv'],
  zh: {
    title: '多语言站 GEO：西语与阿语市场，官网要怎么做才被 AI 引用',
    seoTitle: '多语言站 GEO：西语与阿语市场怎么做',
    description:
      '多语言站 GEO 不是把中文机翻成西语或阿语。本文说明为什么只做英文会丢单、多语言 GEO 的四个前提、西语与阿语市场怎么选、关键词与本地化证据怎么做。',
    answer:
      '多语言 GEO 的关键是：每个目标语言有独立、可索引的 URL，母语内容与本地化证据（当地认证、单位、法规、案例），并用 hreflang 互相指向。只把中文机翻成西语或阿语，AI 在本地语言检索时不会优先引用。',
    body: `## 为什么只做英文版会丢单

海外买家在非英语市场，搜索和问 AI 时更多用母语：

- 拉美与西班牙买家常用西语问「proveedor chino de…」「certificación…」；
- 中东与北非买家常用阿语询问供应商、认证与交期；
- AI 在回答这些市场的问题时，会优先检索当地语言的来源。

如果官网只有英文版，你在这些市场上就等于没有可被检索的母语内容；机翻页面还常把术语、单位与法规写错，反而降低可信度。

## 多语言 GEO 的四个前提

1. **独立 URL + hreflang**：每个语言有独立地址（如 /es/、/ar/ 或本地域名），hreflang 互指并带 x-default；
2. **母语内容而不是机翻**：产品术语、单位、法规名称用当地说法，句子符合母语表达习惯；
3. **本地化证据**：当地认证与标准（例如欧洲的 EN/CE、海湾的 SASO/GCC、拉美的当地注册要求）、可核对的检测报告、当地案例与联系方式；
4. **技术可读**：服务端渲染、结构化数据、分语言 sitemap，保证 AI 爬虫读得到。

## 西语还是阿语：怎么选

| 市场 | 语言 | 机会 | 难点 |
|---|---|---|---|
| 拉美 + 西班牙 | 西语 | 市场大、语言相对统一，B2B 需求稳定 | 各国认证与进口规则不同，需要按国家补证据 |
| 中东 + 北非 | 阿语 | 客单价与项目型需求较多，本地化供给少 | RTL 排版、宗教与文化语境、当地合规要求 |

建议先做一个语言：把 URL、hreflang、母语内容、本地证据与监测跑通，再扩展到第二个语言。一次上五种语言、每页机翻，通常既排不上也带不来询盘。

## 关键词不能用中文直译

- 用当地语言在搜索引擎与 AI 里做 suggest 调研，看买家实际怎么说；
- 竞品官网的母语页面是最好的词表来源；
- 建立术语表：产品名、工艺、认证与单位，各语言统一；
- 法规引用当地官方文本，不要用中文法规的翻译版本。

## 技术与测量

- **hreflang**：每个语言页都要声明全部语言版本，互相指向，并带 x-default；canonical 指向自身，不要都指向英文版；
- **分语言 sitemap**：各语言的页面都要被收录；
- **测量分开做**：按语言看收录、目标词排名与 AI 提及；固定问题集要按语言各建一套，不能拿中文题库去测西语市场。

## 常见误区

- 机翻几十种语言、加 hreflang，就以为能排名——低质翻译不会因为标注被引用；
- 只翻译产品页，不翻译认证、质保与售后——买家最关心的证据没有母语版本；
- 所有语言的 canonical 都指向英文页——等于告诉搜索引擎其他语言是重复页；
- 忽略 RTL 排版与当地联系方式（WhatsApp、当地电话、本地代理）；
- 用英文题库测非英语市场，再得出「AI 不推荐我们」的结论。

## 从哪开始

先定一个语言与一个国家市场，做三件事：母语首页与产品页、按当地标准整理的认证与检测页、hreflang 与分语言 sitemap。然后用当地语言问 AI 与搜索，记录基线。

需要建站与多语言技术底座的，见[外贸 SEO 与独立站](/services/seo-website)；hreflang 的写法见[什么是 hreflang](/glossary/hreflang)；先看现状可以申请[免费的 AI 可见性测评](/audit)。

## 参考资料

- [Google：多地区与多语言网站](https://developers.google.com/search/docs/specialty/international)：多语言网址与 hreflang 的官方做法
- [Google：AI 功能与网站](https://developers.google.com/search/docs/appearance/ai-features)：AI 概览与 AI 模式如何选用和链接网页`,
    faqs: [
      {
        q: '多语言站一定要用独立域名吗？',
        a: '不一定。/es/、/ar/ 这类子目录也可以，关键是每种语言有独立、可索引的 URL，hreflang 互指并带 x-default。独立域名适合品牌与市场差异大的情况，但维护成本更高。',
      },
      {
        q: '机翻 + hreflang 能排上吗？',
        a: '通常不能。低质量翻译页既不符合买家阅读习惯，也容易把术语与法规写错；搜索引擎与 AI 都不会把它当作可信来源。预算有限时，宁可少做几个语言，也要做母语级内容。',
      },
      {
        q: '西语市场要一个国家一个站点吗？',
        a: '不必。通用西语可以覆盖多数拉美市场，但认证、法规与进口要求要按国家补充证据；如果某个市场占比很高，再考虑独立的国家页面。',
      },
      {
        q: '多语言站怎么衡量 GEO 效果？',
        a: '按语言分别建固定问题集，在对应语言的 AI 与搜索里测提及与引用；同时分语言看收录、排名与询盘，不能混在一起看总数。',
      },
    ],
  },
  en: {
    title: 'Multilingual GEO: how to get cited in Spanish and Arabic markets',
    seoTitle: 'Multilingual GEO: Spanish and Arabic markets',
    description:
      'Multilingual GEO is not machine-translating your Chinese site into Spanish or Arabic. This guide covers why an English-only site loses deals, the four prerequisites, choosing between Spanish and Arabic markets, and localising keywords and evidence.',
    answer:
      'Multilingual GEO needs an indexable URL for each target language, native-quality content and localised evidence (local certifications, units, regulations and cases), all linked with hreflang. A machine-translated page is unlikely to be cited when AI retrieves sources in the local language.',
    body: `## Why an English-only site loses deals

Buyers in non-English markets search and ask AI in their own language:

- Buyers in Latin America and Spain ask in Spanish: "proveedor chino de…", "certificación…";
- Buyers in the Middle East and North Africa often ask in Arabic about suppliers, certifications and lead times;
- AI answering these market questions prefers sources in the local language.

With an English-only site you have no retrievable local-language content in those markets, and machine-translated pages often get terminology, units and regulations wrong, which further reduces trust.

## Four prerequisites for multilingual GEO

1. **Separate URLs and hreflang**: each language has its own address (/es/, /ar/ or a local domain), with reciprocal hreflang and x-default;
2. **Native content, not machine translation**: product terms, units and regulation names in local usage, written naturally;
3. **Localised evidence**: local certifications and standards (for example EN/CE in Europe, SASO/GCC in the Gulf, national registration in Latin America), checkable test reports, local cases and contacts;
4. **Machine readability**: server-side rendering, structured data and per-language sitemaps so AI crawlers can read it.

## Spanish or Arabic: how to choose

| Market | Language | Opportunity | Difficulty |
|---|---|---|---|
| Latin America and Spain | Spanish | Large market, relatively unified language, steady B2B demand | Certifications and import rules differ by country; evidence must be built per country |
| Middle East and North Africa | Arabic | Higher project and deal values, less localised supply | RTL layout, cultural context, local compliance requirements |

Start with one language: get URLs, hreflang, native content, local evidence and monitoring working, then expand. Launching five languages of machine translation usually ranks nowhere and brings no enquiries.

## Do not translate keywords from Chinese

- Research suggestions in the local language on search engines and AI to see how buyers phrase things;
- Competitors' native-language pages are the best keyword source;
- Build a terminology glossary: product names, processes, certifications and units, consistent per language;
- Cite local official regulatory texts rather than translations of Chinese rules.

## Technical setup and measurement

- **hreflang**: each language page declares every language version, reciprocal, with x-default; canonical points to itself, not to the English page;
- **Per-language sitemaps**: every language version must be indexable;
- **Measure separately**: indexation, rankings and AI mentions per language; build a separate fixed question set per language — do not test Spanish markets with a Chinese question set.

## Common mistakes

- Machine-translating dozens of languages, adding hreflang, and expecting rankings — low-quality translation is not cited just because it is annotated;
- Translating product pages but not certifications, warranty and after-sales — the evidence buyers care about has no local version;
- Pointing every language's canonical at the English page — that tells search engines the other languages are duplicates;
- Ignoring RTL layout and local contact channels (WhatsApp, local phone, local agents);
- Testing non-English markets with an English question set and concluding that "AI does not recommend us".

## Where to start

Pick one language and one country market, then do three things: a native-quality homepage and product pages, certification and testing pages organised to local standards, and hreflang plus per-language sitemaps. Then ask AI and search in the local language and record a baseline.

For the website and multilingual technical foundation, see [export SEO and website development](/services/seo-website); for hreflang implementation, see [what hreflang is](/glossary/hreflang); to see where you stand, apply for the [free AI visibility audit](/audit).

## Sources

- [Google: multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international): the official approach to multilingual URLs and hreflang
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features): how AI Overviews and AI Mode select and link to pages`,
    faqs: [
      {
        q: 'Do multilingual sites need separate domains?',
        a: 'Not necessarily. Subdirectories such as /es/ and /ar/ work if each language has its own indexable URL, reciprocal hreflang and x-default. Separate domains suit very different brands or markets but cost more to maintain.',
      },
      {
        q: 'Can machine translation plus hreflang rank?',
        a: 'Usually not. Low-quality translation does not match how buyers read, and often gets terminology and regulations wrong; neither search engines nor AI treat it as a credible source. With a limited budget, do fewer languages at native quality.',
      },
      {
        q: 'Do we need one site per Spanish-speaking country?',
        a: 'No. Generic Spanish covers most Latin American markets, but certifications, regulations and import rules should be evidenced per country. Consider dedicated country pages only where one market is significant.',
      },
      {
        q: 'How do we measure GEO results across languages?',
        a: 'Build a separate fixed question set per language and test mentions and citations on AI and search in that language; review indexation, rankings and enquiries per language rather than as one total.',
      },
    ],
  },
};
