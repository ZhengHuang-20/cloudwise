/**
 * 每个页面的标题与描述（服务端 generateMetadata、JSON-LD、llms.txt 共用）。
 * 标题含核心搜索词；描述分两份：description 是页面摘要（JSON-LD、llms.txt 用），
 * metaDescription 是按搜索结果摘要长度收敛后的版本（中文 110～140 字、英文 165～190 字符，见 description.ts），
 * meta / og / twitter 上的描述只用后者。
 */
import { pick, type Lang } from '../lib/i18n';
import { caseList, solutionList } from '../data/caseStudiesData';
import { courseList, lessonCount } from '../data/coursesData';
import { glossaryList } from '../data/glossaryData';
import { COURSE_COUNT_CN, COURSE_COUNT_EN, SERVICE_COUNT_CN, SERVICE_COUNT_EN } from '../lib/features';
import { BRAND } from '../lib/site';
import { DESCRIPTION_LIMIT, descriptionWidth, fitDescription } from './description';
import { PROVIDERS_PAGE } from '../data/providersData';
import { PRICING_PAGE } from '../data/pricingData';
import { PLATFORMS_PAGE } from '../data/platformsData';
import { findCity } from '../data/citiesData';
import { findCase, findCourse, findInsight, findLesson, findService, findSolution, findTerm, routePath, type Route } from './routes';

/**
 * 英文 <title> 的手动短标题（按路由路径登记）。
 * 只在英文页生效：登记后会排在候选第一位，只要「短标题 + " - ChinGEO"」放得下 60 字符就直接采用；
 * 不影响 H1、描述、JSON-LD 与 llms.txt。新增页面时若完整标题超长，在这里补一条。
 */
/** 课程页的手工 SEO 标题与描述（按课程 slug）。只影响 <title> 与描述，不改 H1、JSON-LD 与页面正文 */
const COURSE_SEO: Record<string, { zh: { title: string; description: string }; en: { title: string; description: string } }> = {
  geo: {
    zh: {
      title: 'GEO 优化培训：让 AI 在答案里说出你的名字',
      description:
        'GEO 优化培训课程：从 AI 如何挑选供应商、怎么测品牌在 AI 里的位置，到六步闭环落地与自测方法，配视频与课后自测，适合出海企业决策者、市场总监与外贸负责人。',
    },
    en: {
      title: 'GEO training course: get AI to name you in answers',
      description:
        'A GEO training course: how AI picks suppliers, how to measure your position inside AI, and how to run the six-step loop, with video lessons for export decision-makers.',
    },
  },
};

/**
 * 英文 meta description 的手工版本（按路由路径），只影响 meta / og / twitter 上的描述，不改 JSON-LD 与 llms.txt。
 * 课时与课程页的自动描述由正文数据拼出，尺寸接近上限，这里登记一版专门写给搜索结果的措辞。
 */
const EN_DESCRIPTION_OVERRIDES: Record<string, string> = {
  '/academy/website':
    'Plan an export website on your own: who it is written for, which pages it needs, the technical standards it must meet, and the numbers to watch after launch.',
  '/academy/seo':
    'Run an export SEO project: Google standards, keyword mapping, the E-E-A-T framework and how to measure results, with video lessons for export marketing leads.',
  '/academy/geo/c-1-1':
    'Buyers used to open ten pages and filter by hand. AI now gives three to five recommended suppliers with reasons. Not being in the answer means being invisible.',
  '/academy/geo/c-1-2':
    'SEO aims to rank on the results page; GEO aims to be quoted as a recommended option inside the AI answer. This lesson explains how the two work together.',
  '/academy/website/a-1-4':
    'The cost structure of an export website, the two-to-three-month delivery rhythm and five acceptance criteria, so an owner can decide in fifteen minutes.',
  // 案例页的自动描述是「直接成果 + 目标市场」，会在出处括号中间被截断；这里只用 docs/fact-check.md 已核实的数字，
  // 并保留来源系统与期间（真实性红线第 2 条）
  '/cases/ak-medical':
    'Aikang Medical’s new English site, ak-medical-global.com, had 272 clicks and 8,315 impressions on Google Search, 15 Aug to 13 Nov 2026 (Search Console).',
  '/cases/tide-lion':
    'Taining Tech: 60 English core keyword groups, compliance guides and a selection handbook against the UK SuDS standard, and multilingual AI customer service.',
};

/** 中文 meta description 的手工版本（按路由路径），用法同 EN_DESCRIPTION_OVERRIDES */
const ZH_DESCRIPTION_OVERRIDES: Record<string, string> = {
  '/cases/ak-medical':
    '爱康医疗新建英文官网，2026-08-15 至 11-13 Google 搜索 272 次点击、8,315 次展示（Search Console，品牌词点击最多）。',
};

/**
 * 描述补足句（按路由路径），接在自动生成或手工版的描述后面：下限抬到中文 110 字、英文 165 字符后，
 * 一些页面的描述还差十几到几十个字，这里补一句页面里真实存在的内容（章节、附录、清单），不新增事实。
 */
const DESCRIPTION_SUFFIX: Record<string, { zh?: string; en?: string }> = {
  '/': { zh: '独立站与谷歌 SEO 一起规划、一起交付；GEO 含社媒运营，网站上不标价。', en: ' Free audit available.' },
  '/services': { zh: '每项服务单独成页，写明合作与付费方式，网站上不标价；GEO 含社媒运营。', en: ' Site and SEO ship together.' },
  '/services/geo': { zh: '合作可按服务付费或按线索付费，客户任选其一；线索口径与 KPI 在合作前商定。', en: ' Pay per service or per lead.' },
  '/services/website': { zh: '交付含参数与公差 HTML 表格、结构化数据与 Core Web Vitals 优化，访客行为与表单线索同步到企业自己的 CRM。', en: ' Includes Core Web Vitals.' },
  '/services/seo': { zh: '交付含技术 SEO 缺陷清单与修复，以及技术白皮书类内容。', en: ' Includes a technical SEO fix list.' },
  '/services/ai-customer-service': { zh: '可接入官网、邮件与 WhatsApp 等渠道，知识库由我们按企业自己的参数与资质资料整理成多语种版本。', en: ' Connects to WhatsApp.' },
  '/cases': { zh: '每个案例写明起点、交付内容、数据来源与统计期间，客户未授权的效果数据不公开。', en: ' Each lists its data source and period.' },
  '/cases/ak-medical': { zh: '案例页写明数据来源、统计期间与口径，以及交付的页面与内容。', en: ' It states source and period.' },
  '/cases/tide-lion': { en: ' Results data not yet published.' },
  '/cases/chiangmai-cedar': { zh: '案例页附数据范围说明。' },
  '/solutions': { zh: '每个行业写明各类海外决策者关注什么、常问的问题与推荐的内容形式。', en: ' Each lists buyer questions.' },
  '/geo-providers': { zh: '文中含六条判断标准、我们自己的回答，以及适合先做一次测评的情况。', en: ' Includes our own answers.' },
  '/ai-platforms': { zh: '文中含六个平台的对照表、分平台重点、测试方法与参考资料。', en: ' With a comparison table.' },
  '/geo-pricing': { zh: '文中写明按服务付费与按线索付费两种方式的区别，线索口径与 KPI 在合作前商定，并附常见问题。', en: ' FAQs included.' },
  '/geo/shenzhen': { zh: '文中说明深圳制造企业常见的三个资料问题、合作方式与服务区域。' },
  '/academy': { zh: '共四门课，覆盖外贸独立站、谷歌 SEO、GEO 与 AI 客服，每节课配视频与课后自测。', en: ' Four courses in all.' },
  '/academy/website': { zh: '每节课配视频、案例、常见误区与课后自测，学完能按清单自查现有官网在哪些环节不达标。', en: ' Four video lessons.' },
  '/academy/seo': { zh: '每节课配视频、案例、常见误区与课后自测，学完能按月核对 SEO 项目的进展。', en: ' Two video lessons.' },
  '/academy/geo': { zh: '共 4 节课，每节配视频与课后自测，课上讲的自测方法可以直接拿去用。' },
  '/academy/ai-customer-service': { zh: '每节课配视频、案例、常见误区与课后自测，学完能列出自己企业要放进 AI 客服知识库的资料清单。' },
  '/insights': { zh: '文章按主题归类，每篇先给结论、再给依据与出处，中英文同步发布。', en: ' Each article starts with the answer.' },
  '/glossary': { zh: '每个词条写成问句标题，先给一句话直答再展开，并链接到相关课程与文章。', en: ' Answers come first.' },
  '/audit': { zh: '测评免费，提交申请后由顾问人工发起并完成。' },
  '/about': { zh: '页面列出公司全称、信用代码、成立日期、地址与企业邮箱，可对照核验。', en: ' Lists company records and our email.' },
  '/privacy': { zh: '另说明测评中向 AI 平台发送的内容、信息的存储与保护、第三方服务与政策更新。', en: ' Also covers storage.' },
  '/configurator': { zh: '组合只用于沟通方向，页面不显示价格；具体周期、阶段排期与交付物在诊断会上按你的情况确认，不是报价。', en: ' No prices shown.' },
  '/academy/website/a-1-4': { zh: '含视频与课后自测。', en: ' With video, cases and a short quiz.' },
  '/academy/seo/b-3-5': { zh: '含视频与课后自测。', en: ' With video and a quiz.' },
  '/academy/geo/c-1-1': { en: ' With video and a quiz.' },
  '/academy/geo/c-1-2': { en: ' Includes video, a case and a quiz.' },
  '/academy/geo/c-3-1': { zh: '文末附决策者要点。' },
  '/academy/ai-customer-service/d-9-2': { en: ' Includes a short exercise.' },
  '/insights/why-geo-must-be-customized': { zh: '先评估，再和客户共同定策略，之后每两周复盘一次。', en: ' Four reasons, three steps.' },
  '/insights/middle-east-southeast-asia-buyers-ai': { zh: '结论先行：公开数据能证明的只有一半，其余要靠你自己的询盘与访问数据来判断。' },
  '/insights/verify-geo-provider-claims': { zh: '共分四层，第一层十分钟能查完。' },
  '/insights/custom-vs-bulk-geo-seo': { en: ' Includes how we work.' },
  '/insights/ai-search-optimization-guide': { zh: '它不等于买广告，也不是改一次标题就能完成。文末附自己动手的最小方案与参考资料。' },
  '/insights/appliances-furniture-geo': { zh: '页面写法、证据清单与上线检查清单都在文中，文末附参考资料。' },
  '/insights/export-geo-guide': { zh: '文末附从哪开始的建议与参考资料。' },
  '/insights/export-website-no-inquiry': { zh: '排查分四层：有没有被收录、来的流量对不对、页面是否让人信任、询盘路径是否顺畅。文末附参考资料。' },
  '/insights/geo-annual-checklist': { zh: '每一季该做什么、怎么验收写清楚，另附每月固定动作与常见误区。按 Q1 到 Q4 排期，文末附参考资料。' },
  '/insights/multilingual-geo': { zh: '文中另有技术与测量方法，文末附参考资料。' },
  '/insights/inquiry-ai-auto-reply': { en: ' Includes how we run our own assistant.' },
  '/insights/geo-90-day-pilot': { en: ' Sources are listed.' },
  '/insights/geo-auto-parts': { en: ' Ends with a launch checklist.' },
  '/insights/geo-electronics-pcb': { zh: '文中另有页面实现方案与上线检查清单。', en: ' Ends with a launch checklist.' },
  '/insights/geo-energy-storage-batteries': { zh: '文末附上线检查清单。', en: ' Plus a checklist.' },
  '/insights/geo-industrial-machinery': { zh: '文中另附技术实现方案、常见扣分项与上线检查清单。', en: ' Ends with a launch checklist.' },
  '/insights/geo-solar-pv': { zh: '文中另附技术实现方案与上线检查清单。', en: ' Ends with a launch checklist.' },
  '/insights/geo-us-canada-buyers': { en: ' Ends with five GEO steps.' },
  '/insights/how-ai-picks-suppliers': { en: ' Ends with what we do not promise.' },
  '/insights/how-to-measure-geo-results': { en: ' Sources are listed.' },
  '/insights/b2b-website-platform-choice': { en: ' Six deciding questions.' },
  '/insights/google-ai-overviews-b2b': { en: ' Four steps, in order.' },
  '/insights/geo-agency-selection': { en: ' Includes a phased roadmap.' },
  '/insights/ai-search-self-test-decision': { zh: '文末说明研究与买服务是两回事。', en: ' No tools needed.' },
  '/insights/ai-supplier-search-product-page-checklist': { zh: '文中另有 Google 测试“官方页面”置顶的近期动态，以及 3 步自测。', en: ' Includes a three-step self-test.' },
  '/insights/ai-visibility-audit-methodology': { zh: '同时说明为什么一次测评只是基线。' },
  '/insights/geo-vs-seo': { zh: '文中用一张表列出区别，并附参考资料。' },
  '/glossary/ai-crawlers': { zh: '页内附案例与常见误区。', en: ' Includes an example and pitfalls.' },
  '/glossary/entity': { zh: '页内附案例、常见误区与相关术语。' },
  '/glossary/hreflang': { zh: 'hreflang 可写在 head 的 link 标签、HTTP 响应头或 sitemap.xml 中，选一种并保持一致。' },
  '/insights/geo-agencies-public-info': { zh: '本文不代表规模或效果领先其他十家，下文据各家官网（查阅于 2026 年 11 月 25 日）分开比较。' },
  '/glossary/citation': { zh: '页内附案例与常见误区。' },
};

const EN_SHORT_TITLES: Record<string, string> = {
  '/services/geo': 'GEO services: Generative Engine Optimization for exporters',
  '/services/website': 'Export website development for B2B manufacturers',
  '/services/seo': 'Google SEO for Chinese B2B exporters',
  '/services/ai-customer-service': 'AI customer service for exporters',
  '/audit': 'Free AI visibility audit, run by our team',
  '/solutions/environmental': 'Environmental tech export plan: utilities and EPCs',
  '/solutions/manufacturing': 'GEO for Chinese manufacturers and factories',
  '/solutions/solar-pv': 'GEO for solar manufacturers and exporters',
  '/solutions/energy-storage': 'GEO for energy storage and battery exporters',
  '/solutions/machinery': 'GEO for machinery and machine tool exporters',
  '/solutions/auto-parts': 'GEO for auto parts and aftermarket suppliers',
  '/solutions/pcb-electronics': 'GEO for PCB and electronics manufacturers',
  '/cases/chiangmai-cedar': 'Chiangmai Cedar: international education case',
  '/academy/ai-customer-service': 'Export Academy: AI customer service course',
  '/academy/website/a-1-1': 'Independent site vs platform store',
  '/academy/website/a-7-4': 'Aikang case: reading Search Console metrics',
  '/academy/seo/b-3-5': 'How Taining built 60 English keyword groups',
  '/academy/geo/c-1-1': 'Buyers now ask AI for a shortlist',
  '/academy/geo/c-3-1': 'The six-step GEO loop, step by step',
  '/academy/geo/c-10-2': "How to report Aikang's Search Console data",
  '/academy/ai-customer-service/d-9-2': 'Cost of a missed enquiry',
};

export interface PageMeta {
  title: string;
  /** 页面描述（页面正文的摘要），JSON-LD 与 llms.txt 用它，按正文完整给出 */
  description: string;
  /**
   * 搜索结果里的 meta description / og:description：在 description 基础上收敛到搜索引擎摘要长度
   * （中文 110～140 字、英文 165～190 字符）。优先在句末断开，断不开才截断加省略号。
   */
  metaDescription: string;
  /** 首页用完整标题，其他页面在标题后加「 - 品牌名」 */
  absoluteTitle?: boolean;
  /** <title> 放不下时依次换用的短标题（JSON-LD、llms.txt 仍用完整的 title），见 src/site/title.ts 的 fitTitle */
  shortTitles?: string[];
  /** 文章类页面（Open Graph type=article） */
  article?: { publishedTime: string; modifiedTime: string };
  keywords?: string[];
}

const clip = (text: string, max: number) => {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
};

/** 按句末标点拆句（英文只在句号后跟大写字母或引号时拆，避免拆开 E-E-A-T、e.g. 之类） */
const splitSentences = (text: string, lang: Lang) =>
  (lang === 'en' ? text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+(?=[A-Z“"‘'])/) : text.replace(/\s+/g, ' ').trim().match(/[^。！？]+[。！？]?/g) ?? [])
    .map((sentence) => sentence.trim())
    .filter(Boolean);

/** Markdown 与列表符号在摘要里没有意义，去掉 */
const plain = (text: string) => text.replace(/[*_`#>]/g, '').replace(/^\s*[-•]\s+/gm, '').replace(/\s+/g, ' ').trim();

/**
 * 描述不足下限时按顺序追加补充内容（页面上已有的真实文字，不新写事实），直到达到下限：
 * 只按整句追加，放不进上限的句子跳过（不拆句，拆出来的半句读不通）；补不到下限的页面，改页面数据里的描述本身。
 * 与已有文字重复的句子（开头相同）不追加。只在低于下限时追加，不会把正常长度的描述改长。
 */
const fillToMin = (text: string, lang: Lang, extras: string[]) => {
  const { min, max } = DESCRIPTION_LIMIT[lang];
  const join = (a: string, b: string) => (lang === 'en' ? `${a} ${b}` : `${a}${b}`);
  const stop = lang === 'en' ? '.' : '。';
  const width = descriptionWidth;
  let out = text.trim();
  if (width(out) >= min) return out;
  if (!/[。！？.!?]$/.test(out)) out += stop;
  const key = (sentence: string) => (lang === 'en' ? sentence.split(' ').slice(0, 4).join(' ') : [...sentence].slice(0, 8).join('')).toLowerCase();
  // 脱离上下文读不通的句子不用：以指代词或承接词开头（这、它、所以、三者、一是…），或只预告后文（「有两点不同。」）
  const dangling = lang === 'en' ? /^(this|these|that|those|it|they|so|you own|then)\b/i : /^(这|那|此|它|他们|所以|因此|三者|一是|二是|三是|四是|归你|同时)|有[两三四五六\d][点条个种类步][^，；：]{0,8}[。]$/;
  const pool = extras
    .flatMap((extra) => splitSentences(plain(extra), lang))
    .filter((sentence) => !dangling.test(sentence) && !out.toLowerCase().includes(key(sentence)));
  for (const sentence of pool) {
    if (width(out) >= min) return out;
    if (width(join(out, sentence)) <= max) out = join(out, sentence);
  }
  return out;
};

/** 课时标题去掉开头的编号（如「1.1 」），编号对搜索没有帮助 */
const stripNumber = (title: string) => title.replace(/^\d+(\.\d+)*\s+/, '');

/** 中文与英文、数字之间加空格：「GEO课程」→「GEO 课程」 */
const courseLabel = (short: string, lang: Lang) => (lang === 'en' ? `${short} course` : /[A-Za-z0-9]$/.test(short) ? `${short} 课程` : `${short}课程`);

/** 客户名形如「爱康医疗 (AK Medical)」，取主名 */
const primaryName = (name: string) => name.replace(/\s*\(.*\)$/, '');

function baseMeta(route: Route, lang: Lang): Omit<PageMeta, 'metaDescription'> {
  const t = (zh: string, en: string) => (lang === 'en' ? en : zh);
  const max = lang === 'en' ? 400 : 200;
  const svcList = t('GEO、外贸独立站、谷歌 SEO 与 AI 客服', 'GEO, export websites, Google SEO and AI customer service');

  switch (route.kind) {
    case 'home':
      return {
        absoluteTitle: true,
        // 标题与描述跟随 TAGLINE（你的 GEO 定制化服务专家）；标题另带业务词（外贸独立站、谷歌 SEO），
        // 英文注明 GEO 指 AI Search，避免被理解成地理信息（2026-12-22 用户确认）。
        // 宽度按 title.ts 的中文 30 / 英文 60 约束校验。不写「首推」「#1」这类承诺结果或绝对化的说法。
        title: t(`${BRAND.zh}｜GEO 定制化服务专家：外贸独立站与谷歌 SEO`, `${BRAND.en} | Custom GEO (AI Search), Websites & Google SEO`),
        shortTitles: [t(`${BRAND.zh}｜你的 GEO 定制化服务专家`, `${BRAND.en}: custom GEO specialist`)],
        description: t(
          `帮中国工厂和外贸公司做 GEO、独立站、谷歌 SEO 与 AI 客服，让海外买家在 Google 和 ChatGPT 等 AI 里找到你。可免费申请 AI 可见性测评。`,
          `Custom GEO, websites, Google SEO and AI customer service for Chinese manufacturers and trading companies, so buyers find you on Google and in AI answers.`
        ),
      };
    case 'services':
      return {
        title: t(`${SERVICE_COUNT_CN}项服务：${svcList}`, `Services: ${svcList}`),
        shortTitles: [t(`${SERVICE_COUNT_CN}项外贸获客服务：${svcList}`, 'Services: GEO, export websites, SEO and AI customer service')],
        description: t(
          `${SERVICE_COUNT_CN}项外贸获客服务共用同一套企业资料，各解决一个问题：搜不到、看不懂、不敢信、没人回。每项写明做什么、交什么、怎样验收；外贸独立站与谷歌 SEO 一起交付。`,
          `${SERVICE_COUNT_EN} services on one set of company material: GEO, export websites, Google SEO and AI customer service. Each fixes one bottleneck and states what is delivered.`
        ),
      };
    case 'service': {
      const svc = findService(route.slug)!;
      return { title: pick(svc.seo.title, lang), description: clip(pick(svc.seo.description, lang), max) };
    }
    case 'cases':
      return {
        title: t('出海案例：GEO 与 SEO 项目拆解', 'Case studies: GEO and SEO for exporters'),
        description: t(
          '爱康医疗、泰宁科创、ICETECH、宏明电子、诺比侃、清迈香柏树国际学校等客户项目：起点、交付与数据来源；另有医疗、环保、制造等 11 个行业方案。',
          'Case studies for Aikang Medical, Taining Tech, ICETECH, Shieldtechnic, Nuobikan and Chiangmai Cedar: starting points, work delivered, eleven plans.'
        ),
      };
    case 'case': {
      const id = findCase(route.slug)!.id;
      const c = caseList(lang).find((item) => item.id === id)!;
      return {
        title: t(`${primaryName(c.clientName)}案例：${c.industry}`, `${primaryName(c.clientName)} case study: ${c.industry}`),
        shortTitles: [t(`${primaryName(c.clientName)}案例：${c.industry.split(' · ')[0]}`, `${primaryName(c.clientName)} case study: ${c.industry.split(' · ')[0]}`)],
        description: clip(`${c.results.directOutcome}${t('目标市场：', ' Target market: ')}${c.targetMarket}${t('。', '.')}`, max),
      };
    }
    case 'solutions':
      return {
        title: t('11 个行业方案：制造业出海 GEO', 'Industry plans: GEO for eleven manufacturing sectors'),
        shortTitles: [t('行业方案：制造业出海 GEO', 'Industry plans: GEO by sector')],
        description: t(
          '按行业组织的出海 GEO 方案：制造业、光伏、储能、机械、汽配、PCB、医疗、环保、智慧停车、电子元器件、轨道交通与机场设备。写清该准备哪些资料、我们怎么做。',
          'GEO plans for eleven sectors, including manufacturing, solar, energy storage, machinery, smart parking, electronic components and rail and airport equipment.'
        ),
      };
    case 'solution': {
      const id = findSolution(route.slug)!.id;
      const s = solutionList(lang).find((item) => item.id === id)!;
      const roles = s.overseasDecisionMakers.map((d) => d.role).join(t('、', ', '));
      return {
        title: s.seo?.title ?? s.name,
        // 手写的 SEO 描述不足下限时，补一句页面里写了的内容：各类海外决策者关注什么、常问什么
        description: fillToMin(
          s.seo?.description ??
            clip(
              t(`${s.description}写清${roles}各自关注什么、海外买家常问的问题与推荐的内容形式。`, `${s.description} What ${roles} each look for, the questions overseas buyers ask, and the content formats that answer them.`),
              max
            ),
          lang,
          [
            t(`写清${roles}各自关注什么、海外买家常问的问题与推荐的内容形式。`, 'Includes the questions each buyer role asks.'),
            t('附海外买家常问的问题与推荐的内容形式，并写明各类决策者的关注点。', 'Includes buyer questions by role.'),
            t('附海外买家常问的问题与推荐的内容形式。', 'Includes buyer questions.'),
          ]
        ),
      };
    }
    case 'academy':
      return {
        title: t(`出海学院：${COURSE_COUNT_CN}门公开课，讲透独立站、SEO 与 GEO`, `Export Academy: ${COURSE_COUNT_EN.toLowerCase()} open courses on websites, SEO and GEO`),
        shortTitles: [t(`出海学院：独立站、SEO 与 GEO 公开课`, `Export Academy: open courses on websites, SEO and GEO`)],
        description: t(
          '面向出海企业决策者、外贸总监与技术负责人的公开课：带视频、案例、误区与课后自测，按角色给出学习路径，学完能判断自己的公司应该先做哪一件事。',
          'Open courses for export decision-makers, export directors and technical leads, with videos, cases, misconceptions and quizzes, plus learning paths by role.'
        ),
      };
    case 'course': {
      const id = findCourse(route.slug)!.id;
      const c = courseList(lang).find((item) => item.id === id)!;
      const [short, tagline] = c.title.split('——');
      const override = COURSE_SEO[route.slug]?.[lang];
      return {
        title: override?.title ?? `${courseLabel(short, lang)}${t('：', ': ')}${tagline ?? short}`,
        shortTitles: [t(`${courseLabel(short, lang)}｜出海学院`, `Export Academy: ${courseLabel(short, lang)}`)],
        description: override?.description ?? clip(`${c.subtitle}${t(`共 ${lessonCount(c)} 节课，适合${c.targetAudience}。`, ` ${lessonCount(c)} lessons for ${c.targetAudience}.`)}`, max),
      };
    }
    case 'lesson': {
      const found = findLesson(route.course, route.slug)!;
      const c = courseList(lang).find((item) => item.id === found.course.id)!;
      const lesson = c.modules.flatMap((m) => m.lessons).find((l) => l.id === found.lesson.id)!;
      const course = courseLabel(c.title.split('——')[0], lang);
      const bare = stripNumber(lesson.title);
      return {
        title: `${lesson.title}${t('｜', ' | ')}${course}`,
        shortTitles: [`${bare}${t('｜', ' | ')}${course}`, bare],
        // 课时页的描述取课程摘要；摘要偏短时用所属课程与总课时补足（Bing 按字符数判断描述过短）。
        // 只在低于下限时追加，且追加后不超过 clip 的上限，避免把正常长度的摘要改长。
        description: clip(
          fillToMin(lesson.summary, lang, [
            t(`本课约 ${lesson.durationMinutes} 分钟，适合${c.targetAudience}。`, ` About ${lesson.durationMinutes} minutes, for ${c.targetAudience}.`),
            t(`本课属《${course}》，共 ${lessonCount(c)} 节。`, ` Part of the ${course}, one of ${lessonCount(c)} lessons.`),
            t('含视频、案例与课后自测。', ' With video, cases and a short quiz.'),
          ]),
          max
        ),
      };
    }
    case 'insights':
      return {
        title: t('GEO 洞察：出海 SEO 与 GEO 的方法、数据与实操', 'GEO insights: methods, data and practice for export SEO and GEO'),
        shortTitles: [t('GEO 洞察：出海 SEO 与 GEO 实操文章', 'GEO insights: export SEO and GEO methods and data')],
        description: t(
          '写给出海企业决策者与市场负责人的 SEO、GEO 实操文章：GEO 与 SEO 的区别、AI 可见性怎么测、怎么选 GEO 服务商，以及光伏、储能、机械等行业的做法。',
          'Practical SEO and GEO articles for export decision-makers: GEO vs SEO, how to measure AI visibility, how to choose a GEO agency, and guides by industry.'
        ),
      };
    case 'insight': {
      const item = findInsight(route.slug)!;
      const content = item[lang];
      return {
        title: content.title,
        shortTitles: content.seoTitle ? [content.seoTitle] : undefined,
        description: clip(fillToMin(content.description, lang, [content.answer]), max),
        article: { publishedTime: item.publishedAt, modifiedTime: item.updatedAt },
        keywords: item.keywords[lang],
      };
    }
    case 'glossary':
      return {
        title: t('出海 SEO、GEO 与 AI 术语百科', 'Glossary of export SEO, GEO and AI terms'),
        description: t(
          '用一问一答讲清 GEO、AEO、AI Overviews、结构化数据、hreflang、AI 爬虫等出海获客术语：一句话定义、详细解释、案例与常见误区。',
          'GEO, AEO, AI Overviews, structured data, hreflang, AI crawlers and more, explained as questions and answers: a one-line definition, an example and pitfalls.'
        ),
      };
    case 'term': {
      const id = findTerm(route.slug)!.id;
      const term = glossaryList(lang).find((item) => item.id === id)!;
      // 「什么是 X？为什么……？」这类两问的标题放不下时，只留第一问
      const first = term.questionTitle.split(lang === 'en' ? /, and /i : /？(?=.)/)[0];
      const short = first === term.questionTitle ? [] : [`${first}${t('？', '?')}`];
      return { title: term.questionTitle, shortTitles: short, description: clip(fillToMin(term.oneLineDefinition, lang, [term.detailedExplanation, term.realWorldExample]), max) };
    }
    case 'city': {
      const city = findCity(route.slug)!;
      return { title: pick(city.seo.title, lang), description: pick(city.seo.description, lang) };
    }
    case 'pricing':
      return {
        title: pick(PRICING_PAGE.seo.title, lang),
        description: pick(PRICING_PAGE.seo.description, lang),
      };
    case 'providers':
      return {
        title: pick(PROVIDERS_PAGE.seo.title, lang),
        description: pick(PROVIDERS_PAGE.seo.description, lang),
      };
    case 'platforms':
      return {
        title: pick(PLATFORMS_PAGE.seo.title, lang),
        shortTitles: [t('ChatGPT、Perplexity、Gemini 怎么优化', 'ChatGPT SEO and AI platform optimization')],
        description: pick(PLATFORMS_PAGE.seo.description, lang),
      };
    case 'audit':
      return {
        title: t('免费 AI 可见性测评：提交品牌，我们完成并交付报告', 'Free AI visibility audit: apply, we run it and deliver the report'),
        shortTitles: [t('免费 AI 可见性测评：提交申请，顾问完成测评', 'Free AI visibility audit: apply and our team runs it')],
        description: t(
          '免费 AI 可见性测评：提交官网或品牌名，我们以海外买家身份向 ChatGPT、Perplexity、Gemini 提问，统计提及与引用，并检查官网能否被 AI 读取。完成后联系你交付报告。',
          'Free AI visibility audit: apply with your site or brand. Our team asks ChatGPT, Perplexity and Gemini buyer-style questions, then scores mentions and citations. We check AI readability and deliver the report.'
        ),
      };
    case 'about':
      return {
        absoluteTitle: true,
        title: t(
          `关于${BRAND.zh}｜深圳 GEO 定制化服务团队与企业主体`,
          `About ${BRAND.en} | Shenzhen Custom GEO Specialist`
        ),
        shortTitles: [
          t(`关于${BRAND.zh}（${BRAND.en}）｜深圳 GEO 服务团队`, `About ${BRAND.en} (${BRAND.zh})`),
        ],
        description: t(
          `${BRAND.zh}（${BRAND.en}）是深圳的 GEO 定制化服务专家，提供${svcList}服务。公司信息、做事原则、创始人、案例与联系方式。`,
          `${BRAND.en} (${BRAND.zh}) is a Shenzhen custom GEO specialist for Chinese exporters: ${svcList}. Company facts.`
        ),
      };
    case 'privacy':
      return {
        title: t(`隐私政策与数据使用说明｜${BRAND.zh}`, `Privacy policy and data use | ${BRAND.en}`),
        description: t(
          `${BRAND.zh}（${BRAND.en}）如何收集、使用与保护您通过本网站提交的信息：免费 AI 可见性测评、预约咨询与客户后台的数据处理方式，以及您的权利与企业联系邮箱。`,
          `How ${BRAND.en} collects, uses and protects what you submit: the free AI visibility audit, bookings and the client console, plus your rights and our company email.`
        ),
      };
    case 'configurator':
      return {
        title: t('方案规划：组合出海服务，查看周期、排期与交付物', 'Project planner: combine services and see timelines and deliverables'),
        shortTitles: [t('方案规划：查看出海项目的周期与交付物', 'Project planner: export project timelines and deliverables')],
        description: t(
          `按企业规模自由组合${svcList}，实时看到交付周期、阶段排期与交付物清单，再预约一次方案诊断会。`,
          `Combine GEO, export websites, Google SEO and AI customer service, and see the delivery timeline, phases and deliverables for your company, then book a call.`
        ),
      };
    case 'deal-room':
      return { title: t('方案空间', 'Project room'), description: t('行动计划、答疑与在线签约。', 'Action plan, Q&A and online contract signing.') };
    case 'login':
      return { title: '客户登录', description: '云端智荐客户后台登录。' };
    case 'console':
      return { title: '客户后台', description: '云端智荐客户后台。' };
  }
}

/** 页面的标题与描述；英文页命中手动短标题时把它排在候选第一位 */
export function routeMeta(route: Route, lang: Lang): PageMeta {
  const base = baseMeta(route, lang);
  const path = routePath(route);
  const override = (lang === 'en' ? EN_DESCRIPTION_OVERRIDES : ZH_DESCRIPTION_OVERRIDES)[path];
  const suffix = DESCRIPTION_SUFFIX[path]?.[lang === 'en' ? 'en' : 'zh'] ?? '';
  const source = override ?? base.description;
  const text = suffix ? `${/[。！？.!?]$/.test(source.trim()) ? source.trim() : `${source.trim()}${lang === 'en' ? '.' : '。'}`}${suffix}` : source;
  const meta: PageMeta = { ...base, metaDescription: fitDescription(text, lang) };
  if (lang !== 'en') return meta;
  const short = EN_SHORT_TITLES[path];
  if (!short) return meta;
  return { ...meta, shortTitles: [short, ...(meta.shortTitles ?? [])] };
}
