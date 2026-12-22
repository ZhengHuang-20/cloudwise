/**
 * 每个页面的 JSON-LD 结构化数据（schema.org），由服务端页面输出到 HTML。
 * 全站共用 Organization 与 WebSite（固定 @id），各页面再加 WebPage、BreadcrumbList 与内容类型
 * （Service、Article、Course、VideoObject、DefinedTerm、FAQPage 等）。不输出任何金额：唯一的 offers 是公开课的
 * `category: 'Free'`（Google 的课程富结果要求写明免费还是付费），不带 price。
 */
import { pick, type Lang } from '../lib/i18n';
import { stripInline } from '../lib/markdown';
import { caseList, solutionList } from '../data/caseStudiesData';
import { courseList } from '../data/coursesData';
import { glossaryList } from '../data/glossaryData';
import { SERVICES } from '../data/servicesData';
import { INSIGHTS, INSIGHT_TOPIC_LABEL } from '../data/insights';
import { HOME_FAQS } from '../data/homeFaqs';
import { PROVIDERS_PAGE } from '../data/providersData';
import { PLATFORMS_PAGE } from '../data/platformsData';
import { PRICING_PAGE } from '../data/pricingData';
import { findCity } from '../data/citiesData';
import { VIDEO_META, videoPoster } from '../data/videoMeta';
import { AUTHORS, type AuthorId } from '../data/authors';
import {
  ALTERNATE_NAMES,
  BILIBILI_VIDEOS,
  BRAND,
  COMPANY,
  DISAMBIGUATION,
  LANG_ORIGIN,
  SAME_AS,
  SITE_MODE,
  SITE_URL,
  TAGLINE,
  ZH_CANONICAL,
  absoluteUrl,
  pageUrl,
} from '../lib/site';
import { routeMeta } from './meta';
import { splitName, splitTitle } from '../lib/labels';
import { SERVICE_IDENTITY } from '../components/ui/serviceIdentity';
import { ogImagePath } from './ogPath';
import {
  courseSlug,
  findCase,
  findCourse,
  findInsight,
  findLesson,
  findService,
  findSolution,
  findTerm,
  caseSlug,
  lessonPath,
  localizePath,
  routeModified,
  routePath,
  solutionSlug,
  termSlug,
  type Route,
} from './routes';

type Json = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const personId = (id: AuthorId) => `${SITE_URL}/#${id}`;
const GLOSSARY_SET_ID = (lang: Lang) => `${pageUrl('/glossary', lang)}#termset`;

const inLanguage = (lang: Lang) => (lang === 'en' ? 'en' : 'zh-CN');
const url = (path: string, lang: Lang) => pageUrl(path, lang);
const orgRef = { '@id': ORG_ID };

/**
 * 两个官网是同一家公司：中文站 yunduanzhijian.com（ICP 备案，面向国内）与英文站 chingeo.com。
 * 每个站的 Organization 都用自己的域名（@id、url），再在 sameAs 里写上另一个站，让搜索引擎与 AI 把两者认成同一个实体。
 * 中文站还没上线（chingeo.com 的 ZH_CANONICAL 仍是 self）时不写它，避免指向打不开的地址。
 */
export const SISTER_SITE: string | null = SITE_MODE === 'zh-only' ? LANG_ORIGIN.en : ZH_CANONICAL === 'cn' ? LANG_ORIGIN.zh : null;

function organization(lang: Lang): Json {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: pick(BRAND, lang),
    alternateName: ALTERNATE_NAMES.filter((n) => n !== pick(BRAND, lang)),
    legalName: COMPANY.legalName.zh,
    taxID: COMPANY.creditCode,
    identifier: { '@type': 'PropertyValue', propertyID: '统一社会信用代码', value: COMPANY.creditCode },
    foundingDate: COMPANY.foundingDate,
    address: {
      '@type': 'PostalAddress',
      addressCountry: COMPANY.address.country,
      addressRegion: COMPANY.address.region,
      addressLocality: COMPANY.address.locality,
      streetAddress: COMPANY.address.street,
    },
    email: COMPANY.email,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/logo-mark.png'), width: 235, height: 204 },
    description: pick(TAGLINE, lang),
    disambiguatingDescription: pick(DISAMBIGUATION, lang),
    knowsLanguage: ['zh-CN', 'en'],
    // 只写真实提供的能力；不要单独写「GEO」（会和地理信息混淆），也不要写 sourcing 这类会把实体带偏的词
    knowsAbout: [
      'GEO services for Chinese exporters',
      'B2B export websites',
      'Search Engine Optimization (SEO)',
      'Generative Engine Optimization (GEO)',
      'Answer Engine Optimization (AEO)',
      'AI search visibility',
      'Social media management',
      'Structured data (JSON-LD)',
      'AI customer service',
    ],
    // 创始人：完整的 Person 节点在关于页与文章页输出，这里带上姓名，保证单独读这个节点也成立
    founder: { '@type': 'Person', '@id': personId('founder'), name: pick(AUTHORS.founder.name, lang), url: url('/about', lang) },
    areaServed: ['CN', 'Worldwide'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: COMPANY.email,
      areaServed: 'CN',
      availableLanguage: ['zh-CN', 'en'],
    },
    sameAs: SISTER_SITE ? [SISTER_SITE, ...SAME_AS] : SAME_AS,
  };
}

/** 署名作者（人物）：关于页与文章页都输出完整节点，Article.author 引用它的 @id。品牌专栏直接引用站点 Organization。 */
function person(id: AuthorId, lang: Lang): Json {
  const p = AUTHORS[id];
  if (p.kind !== 'person') throw new Error(`author ${id} is not a person`);
  return {
    '@type': 'Person',
    '@id': personId(id),
    name: pick(p.name, lang),
    alternateName: lang === 'en' ? p.name.zh : p.name.en,
    jobTitle: pick(p.title, lang),
    description: pick(p.intro, lang),
    knowsAbout: p.knowsAbout,
    sameAs: p.sameAs,
    worksFor: orgRef,
    url: url('/about', lang),
  };
}

function website(lang: Lang): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: pick(BRAND, lang),
    alternateName: lang === 'en' ? BRAND.zh : BRAND.en,
    url: SITE_URL,
    inLanguage: ['zh-CN', 'en'],
    publisher: orgRef,
  };
}

/**
 * 面包屑：名称与页面上 Breadcrumbs 组件显示的文字逐项一致（结构化数据要与可见内容一致，
 * scripts/seo-qa.ts 的 breadcrumb-mismatch 规则会核对）。当前页用页面上的短名，而不是 <title> 里的长标题；
 * 没有可见面包屑的一级页面（服务、案例、学院等）用与详情页中间层一致的栏目名。
 */
export function crumbs(route: Route, lang: Lang): { name: string; path: string }[] {
  const t = (zh: string, en: string) => (lang === 'en' ? en : zh);
  const home = { name: t('首页', 'Home'), path: '/' };
  const path = routePath(route);
  const here = (name: string) => ({ name, path });
  const services = { name: t('服务', 'Services'), path: '/services' };
  const academy = { name: t('出海学院', 'Export Academy'), path: '/academy' };
  switch (route.kind) {
    case 'home':
      return [];
    case 'services':
      return [home, here(services.name)];
    case 'service': {
      const identity = SERVICE_IDENTITY[findService(route.slug)!.key];
      return [home, services, here(t(identity.name, identity.nameEn))];
    }
    case 'cases':
      return [home, here(t('案例', 'Cases'))];
    case 'case': {
      const id = findCase(route.slug)!.id;
      const c = caseList(lang).find((item) => item.id === id)!;
      return [home, { name: t('案例', 'Cases'), path: '/cases' }, here(splitName(c.clientName).primary)];
    }
    case 'solutions':
      return [home, services, here(t('行业方案', 'Industry plans'))];
    case 'solution': {
      const id = findSolution(route.slug)!.id;
      const s = solutionList(lang).find((item) => item.id === id)!;
      return [home, services, { name: t('行业方案', 'Industry plans'), path: '/solutions' }, here(s.name)];
    }
    case 'providers':
      return [home, services, here(pick(PROVIDERS_PAGE.h1, lang))];
    case 'platforms':
      return [home, services, here(pick(PLATFORMS_PAGE.h1, lang))];
    case 'pricing':
      return [home, services, here(pick(PRICING_PAGE.h1, lang))];
    case 'city':
      return [home, services, here(pick(findCity(route.slug)!.city, lang))];
    case 'academy':
      return [home, here(academy.name)];
    case 'course': {
      const id = findCourse(route.slug)!.id;
      const course = courseList(lang).find((c) => c.id === id)!;
      return [home, academy, here(splitTitle(course.title).short)];
    }
    case 'lesson': {
      const found = findLesson(route.course, route.slug)!;
      const course = courseList(lang).find((c) => c.id === found.course.id)!;
      const lesson = course.modules.flatMap((m) => m.lessons).find((l) => l.id === found.lesson.id)!;
      return [home, academy, { name: splitTitle(course.title).short, path: `/academy/${route.course}` }, here(lesson.title)];
    }
    case 'insights':
      return [home, here(t('GEO 洞察', 'GEO insights'))];
    case 'insight':
      return [home, { name: t('GEO 洞察', 'GEO insights'), path: '/insights' }, here(findInsight(route.slug)![lang].title)];
    case 'glossary':
      return [home, here(t('术语百科', 'Glossary'))];
    case 'term': {
      const id = findTerm(route.slug)!.id;
      const term = glossaryList(lang).find((item) => item.id === id)!;
      return [home, { name: t('术语百科', 'Glossary'), path: '/glossary' }, here(term.term)];
    }
    case 'audit':
      return [home, here(t('AI 可见性测评', 'AI visibility audit'))];
    case 'about':
      return [home, here(t(`关于${BRAND.zh}`, `About ${BRAND.en}`))];
    case 'privacy':
      return [home, here(t('隐私政策', 'Privacy policy'))];
    case 'configurator':
      return [home, here(t('方案规划', 'Project planner'))];
    default:
      return [home, here(routeMeta(route, lang).title)];
  }
}

const faqPage = (pageUrl: string, items: { q: string; a: string }[]): Json => ({
  '@type': 'FAQPage',
  '@id': `${pageUrl}#faq`,
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    // 数据里的答案可能带 [文字](/路径) 链接，结构化数据只要纯文本
    acceptedAnswer: { '@type': 'Answer', text: stripInline(item.a) },
  })),
});

const itemList = (id: string, items: { name: string; url: string }[]): Json => ({
  '@type': 'ItemList',
  '@id': id,
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })),
});

/** 正文字数：中文按汉字计，英文按单词计（去掉 Markdown 标记与链接地址） */
const wordCount = (markdown: string, lang: Lang) => {
  const text = markdown.replace(/\]\([^)]*\)/g, ' ').replace(/[#>*|\[\]-]/g, ' ');
  return lang === 'en' ? text.split(/\s+/).filter(Boolean).length : (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
};

/** 页面主体内容的结构化数据 */
function mainEntities(route: Route, lang: Lang, pageUrl: string): Json[] {
  const meta = routeMeta(route, lang);
  switch (route.kind) {
    case 'home':
    case 'services':
      return [
        {
          '@type': 'ItemList',
          '@id': `${pageUrl}#services`,
          itemListElement: SERVICES.map((svc, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: url(`/services/${svc.slug}`, lang),
            name: pick(svc.title, lang),
          })),
        },
        // 首页只列服务清单（ItemList 指向各服务页），Service 实体只在 /services/<slug> 定义一次，避免同一服务出现两个 @id
        ...(route.kind === 'home'
          ? [
              faqPage(pageUrl, HOME_FAQS.map((f) => ({ q: pick(f.q, lang), a: pick(f.a, lang) }))),
            ]
          : []),
      ];
    case 'cases':
      return [
        itemList(`${pageUrl}#cases`, [
          ...caseList(lang).map((c) => ({ name: c.clientName, url: url(`/cases/${caseSlug(c.id)}`, lang) })),
          ...solutionList(lang).map((s) => ({ name: s.name, url: url(`/solutions/${solutionSlug(s.id)}`, lang) })),
        ]),
      ];
    case 'service': {
      const svc = findService(route.slug)!;
      return [
        {
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          name: pick(svc.title, lang),
          serviceType: pick(svc.seo.title, lang),
          description: pick(svc.desc, lang),
          provider: orgRef,
          areaServed: 'Worldwide',
          audience: { '@type': 'BusinessAudience', name: lang === 'en' ? 'Chinese manufacturers going global' : '出海的中国制造企业' },
          url: pageUrl,
        },
        faqPage(
          pageUrl,
          svc.faqs.map((f) => ({ q: pick(f.q, lang), a: pick(f.a, lang) }))
        ),
      ];
    }
    case 'case': {
      const id = findCase(route.slug)!.id;
      const c = caseList(lang).find((item) => item.id === id)!;
      return [
        {
          '@type': 'Article',
          '@id': `${pageUrl}#article`,
          headline: meta.title,
          description: meta.description,
          about: { '@type': 'Organization', name: c.clientName },
          articleSection: lang === 'en' ? 'Case studies' : '出海案例',
          dateModified: routeModified(route),
          image: absoluteUrl(ogImagePath(route, lang)),
          author: orgRef,
          publisher: orgRef,
          inLanguage: inLanguage(lang),
          mainEntityOfPage: pageUrl,
        },
      ];
    }
    case 'solutions':
      return [
        {
          '@type': 'ItemList',
          '@id': `${pageUrl}#plans`,
          itemListElement: solutionList(lang).map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: url(`/solutions/${solutionSlug(s.id)}`, lang),
            name: s.name,
          })),
        },
      ];
    case 'solution': {
      const id = findSolution(route.slug)!.id;
      const s = solutionList(lang).find((item) => item.id === id)!;
      // 行业方案页讲的是「我们为这个行业提供的服务」：用 Service 表述（提供方、面向的企业、服务类型），
      // 比不带发布日期的 Article 更准确，也把「云端智荐提供光伏 GEO」这层关系直接写给搜索引擎与 AI。
      // 页面没有写价格，这里也不输出 offers。
      return [
        {
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          name: s.name,
          description: s.description,
          serviceType: lang === 'en' ? 'Generative Engine Optimization (GEO) for B2B exporters' : '外贸 B2B 企业的 GEO（生成式引擎优化）',
          category: lang === 'en' ? 'Industry plan' : '行业方案',
          provider: orgRef,
          areaServed: 'Worldwide',
          audience: { '@type': 'BusinessAudience', name: lang === 'en' ? 'Chinese manufacturers going global' : '出海的中国制造企业' },
          // 方案对应的通用服务页：把行业方案和 GEO 服务连起来（完整的 Service 节点在 /services/geo）
          isRelatedTo: { '@type': 'Service', name: lang === 'en' ? 'GEO services' : 'GEO 优化服务', url: url('/services/geo', lang) },
          url: pageUrl,
        },
        ...(s.faqs?.length ? [faqPage(pageUrl, s.faqs)] : []),
      ];
    }
    case 'academy':
      return [
        {
          '@type': 'ItemList',
          '@id': `${pageUrl}#courses`,
          itemListElement: courseList(lang).map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: url(`/academy/${courseSlug(c.code)}`, lang),
            name: c.title,
          })),
        },
      ];
    case 'course': {
      const id = findCourse(route.slug)!.id;
      const c = courseList(lang).find((item) => item.id === id)!;
      const courseMinutes = c.modules.flatMap((m) => m.lessons).reduce((n, l) => n + l.durationMinutes, 0);
      return [
        {
          '@type': 'Course',
          '@id': `${pageUrl}#course`,
          name: c.title,
          description: c.subtitle,
          provider: orgRef,
          inLanguage: inLanguage(lang),
          audience: { '@type': 'Audience', audienceType: c.targetAudience },
          isAccessibleForFree: true,
          // Google 课程富结果的必填项：免费 / 付费（不带金额）与授课方式
          offers: { '@type': 'Offer', category: 'Free' },
          // 只声明「已上线」的部分：时长、大纲、课时三者同口径，避免与 courseWorkload 自相矛盾
          timeRequired: `PT${courseMinutes}M`,
          syllabusSections: c.modules.map((mod) => ({
            '@type': 'Syllabus',
            name: mod.name,
            description: mod.description,
            position: mod.index,
          })),
          hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: 'Online',
            courseWorkload: `PT${courseMinutes}M`,
          },
          hasPart: c.modules.flatMap((m) =>
            m.lessons.map((l) => ({ '@type': 'LearningResource', name: l.title, url: url(lessonPath(l.id), lang) }))
          ),
        },
      ];
    }
    case 'lesson': {
      const found = findLesson(route.course, route.slug)!;
      const course = courseList(lang).find((c) => c.id === found.course.id)!;
      const lesson = course.modules.flatMap((m) => m.lessons).find((l) => l.id === found.lesson.id)!;
      const video = VIDEO_META[lesson.id];
      const bvid = BILIBILI_VIDEOS[lesson.id];
      const entities: Json[] = [
        {
          '@type': 'LearningResource',
          '@id': `${pageUrl}#lesson`,
          name: lesson.title,
          description: lesson.summary,
          learningResourceType: 'Lesson',
          timeRequired: `PT${lesson.durationMinutes}M`,
          inLanguage: inLanguage(lang),
          isAccessibleForFree: true,
          isPartOf: { '@type': 'Course', name: course.title, url: url(`/academy/${route.course}`, lang), provider: orgRef },
          author: orgRef,
        },
      ];
      // VideoObject 只给中文课时页：片源是中文的，英文页里挂一条 inLanguage 为 zh-CN 的视频，
      // 等于告诉 Google「英文页面上的中文视频」，视频索引里这类页本就判不成观看页，不如不声明。
      // 不输出 embedUrl：player.bilibili.com 是第三方播放页而不是本站这个视频的观看页，
      // 声明它会让 Google 把视频记到那个地址上；本站 mp4 用 contentUrl 表述已足够，B 站地址放 sameAs。
      if (video && lang === 'zh') {
        entities.push({
          '@type': 'VideoObject',
          '@id': `${pageUrl}#video`,
          name: lesson.title,
          description: lesson.summary,
          thumbnailUrl: absoluteUrl(videoPoster(lesson.videoUrl)),
          contentUrl: absoluteUrl(lesson.videoUrl),
          uploadDate: `${video.uploadDate}T00:00:00+08:00`,
          duration: `PT${Math.floor(video.seconds / 60)}M${video.seconds % 60}S`,
          inLanguage: 'zh-CN',
          publisher: orgRef,
          ...(bvid ? { sameAs: `https://www.bilibili.com/video/${bvid}` } : {}),
        });
      }
      return entities;
    }
    case 'insights':
      return [
        itemList(
          `${pageUrl}#articles`,
          INSIGHTS.map((i) => ({ name: i[lang].title, url: url(`/insights/${i.slug}`, lang) }))
        ),
      ];
    case 'insight': {
      const item = findInsight(route.slug)!;
      const content = item[lang];
      // 人物署名输出完整 Person 节点；品牌专栏（Organization）直接引用站点 Organization，避免重复实体
      const authorNode = AUTHORS[item.author].kind === 'person' ? person(item.author, lang) : null;
      // 把文章挂到它真正讲的服务与术语上：AI 检索时更容易把「这篇文章」和「这项能力」连起来，
      // 也是站内 article → service / term 链接在结构化数据里的对应物。
      const aboutServices = item.relatedServices
        .map((slug) => SERVICES.find((svc) => svc.slug === slug))
        .filter((svc) => svc !== undefined)
        .map((svc) => ({
          '@type': 'Service',
          name: pick(svc.title, lang),
          description: pick(svc.oneLiner, lang),
          url: url(`/services/${svc.slug}`, lang),
          provider: orgRef,
        }));
      const mentionedTerms = item.relatedTerms
        .map((termId) => glossaryList(lang).find((term) => term.id === termId))
        .filter((term) => term !== undefined)
        .slice(0, 4);
      return [
        {
          '@type': 'Article',
          '@id': `${pageUrl}#article`,
          headline: content.title,
          description: content.description,
          abstract: content.answer,
          datePublished: item.publishedAt,
          dateModified: item.updatedAt,
          author: authorNode ? { '@id': personId(item.author) } : orgRef,
          publisher: orgRef,
          inLanguage: inLanguage(lang),
          keywords: item.keywords[lang].join(', '),
          articleSection: pick(INSIGHT_TOPIC_LABEL[item.topic], lang),
          wordCount: wordCount(`${content.answer} ${content.body}`, lang),
          mainEntityOfPage: pageUrl,
          image: absoluteUrl(ogImagePath(route, lang)),
          ...(aboutServices.length === 1 ? { about: aboutServices[0] } : aboutServices.length > 1 ? { about: aboutServices } : {}),
          ...(mentionedTerms.length > 0
            ? {
                mentions: mentionedTerms.map((term) => ({
                  '@type': 'DefinedTerm',
                  name: term.term,
                  url: url(`/glossary/${termSlug(term.id)}`, lang),
                })),
              }
            : {}),
        },
        ...(authorNode ? [authorNode] : []),
        faqPage(pageUrl, content.faqs),
      ];
    }
    case 'glossary':
      return [
        {
          '@type': 'DefinedTermSet',
          '@id': GLOSSARY_SET_ID(lang),
          name: meta.title,
          hasDefinedTerm: glossaryList(lang).map((term) => ({
            '@type': 'DefinedTerm',
            name: term.term,
            url: url(`/glossary/${termSlug(term.id)}`, lang),
          })),
        },
      ];
    case 'term': {
      const id = findTerm(route.slug)!.id;
      const term = glossaryList(lang).find((item) => item.id === id)!;
      return [
        {
          '@type': 'DefinedTerm',
          '@id': `${pageUrl}#term`,
          name: term.term,
          alternateName: term.englishTerm,
          description: term.oneLineDefinition,
          // 术语集的完整节点在 /glossary 页，这里带上名称与地址，单独读这个页面也能解析
          inDefinedTermSet: {
            '@type': 'DefinedTermSet',
            '@id': GLOSSARY_SET_ID(lang),
            name: routeMeta({ kind: 'glossary' }, lang).title,
            url: url('/glossary', lang),
          },
          url: pageUrl,
        },
        faqPage(pageUrl, [{ q: term.questionTitle, a: `${term.oneLineDefinition} ${term.detailedExplanation}` }]),
      ];
    }
    case 'about':
      // 创始人：只用关于页上已经写明的事实（姓名、职务、简介）
      return [person('founder', lang)];
    case 'platforms':
      return [faqPage(pageUrl, PLATFORMS_PAGE.faqs.map((f) => ({ q: pick(f.q, lang), a: pick(f.a, lang) })))];
    case 'providers':
      return [faqPage(pageUrl, PROVIDERS_PAGE.faqs.map((f) => ({ q: pick(f.q, lang), a: pick(f.a, lang) })))];
    case 'pricing':
      return [faqPage(pageUrl, PRICING_PAGE.faqs.map((f) => ({ q: pick(f.q, lang), a: pick(f.a, lang) })))];
    case 'city': {
      const city = findCity(route.slug)!;
      return [
        {
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          name: pick(city.h1, lang),
          serviceType: 'GEO services',
          provider: orgRef,
          areaServed: { '@type': 'City', name: pick(city.city, lang) },
          url: pageUrl,
        },
        faqPage(pageUrl, city.faqs.map((f) => ({ q: pick(f.q, lang), a: pick(f.a, lang) }))),
      ];
    }
    case 'audit': {
      const method = findInsight('ai-visibility-audit-methodology');
      return [
        {
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          name: lang === 'en' ? 'AI visibility audit' : 'AI 可见性测评',
          description: meta.description,
          serviceType: lang === 'en' ? 'AI visibility audit' : 'AI 可见性测评',
          provider: orgRef,
          areaServed: 'Worldwide',
          url: pageUrl,
        },
        ...(method ? [faqPage(pageUrl, method[lang].faqs)] : []),
      ];
    }
    default:
      return [];
  }
}

const PAGE_TYPE: Partial<Record<Route['kind'], string>> = {
  about: 'AboutPage',
  solutions: 'CollectionPage',
  services: 'CollectionPage',
  cases: 'CollectionPage',
  academy: 'CollectionPage',
  insights: 'CollectionPage',
  glossary: 'CollectionPage',
  insight: 'WebPage',
};

/** 页面的完整 JSON-LD（@graph） */
export function pageSchema(route: Route, lang: Lang): Json {
  const meta = routeMeta(route, lang);
  const pageUrl = url(routePath(route), lang);
  const trail = crumbs(route, lang);
  const org = organization(lang);
  const entities = mainEntities(route, lang, pageUrl);
  // 列表页与首页的主体是一组条目，不指定单个 mainEntity；其余页面指向第一个内容节点
  const main = ['home', 'services', 'cases', 'academy', 'insights'].includes(route.kind) ? undefined : entities[0]?.['@id'];
  const graph: Json[] = [
    org,
    website(lang),
    {
      '@type': PAGE_TYPE[route.kind] ?? 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: inLanguage(lang),
      dateModified: routeModified(route),
      isPartOf: { '@id': WEBSITE_ID },
      publisher: orgRef,
      primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(ogImagePath(route, lang)), width: 1200, height: 630 },
      about: route.kind === 'home' || route.kind === 'about' ? orgRef : undefined,
      mainEntity: main ? { '@id': main } : undefined,
      breadcrumb: trail.length ? { '@id': `${pageUrl}#breadcrumb` } : undefined,
    },
    ...entities,
  ];
  if (trail.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: trail.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: url(item.path, lang),
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

