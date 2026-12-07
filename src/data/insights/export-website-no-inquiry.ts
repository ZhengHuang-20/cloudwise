import type { Insight } from './types';

export const exportWebsiteNoInquiry: Insight = {
  slug: 'export-website-no-inquiry',
  topic: 'website',
  author: 'founder',
  publishedAt: '2026-11-29',
  updatedAt: '2026-12-03',
  keywords: {
    zh: ['外贸独立站没有询盘', '外贸网站没流量', '独立站没询盘怎么办', '外贸官网没有客户', '独立站要不要重做'],
    en: ['export website not generating enquiries', 'B2B website no leads', 'should I rebuild my export website'],
  },
  relatedServices: ['website', 'seo', 'geo'],
  relatedTerms: ['term-core-web-vitals', 'term-eeat', 'term-geo'],
  relatedLessons: ['lesson-a-1-1', 'lesson-b-1-3'],
  relatedSolutions: ['manufacturing'],
  zh: {
    title: '外贸独立站没有询盘？先查这 6 件事，再决定要不要重做',
    description:
      '外贸独立站没有询盘，不一定是网站要重做。本文用 6 项自查分清是没人来、来了不留还是定位不对，并给出从低成本到高成本的修复顺序，先修哪一层一目了然。',
    answer:
      '外贸独立站没有询盘，先别急着重做。按「有没有被收录、来的流量对不对、页面是否让人信任、询盘路径是否顺畅」四层排查，通常能分清是没人来、来了不留，还是产品与市场本身不匹配，再决定修哪里。',
    body: `## 先分清：没人来，还是来了不留

独立站询盘少，通常卡在四层漏斗之一：

1. **没被收录**：搜索引擎里根本搜不到页面；
2. **有收录没流量**：页面在索引里，但没有匹配买家会搜的词；
3. **有流量没信任**：买家进来了，但找不到参数、认证、案例，不敢联系；
4. **有信任没转化**：想联系，却找不到表单、邮箱或 WhatsApp，或者发出去没人回。

先定位在哪一层，再决定花钱的地方。笼统地说「网站不行、重做吧」，往往会花掉最多的钱。

## 6 项自查（每项都有可执行的检查动作）

### 1. 页面被收录了吗

在搜索引擎用 \`site:你的域名\` 查收录；在 Google Search Console / Bing Webmaster Tools / 百度搜索资源平台看「网页」报告与 sitemap 状态。没有收录，先修抓取与索引，不要先改设计。

### 2. 有没有匹配买家搜索的词

看首页与产品页的标题、H1 是否包含买家会用的词；一个页面是否只讲一个主题。如果标题是「XX 科技 - 智能制造解决方案提供商」这类公司介绍式写法，买家搜索具体产品时找不到你。

### 3. 内容读起来顺不顺，机器读不读得到

- 手机端加载速度（LCP 目标 2.5 秒内）；
- 参数、公差、认证是否放在 PDF 与图片里；
- 不执行 JavaScript 时页面是否有正文。

### 4. 有没有让人敢联系的信任信息

认证与检测报告（带编号与有效期）、真实案例（经客户同意）、公司全称与地址、团队、可核对的第三方来源。只有「我们专业、我们领先」的形容词，买家不会留资。

### 5. 询盘路径顺不顺

- 每页是否都有明显的联系方式或表单；
- 表单字段是否过多（姓名、邮箱、留言三四个就够，手机号按市场习惯决定）；
- 有没有 WhatsApp / 邮件直达；
- 收到询盘后多久回复——第一次回复慢，买家就走了。

### 6. 有没有看 AI 这个新入口

海外买家越来越多先问 AI 再找供应商。如果 AI 回答里没有你、引用的是竞品页面，说明可被 AI 检索的公开资料不足。可以先申请[免费的 AI 可见性测评](/audit)看基线。

## 该修还是该重做

- **没收录、没流量**：先修技术底座（服务端渲染、sitemap、结构化数据）与关键词映射，不需要重做视觉设计；
- **有流量、没询盘**：改页面结构（参数表、认证、案例、CTA）与信任信息，通常也不需要重做；
- **产品定位与目标市场不匹配**：例如主推的产品在目标市场没有需求，或者与目标客户的价格带错位，这种才需要重新规划内容与选品，而不是只改网站。

## 修复顺序：从便宜到贵

1. 修抓取与索引（成本最低，影响最大）；
2. 把标题与 H1 改成买家会搜的说法，一页一个主题；
3. 把参数、认证、案例从 PDF 搬成网页表格与段落；
4. 优化移动端速度与询盘路径；
5. 建第三方来源（行业目录、协会、媒体）与 AI 可见性监测；
6. 最后才考虑视觉改版与重新建站。

## 从哪开始

如果只想先做一件事：查收录 + 查首页标题。两件事半小时能做完，却能判断大半问题。

需要更系统的诊断，可以申请[免费的 AI 可见性测评](/audit)；建站与 SEO 的做法见[外贸独立站](/services/website)与[谷歌 SEO](/services/seo)；AI 搜索入口的做法见[AI 搜索优化怎么做](/insights/ai-search-optimization-guide)。

## 参考资料

- [Google Search Essentials：技术要求](https://developers.google.com/search/docs/essentials/technical)：页面能被收录的基本条件
- [Google：JavaScript SEO 基础](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)：依赖 JavaScript 渲染的页面为什么可能读不到正文
- [Bing Webmaster Tools 帮助：AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)：Bing 与 Copilot 里网站被引用的统计`,
    faqs: [
      {
        q: '外贸独立站没有询盘，一定是网站的问题吗？',
        a: '不一定。也可能目标市场与产品不匹配、价格带不对、或者询盘进了垃圾箱没人回。先按「收录、流量、信任、转化」四层排查，再判断问题出在网站还是生意本身。',
      },
      {
        q: '修完多久能看到改善？',
        a: '不承诺时间。技术修复通常较快生效（收录、加载速度），关键词与内容的效果一般要观察 8～12 周；先修技术底座，再按月看数据变化。',
      },
      {
        q: '要不要直接重做网站？',
        a: '先自查再决定。多数情况下，收录、标题、参数与信任信息的问题可以在现有网站上修，成本远低于重做。定位或产品线不对时，才需要重新规划内容。',
      },
      {
        q: 'AI 真的能带来询盘吗？',
        a: 'AI 可以带来访问与询盘，但不保证数量。前提是官网有可被 AI 检索、可核对的公开资料，并且有第三方来源印证；效果要用固定问题集按月复测。',
      },
    ],
  },
  en: {
    title: 'Export website has no enquiries? Check these six things before rebuilding',
    seoTitle: 'Export website has no enquiries? Six checks first',
    description:
      'A B2B export website with no enquiries does not always need rebuilding. This six-point check separates "nobody arrives", "arrivals do not trust" and "positioning is wrong", with a fix order from cheapest to most expensive.',
    answer:
      'Before rebuilding an export website that gets no enquiries, check four layers: is it indexed, is the traffic relevant, does the page earn trust, and is the enquiry path smooth. That usually shows whether nobody arrives, arrivals do not convert, or the product-market fit is wrong.',
    body: `## First: are people not arriving, or arriving and leaving?

Low enquiries on an export site usually break in one of four layers:

1. **Not indexed**: the pages cannot be found in search at all;
2. **Indexed but no traffic**: pages are in the index but do not match what buyers search;
3. **Traffic but no trust**: buyers land, cannot find specifications, certifications or cases, and do not get in touch;
4. **Trust but no conversion**: the buyer wants to make contact but cannot find a form, email or WhatsApp, or the reply never comes.

Find the layer first. "The website is bad, rebuild it" is usually the most expensive answer.

## Six checks, each with an action

### 1. Is the site indexed?

Check \`site:yourdomain\` in search engines, and the Pages report and sitemap status in Google Search Console, Bing Webmaster Tools and Baidu's webmaster platform. If pages are not indexed, fix crawling and indexing before touching design.

### 2. Does the copy match buyer searches?

Check whether titles and H1s use the words buyers use, and whether each page covers one topic. A title like "XX Technology – intelligent manufacturing solutions provider" tells buyers nothing, and they will not find specific products.

### 3. Is content readable — by people and by machines?

- Mobile load speed (LCP target under 2.5 seconds);
- Are specifications, tolerances and certifications in PDFs and images only?
- Is there body text when JavaScript is not executed?

### 4. Is there enough to earn contact?

Certifications and test reports with numbers and validity dates, real cases where customers allow publication, the legal company name and address, the team, and checkable third-party sources. Adjectives such as "professional" and "leading" do not earn enquiries.

### 5. Is the enquiry path smooth?

- Is a contact option or form visible on every page?
- Are form fields excessive (name, email and message are usually enough; phone depends on the market)?
- Is there a direct WhatsApp or email route?
- How fast do you reply? A slow first reply loses buyers.

### 6. Have you looked at AI as a new entry point?

Overseas buyers increasingly ask AI before looking for suppliers. If AI answers never mention you and cite competitors instead, the public material AI can retrieve is insufficient. Apply for the [free AI visibility audit](/audit) for a baseline.

## Fix or rebuild?

- **Not indexed, no traffic**: fix the technical foundation (server-side rendering, sitemap, structured data) and keyword mapping; design work is not the priority;
- **Traffic but no enquiries**: improve page structure (specification tables, certifications, cases, calls to action) and trust signals; usually no rebuild needed;
- **Product-market mismatch**: for example, the lead product has no demand in the target market, or the price band is wrong. That needs content and product planning, not just a new website.

## Fix order: cheapest first

1. Fix crawling and indexing (lowest cost, largest effect);
2. Rewrite titles and H1s in the words buyers search, one topic per page;
3. Turn specifications, certifications and cases from PDFs into tables and passages on the page;
4. Improve mobile speed and the enquiry path;
5. Build third-party sources (directories, associations, media) and AI visibility monitoring;
6. Consider visual redesign and a rebuild last.

## Where to start

If you only do one thing: check indexing and check the homepage title. Half an hour tells you most of the story.

For a more systematic diagnosis, apply for the [free AI visibility audit](/audit); website and SEO work is covered in [export websites](/services/website) and [Google SEO](/services/seo); the AI search angle is in [how to do AI search optimization](/insights/ai-search-optimization-guide).

## Sources

- [Google Search Essentials: technical requirements](https://developers.google.com/search/docs/essentials/technical): the basic conditions for a page to be indexed
- [Google: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics): why pages that rely on JavaScript rendering may not expose their text
- [Bing Webmaster Tools Help: AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c): how citations of your site in Bing and Copilot are reported`,
    faqs: [
      {
        q: 'Does an export website with no enquiries always have a website problem?',
        a: 'No. It may be a product-market mismatch, a wrong price band, or enquiries going to spam unanswered. Check the four layers — indexing, traffic, trust and conversion — before blaming the website.',
      },
      {
        q: 'How long after fixing does it improve?',
        a: 'We do not promise a timeline. Technical fixes usually show effects quickly (indexing, speed); keyword and content effects are usually judged over 8–12 weeks. Fix the foundation first, then watch monthly data.',
      },
      {
        q: 'Should we just rebuild the website?',
        a: 'Run the self-check first. In most cases indexing, titles, specifications and trust information can be fixed on the existing site at far lower cost. Rebuild only when positioning or product lines are wrong.',
      },
      {
        q: 'Can AI really bring enquiries?',
        a: 'AI can bring visits and enquiries, but not a guaranteed number. It requires public, checkable material on your site plus third-party confirmation, and results must be re-tested monthly with a fixed question set.',
      },
    ],
  },
};
