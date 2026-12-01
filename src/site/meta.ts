/**
 * 每个页面的标题与描述（服务端 generateMetadata、JSON-LD、llms.txt 共用）。
 * 标题含核心搜索词；描述分两份：description 是页面摘要（JSON-LD、llms.txt 用），
 * metaDescription 是按搜索结果摘要长度收敛后的版本（中文 65～85 字、英文 140～160 字符），
 * meta / og / twitter 上的描述只用后者。
 */
import { pick, type Lang } from '../lib/i18n';
import { caseList, solutionList } from '../data/caseStudiesData';
import { courseList } from '../data/coursesData';
import { glossaryList } from '../data/glossaryData';
import { COURSE_COUNT_CN, COURSE_COUNT_EN, SERVICE_COUNT_CN, SERVICE_COUNT_EN, SHOW_FDE } from '../lib/features';
import { BRAND } from '../lib/site';
import { PROVIDERS_PAGE } from '../data/providersData';
import { PRICING_PAGE } from '../data/pricingData';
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
        'GEO 优化培训课程：从 AI 如何挑选供应商、怎么测品牌在 AI 里的位置，到六步闭环落地与自测方法，共 36 节课，适合出海企业决策者、市场总监与外贸负责人。',
    },
    en: {
      title: 'GEO training course: get AI to name you in answers',
      description:
        'A GEO training course: how AI picks suppliers, how to measure your position inside AI, and how to run the six-step loop, with 36 lessons for export decision-makers.',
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
    'Run an export SEO project: Google standards, keyword mapping, the E-E-A-T framework and how to measure results, in 31 lessons for export marketing leads.',
  '/academy/geo/c-1-1':
    'Buyers used to open ten pages and filter by hand. AI now gives three to five recommended suppliers with reasons. Not being in the answer means being invisible.',
  '/academy/geo/c-1-2':
    'SEO aims to rank on the results page; GEO aims to be quoted as a recommended option inside the AI answer. This lesson explains how the two work together.',
  '/academy/website/a-1-4':
    'The cost structure of an export website, the two-to-three-month delivery rhythm and five acceptance criteria, so an owner can decide in fifteen minutes.',
};

const EN_SHORT_TITLES: Record<string, string> = {
  '/services/geo': 'GEO services for Chinese manufacturers',
  '/services/seo-website': 'Export SEO and B2B website development',
  '/services/ai-customer-service': 'AI customer service for exporters',
  '/audit': 'Free AI visibility audit and checker',
  '/solutions/environmental': 'Environmental tech export plan',
  '/solutions/manufacturing': 'GEO for Chinese manufacturers and factories',
  '/solutions/solar-pv': 'GEO for solar manufacturers and exporters',
  '/solutions/energy-storage': 'GEO for energy storage and battery exporters',
  '/solutions/machinery': 'GEO for machinery and machine tool exporters',
  '/solutions/auto-parts': 'GEO for auto parts and aftermarket suppliers',
  '/solutions/pcb-electronics': 'GEO for PCB and electronics manufacturers',
  '/academy/ai-customer-service': 'Export Academy: AI customer service course',
  '/academy/website/a-1-1': 'Independent site vs platform store',
  '/academy/website/a-7-4': 'Aikang case: one week of dashboard data',
  '/academy/seo/b-3-5': 'How Taining built 60 English keyword groups',
  '/academy/geo/c-1-1': 'Buyers now ask AI for a shortlist',
  '/academy/geo/c-3-1': 'The six-step GEO loop, step by step',
  '/academy/geo/c-10-2': "How Aikang's 47 and 95 scores were measured",
  '/academy/ai-customer-service/d-9-2': 'Cost of a missed enquiry',
};

export interface PageMeta {
  title: string;
  /** 页面描述（页面正文的摘要），JSON-LD 与 llms.txt 用它，按正文完整给出 */
  description: string;
  /**
   * 搜索结果里的 meta description / og:description：在 description 基础上收敛到搜索引擎摘要长度
   * （中文 65～85 字、英文 140～160 字符）。优先在句末断开，断不开才截断加省略号。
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

/**
 * 描述不足下限时按顺序追加补充句，直到达到下限。
 * 用于课时这类摘要偏短、又不能再改正文的页面；只在低于下限时追加，不会把正常长度的描述改长。
 */
const fillToMin = (text: string, min: number, ...fills: string[]) => {
  let out = text.trim();
  for (const fill of fills) {
    if ([...out].length >= min) break;
    out += fill;
  }
  return out;
};

/**
 * 把描述收敛到搜索结果摘要的长度：中文 65～85 字、英文 140～160 字符。
 * 超长时先在句末断开（不加省略号），句子仍超过上限时按英文单词 / 中文字符截断并加省略号。
 * 过短时原样返回，由内容层补足——这里不硬凑。
 */
const fitDescription = (text: string, lang: Lang) => {
  const min = lang === 'en' ? 140 : 65;
  const max = lang === 'en' ? 160 : 85;
  const clean = text.replace(/\s+/g, ' ').trim();
  const width = (value: string) => [...value].length;
  if (width(clean) <= max) return clean;
  let atSentence = -1;
  for (const match of clean.matchAll(/[。！？!?]|\.(?=\s|$)/g)) {
    const end = (match.index ?? 0) + match[0].length;
    if (width(clean.slice(0, end)) <= max) atSentence = end;
  }
  if (atSentence > 0 && width(clean.slice(0, atSentence)) >= min) return clean.slice(0, atSentence).trim();
  let cut = clean.slice(0, max - 1);
  if (lang === 'en') {
    const space = cut.lastIndexOf(' ');
    if (space > max * 0.6) cut = cut.slice(0, space);
  } else {
    // 中文描述里可能夹着英文词（如 Authoritativeness），别把单词截一半
    cut = cut.replace(/[A-Za-z0-9]+$/, '');
  }
  return `${cut.replace(/[\s（(（,，、;；:：]+$/u, '')}…`;
};

/** 课时标题去掉开头的编号（如「1.1 」），编号对搜索没有帮助 */
const stripNumber = (title: string) => title.replace(/^\d+(\.\d+)*\s+/, '');

/** 中文与英文、数字之间加空格：「GEO课程」→「GEO 课程」 */
const courseLabel = (short: string, lang: Lang) => (lang === 'en' ? `${short} course` : /[A-Za-z0-9]$/.test(short) ? `${short} 课程` : `${short}课程`);

/** 客户名形如「爱康医疗 (AK Medical)」，取主名 */
const primaryName = (name: string) => name.replace(/\s*\(.*\)$/, '');

function baseMeta(route: Route, lang: Lang): Omit<PageMeta, 'metaDescription'> {
  const t = (zh: string, en: string) => (lang === 'en' ? en : zh);
  const max = lang === 'en' ? 165 : 95;
  const svcList = SHOW_FDE ? t('出海 GEO、SEO 与建站、AI 客服与 FDE 驻场', 'GEO, SEO and website, AI customer service and FDE on-site engineering') : t('出海 GEO、SEO 与建站、AI 客服', 'GEO, SEO and website, and AI customer service');
  // 英文描述限 160 字符，用短一些的服务列表
  const svcShort = SHOW_FDE ? t(svcList, 'GEO, SEO and website, AI customer service and FDE') : svcList;

  switch (route.kind) {
    case 'home':
      return {
        absoluteTitle: true,
        // 标题按 GEO/AI-Ready 高转化词重写：英文主推 AI Search Visibility + GEO Agency，
        // 中文主推「中国制造业 GEO 生成式引擎优化 + AI 独立站」。宽度按 title.ts 的中文 30 /
        // 英文 60 约束校验（完整需求标题超长，取含核心词的合规版本），避免搜索结果里被截断。
        title: t(
          `${BRAND.zh} ChinGEO｜中国制造业 GEO 生成式引擎优化与 AI 独立站`,
          `${BRAND.en} | AI Search Visibility & GEO Agency`
        ),
        shortTitles: [
          t(
            `${BRAND.zh} ChinGEO｜制造业出海 GEO 服务商`,
            `${BRAND.en} | GEO & AI Search Visibility Agency for Manufacturers`
          ),
          t(
            `${BRAND.zh}｜免费 AI 可见性测评与外贸独立站`,
            `${BRAND.en}: GEO, AEO and AI-ready B2B websites for exporters`
          ),
        ],
        // description 用需求给的完整行业词库原文（JSON-LD 与 llms.txt 用完整版），
        // metaDescription 会由 fitDescription 收敛到搜索摘要长度。
        description: t(
          `助力中国外贸工厂与品牌抢占 ChatGPT、Perplexity 及 Google AI 推荐首屏。提供 GEO 可见度审计、外贸独立站 AI 架构重构、llms.txt 部署及多语言 AI 客服全案服务。云端智荐`,
          `Boost your brand citations on ChatGPT, Perplexity, and Google AI Overviews. ChinGEO provides Generative Engine Optimization (GEO), AI-ready B2B websites, and multi-language AI agents for exporters.`
        ),
        keywords: lang === 'en'
          ? ['Generative Engine Optimization', 'GEO', 'Answer Engine Optimization', 'AEO', 'AI Search Visibility', 'AI Citation Tracking', 'B2B Export Marketing', 'llms.txt', 'China Manufacturing Sourcing']
          : ['GEO优化', '生成式引擎优化', 'AI搜索优化', '外贸独立站GEO', '品牌AI可见度', 'ChatGPT推荐优化', 'llms.txt配置', '出海AI获客'],
      };
    case 'services':
      return {
        title: t(`${SERVICE_COUNT_CN}项服务：${svcList}`, `Services: ${svcList}`),
        shortTitles: [t(`${SERVICE_COUNT_CN}项出海获客服务：${svcList}`, `Services: ${svcShort}`)],
        description: t(
          `${SERVICE_COUNT_CN}项核心服务共用同一套企业资料，各解决一类卡点：看不见、读不懂、不被信、接不住${SHOW_FDE ? '、连不上' : ''}。每项写明做什么、交什么、怎样验收，可单独选也可组合。云端智荐`,
          `${SERVICE_COUNT_EN} services on one set of company material: GEO, SEO and website, and AI customer service. Each fixes one bottleneck and states what is delivered.`
        ),
      };
    case 'service': {
      const svc = findService(route.slug)!;
      return { title: pick(svc.seo.title, lang), description: clip(pick(svc.seo.description, lang), max) };
    }
    case 'cases':
      return {
        title: t('出海案例：爱康医疗、泰宁科创的 GEO 与 SEO 实战', 'Case studies: GEO and SEO results for Chinese exporters'),
        description: t(
          '爱康医疗、泰宁科创的出海实战拆解：起点、做了什么、结果与数据口径，以及医疗器械、环保工程两个行业的出海方案、买家问题与内容清单。云端智荐',
          'How Aikang Medical and Taining Tech went overseas: the starting point, what we did, the results and the data basis, plus two industry export plans.'
        ),
      };
    case 'case': {
      const id = findCase(route.slug)!.id;
      const c = caseList(lang).find((item) => item.id === id)!;
      return {
        title: t(`${primaryName(c.clientName)}出海案例：${c.industry}`, `${primaryName(c.clientName)} case study: ${c.industry}`),
        shortTitles: [t(`${primaryName(c.clientName)}出海案例：${c.industry.split(' · ')[0]}`, `${primaryName(c.clientName)} case study: ${c.industry.split(' · ')[0]}`)],
        description: clip(`${c.results.directOutcome}${t('目标市场：', ' Target market: ')}${c.targetMarket}${t('。', '.')}`, max),
      };
    }
    case 'solutions':
      return {
        title: t('8 个行业方案：制造业出海 GEO', 'Industry plans: GEO for eight manufacturing sectors'),
        shortTitles: [t('行业方案：制造业出海 GEO', 'Industry plans: GEO by sector')],
        description: t(
          '按行业组织的出海 GEO 方案：制造业、光伏、储能、机械设备、汽车零部件、PCB 电子、医疗器械与环保市政工程。写清这类企业该准备哪些可核验的资料、我们怎么做。',
          'GEO industry plans for manufacturing, solar, storage, machinery, auto parts, PCB, medical devices and environmental engineering: what to prepare and how we work.'
        ),
      };
    case 'solution': {
      const id = findSolution(route.slug)!.id;
      const s = solutionList(lang).find((item) => item.id === id)!;
      const roles = s.overseasDecisionMakers.map((d) => d.role).join(t('、', ', '));
      return {
        title: s.seo?.title ?? s.name,
        description:
          s.seo?.description ??
          clip(
            t(`${s.description}写清${roles}各自关注什么、海外买家常问的问题与推荐的内容形式。`, `${s.description} What ${roles} each look for, the questions overseas buyers ask, and the content formats that answer them.`),
            max
          ),
      };
    }
    case 'academy':
      return {
        title: t(`出海学院：${COURSE_COUNT_CN}门公开课，讲透独立站、SEO 与 GEO`, `Export Academy: ${COURSE_COUNT_EN.toLowerCase()} open courses on websites, SEO and GEO`),
        shortTitles: [t(`出海学院：独立站、SEO 与 GEO 公开课`, `Export Academy: open courses on websites, SEO and GEO`)],
        description: t(
          '面向出海企业决策者、外贸总监与技术负责人的公开课：带视频、案例、误区与课后自测，按角色给出学习路径，学完能判断该先做什么。云端智荐',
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
        description: override?.description ?? clip(`${c.subtitle}${t(`共 ${c.totalLessons} 节课，适合${c.targetAudience}。`, ` ${c.totalLessons} lessons for ${c.targetAudience}.`)}`, max),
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
          fillToMin(
            lesson.summary,
            lang === 'en' ? 140 : 65,
            t(
              `本课属《${course}》，共 ${c.totalLessons} 节。`,
              ` Part of the ${course}, one of ${c.totalLessons} lessons.`
            ),
            t('含视频、案例与课后自测。', ' With video, cases and a short quiz.')
          ),
          max
        ),
      };
    }
    case 'insights':
      return {
        title: t('GEO 洞察：出海 SEO 与 GEO 的方法、数据与实操', 'GEO insights: methods, data and practice for export SEO and GEO'),
        shortTitles: [t('GEO 洞察：出海 SEO 与 GEO 实操文章', 'GEO insights: export SEO and GEO methods and data')],
        description: t(
          '写给出海企业决策者与市场负责人的 SEO、GEO 实操文章：GEO 与 SEO 的区别、AI 可见性怎么测、llms.txt 怎么写。云端智荐',
          'Practical SEO and GEO articles for export decision-makers and marketing leads: GEO vs SEO, how to measure AI visibility, and how to write llms.txt.'
        ),
      };
    case 'insight': {
      const item = findInsight(route.slug)!;
      const content = item[lang];
      return {
        title: content.title,
        shortTitles: content.seoTitle ? [content.seoTitle] : undefined,
        description: clip(content.description, max),
        article: { publishedTime: item.publishedAt, modifiedTime: item.updatedAt },
        keywords: item.keywords[lang],
      };
    }
    case 'glossary':
      return {
        title: t('出海 SEO、GEO 与 AI 术语百科', 'Glossary of export SEO, GEO and AI terms'),
        description: t(
          '用一问一答讲清 GEO、AEO、AI Overviews、结构化数据、hreflang、AI 爬虫等出海获客术语：一句话定义、详细解释、案例与常见误区。云端智荐',
          'GEO, AEO, AI Overviews, structured data, hreflang, AI crawlers and more, explained as questions and answers: a one-line definition, an example and pitfalls.'
        ),
      };
    case 'term': {
      const id = findTerm(route.slug)!.id;
      const term = glossaryList(lang).find((item) => item.id === id)!;
      // 「什么是 X？为什么……？」这类两问的标题放不下时，只留第一问
      const first = term.questionTitle.split(lang === 'en' ? /, and /i : /？(?=.)/)[0];
      const short = first === term.questionTitle ? [] : [`${first}${t('？', '?')}`];
      return { title: term.questionTitle, shortTitles: short, description: clip(term.oneLineDefinition, max) };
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
    case 'audit':
      return {
        title: t('免费 AI 可见性检测：ChatGPT、Perplexity、Gemini 会推荐你的品牌吗？', 'Free AI visibility audit: do ChatGPT, Perplexity and Gemini recommend your brand?'),
        shortTitles: [t('免费 AI 可见性检测：AI 会推荐你的品牌吗？', 'Free AI visibility audit and checker: does ChatGPT recommend you?')],
        description: t(
          '免费 AI 可见性检测：输入官网或品牌名，以海外买家身份向 ChatGPT、Perplexity、Gemini 提问，统计提及与引用，检查官网能否被 AI 读取。云端智荐',
          'Free AI visibility check: enter a site or brand, ask ChatGPT, Perplexity and Gemini buyer-style questions, then score mentions, citations and site readability.'
        ),
      };
    case 'about':
      return {
        absoluteTitle: true,
        title: t(
          `关于${BRAND.zh}｜深圳 B2B 出海 GEO 团队与企业主体`,
          `About ${BRAND.en} | Shenzhen B2B Export GEO Team`
        ),
        shortTitles: [
          t(`关于${BRAND.zh}（${BRAND.en}）｜深圳出海 GEO 团队`, `About ${BRAND.en} (${BRAND.zh})`),
        ],
        description: t(
          `${BRAND.zh}（${BRAND.en}）是专注中国 B2B 出海 GEO 的服务商，提供${svcList}服务。公司信息、做事原则、创始人、案例与联系方式。`,
          `${BRAND.en} (${BRAND.zh}) is a GEO specialist for Chinese B2B exporters: ${svcShort}. Company facts, founder, cases and contacts.`
        ),
      };
    case 'privacy':
      return {
        title: t(`隐私政策与数据使用说明｜${BRAND.zh}`, `Privacy policy and data use | ${BRAND.en}`),
        description: t(
          `${BRAND.zh}（${BRAND.en}）如何收集、使用与保护您通过本网站提交的信息：免费 AI 可见性测评、预约咨询与客户后台的数据处理方式，以及您的权利与企业联系邮箱。`,
          `How ${BRAND.en} (${BRAND.zh}) collects, uses and protects the information you submit: the free AI visibility audit, bookings, the client console, your rights and our company email.`
        ),
      };
    case 'configurator':
      return {
        title: t('方案规划：组合出海服务，查看周期、排期与交付物', 'Project planner: combine services and see timelines and deliverables'),
        shortTitles: [t('方案规划：查看出海项目的周期与交付物', 'Project planner: export project timelines and deliverables')],
        description: t(
          `按企业规模自由组合${svcList}，实时看到交付周期、阶段排期与交付物清单，再预约一次方案诊断会。云端智荐`,
          `Combine GEO, SEO and website, and AI customer service; see the delivery timeline, phased schedule and deliverables for your scale, then book a diagnostic call.`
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
  const override = lang === 'en' ? EN_DESCRIPTION_OVERRIDES[path] : undefined;
  const meta: PageMeta = { ...base, metaDescription: fitDescription(override ?? base.description, lang) };
  if (lang !== 'en') return meta;
  const short = EN_SHORT_TITLES[path];
  if (!short) return meta;
  return { ...meta, shortTitles: [short, ...(meta.shortTitles ?? [])] };
}
