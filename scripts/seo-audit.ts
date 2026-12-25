/**
 * SEO / GEO 基线检查。静态模式不联网、不需要构建，直接读 src/site 下的路由、metadata、JSON-LD、sitemap、
 * llms.txt 等生成逻辑，把「改版 / 加页面」时最容易悄悄坏掉的规范逐条验一遍；--live 模式再抓线上实际输出。
 *
 *   npx tsx scripts/seo-audit.ts                 # 静态检查
 *   npx tsx scripts/seo-audit.ts --live          # 额外检查线上 https://chingeo.com（或 NEXT_PUBLIC_SITE_URL）
 *   npx tsx scripts/seo-audit.ts --live=http://localhost:3000
 *   npx tsx scripts/seo-audit.ts --json          # 机器可读输出，供 CI 使用
 *
 * 退出码：存在 error 时为 1（warn 不影响退出码）。加 --strict 时 warn 也算失败。
 *
 * 检查覆盖：
 * - 路由表自洽：routePath ↔ resolveRoute 往返、URL 唯一
 * - 标题 / 描述：缺失、放不下被截断、重复
 * - JSON-LD：@type 齐全、@id 引用不悬空、URL 都是绝对地址、dateModified 与 sitemap 一致
 * - Markdown 镜像：存在、非空、链接已绝对化
 * - sitemap.xml：覆盖全部可索引页、无 noindex 泄漏、hreflang 互指、lastmod 合法
 * - robots.txt：AI 爬虫显式放行、通配规则、sitemap 声明、预览环境整站屏蔽
 * - llms.txt / llms-full.txt：覆盖全部可索引页、无 noindex 泄漏
 * - IndexNow：public/ 下的密钥文件与 src/lib/site.ts 一致
 * - 真实性红线：标题、描述、Markdown 正文、llms.txt 与视图文案里的绝对化用语、承诺结果与金额
 * - --live：robots.txt / sitemap.xml / llms.txt / 抽样页面的标题、canonical、hreflang、robots meta、JSON-LD、.md 镜像，
 *   以及元数据是否原生 UTF-8（不允许 &#20113; 这类数字实体与 \uXXXX 转义）
 *
 * 与项目里其它模块的分工：本脚本只读不写，规范本身写在 src/site/{meta,schema,routes,llms}.ts 与 app/{sitemap,robots}.ts，
 * 修复规范请改那几个文件，不要在这里加特例。
 */
import { createSign } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

import sitemapRoute from '../app/sitemap';
import robotsRoute from '../app/robots';
import type { Lang } from '../src/lib/i18n';
import { BRAND, INDEXNOW_KEY, SITE_MODE, SITE_URL, absoluteUrl, listsLang, pageUrl } from '../src/lib/site';
import { llmsFullTxt, llmsTxt } from '../src/site/llms';
import { hasMarkdown, markdownPath, pageMarkdown } from '../src/site/markdown';
import { DESCRIPTION_LIMIT } from '../src/site/description';
import { routeMeta } from '../src/site/meta';
import { TITLE_LIMIT, resolveTitleText, titleWidth } from '../src/site/title';
import { pageSchema } from '../src/site/schema';
import {
  allRoutes,
  hasEnglish,
  isIndexable,
  localizePath,
  resolveRoute,
  routeModified,
  routePath,
  type Route,
} from '../src/site/routes';

// ---------------------------------------------------------------------------
// 报告
// ---------------------------------------------------------------------------

type Level = 'error' | 'warn';

interface Issue {
  level: Level;
  rule: string;
  detail: string;
}

const issues: Issue[] = [];
const error = (rule: string, detail: string) => issues.push({ level: 'error', rule, detail });
const warn = (rule: string, detail: string) => issues.push({ level: 'warn', rule, detail });

// ---------------------------------------------------------------------------
// 参数
// ---------------------------------------------------------------------------

const argv = process.argv.slice(2);
const jsonOutput = argv.includes('--json');
const strict = argv.includes('--strict');
const liveArg = argv.find((arg) => arg === '--live' || arg.startsWith('--live='));
const liveBase = liveArg ? (liveArg.includes('=') ? liveArg.slice('--live='.length) : SITE_URL).replace(/\/+$/, '') : null;
const gscEnabled = argv.includes('--gsc');
/** CI 里要能区分「GSC 已验证」和「根本没跑」，所以单独记录状态（用对象存，避免函数里赋值被 TS 收窄） */
const requireGsc = argv.includes('--require-gsc');
const gscState: { status: 'off' | 'skipped' | 'failed' | 'ok' } = { status: 'off' };

/** 进度行：--json 时静默，避免污染 JSON 输出 */
const note = (message: string) => {
  if (!jsonOutput) console.log(message);
};

// ---------------------------------------------------------------------------
// 基础工具
// ---------------------------------------------------------------------------

type Json = Record<string, unknown>;

const isObj = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value);
const asArray = <T,>(value: T[] | undefined | null): T[] => (Array.isArray(value) ? value : []);
const graphOf = (schema: unknown): Json[] => {
  if (!isObj(schema)) return [];
  const graph = schema['@graph'];
  return Array.isArray(graph) ? graph.filter(isObj) : [];
};
const typeOf = (node: Json): string => String(node['@type'] ?? '');
const today = new Date().toISOString().slice(0, 10);
// ZH_CANONICAL=cn 时中文页的规范地址在中文站，hreflang / url 指向它也算“自己的站点”
const SITE_ORIGINS = [...new Set([SITE_URL, new URL(pageUrl('/', 'zh')).origin, new URL(pageUrl('/', 'en')).origin])];
const isAbsoluteOnSite = (url: string) =>
  SITE_ORIGINS.some((origin) => url === origin || url.startsWith(`${origin}/`) || url.startsWith(`${origin}#`));

/** 收集 {@id} 这种纯引用节点，用来验证引用目标真的存在于同一个 @graph 里 */
const collectRefs = (value: unknown, out: string[] = []): string[] => {
  if (Array.isArray(value)) {
    for (const item of value) collectRefs(item, out);
    return out;
  }
  if (!isObj(value)) return out;
  const keys = Object.keys(value);
  if (keys.length === 1 && typeof value['@id'] === 'string') {
    out.push(value['@id']);
    return out;
  }
  for (const item of Object.values(value)) collectRefs(item, out);
  return out;
};

/** 收集所有以 URL 语义出现的字符串（sameAs、embedUrl（B 站播放器）这类外链不在其中） */
const URL_KEYS = new Set(['@id', 'url', 'item', 'thumbnailUrl', 'contentUrl', 'mainEntityOfPage', 'image']);
const collectUrls = (value: unknown, out: string[] = [], key = ''): string[] => {
  if (Array.isArray(value)) {
    for (const item of value) collectUrls(item, out, key);
    return out;
  }
  if (isObj(value)) {
    for (const [k, v] of Object.entries(value)) collectUrls(v, out, k);
    return out;
  }
  if (typeof value === 'string' && URL_KEYS.has(key) && /^https?:\/\//.test(value)) out.push(value);
  return out;
};

// ---------------------------------------------------------------------------
// 期望的结构化数据类型（按页面 kind）
// ---------------------------------------------------------------------------

const EXPECTED_TYPES: Partial<Record<Route['kind'], string[]>> = {
  home: ['WebPage', 'ItemList', 'FAQPage'],
  services: ['CollectionPage', 'ItemList', 'BreadcrumbList'],
  service: ['WebPage', 'Service', 'FAQPage', 'BreadcrumbList'],
  cases: ['CollectionPage', 'ItemList', 'BreadcrumbList'],
  case: ['WebPage', 'Article', 'BreadcrumbList'],
  // 行业方案页 2026-12-09 由 Article 改为 Service（提供方 + 面向的企业），有常见问题时另带 FAQPage
  solution: ['WebPage', 'Service', 'BreadcrumbList'],
  academy: ['CollectionPage', 'ItemList', 'BreadcrumbList'],
  course: ['WebPage', 'Course', 'BreadcrumbList'],
  lesson: ['WebPage', 'LearningResource', 'BreadcrumbList'],
  insights: ['CollectionPage', 'ItemList', 'BreadcrumbList'],
  // 文章作者可以是 Person（人物署名）或 Organization（「ChinGEO 每周文章」这类品牌专栏），
  // 两种都由 Article.author 引用，缺节点时下面的 schema/dangling-ref 会报错。
  insight: ['WebPage', 'Article', 'FAQPage', 'BreadcrumbList'],
  glossary: ['CollectionPage', 'DefinedTermSet', 'BreadcrumbList'],
  term: ['WebPage', 'DefinedTerm', 'FAQPage', 'BreadcrumbList'],
  about: ['AboutPage', 'Person', 'BreadcrumbList'],
  // 测评改为申请制后（2a76f35）不再是即时出结果的网页工具，结构化数据由 WebApplication 改成 Service
  audit: ['WebPage', 'Service', 'BreadcrumbList'],
  configurator: ['WebPage', 'BreadcrumbList'],
};

/** 页面类型节点（WebPage / CollectionPage / AboutPage）必须带上的 @id 后缀 */
const PAGE_NODE_TYPES = ['WebPage', 'CollectionPage', 'AboutPage'];

/**
 * llms.txt 是「网站导读」而不是站点地图：首页与各列表页只在需要时出现，正文页要逐条列出。
 * 中文段覆盖以下正文页类型（课时列在 Optional 段，同样算覆盖）；English 段不含课时与方案规划。
 */
const LLMS_ZH_KINDS: Route['kind'][] = [
  'service',
  'case',
  'solution',
  'course',
  'lesson',
  'insight',
  'term',
  'audit',
  'about',
  'privacy',
  'configurator',
];
const LLMS_EN_KINDS: Route['kind'][] = ['home', 'service', 'insight', 'case', 'solution', 'course', 'term', 'audit', 'about', 'privacy'];

/** 真正的站内相对链接：排除正文里举例的「- [页面名称](网址)」这类写法 */
const relativeLinks = (text: string) =>
  [...text.matchAll(/\]\(([^)\s]+)\)/g)]
    .map((match) => match[1])
    .filter((target) => !/^[a-z][a-z0-9+.-]*:/i.test(target) && !target.startsWith('#'))
    .filter(
      (target) =>
        target.startsWith('/') || target.startsWith('./') || target.startsWith('../') || /\.(md|html|xml)$/i.test(target)
    );

// ---------------------------------------------------------------------------
// 页面清单
// ---------------------------------------------------------------------------

const LANGS: Lang[] = ['zh', 'en'];

interface Page {
  route: Route;
  kind: Route['kind'];
  path: string;
  lang: Lang;
  url: string;
}

const pages: Page[] = allRoutes().flatMap((route) => {
  const path = routePath(route);
  // 双语站（chingeo.com）：有英文版的页面英文 + /zh/ 中文；仅中文站（yunduanzhijian.com）：全部中文页（含后台）。双语站不审后台
  const langs: Lang[] = SITE_MODE === 'zh-only' ? ['zh'] : hasEnglish(route) ? LANGS : [];
  return langs.map((lang) => ({ route, kind: route.kind, path, lang, url: pageUrl(path, lang) }));
});
const indexable = pages.filter((page) => isIndexable(page.route));
/** 规范地址在本站、需要出现在 sitemap 与 llms.txt 里的页面（ZH_CANONICAL=cn 时 /zh/ 页的规范地址在中文站，不列） */
const listed = indexable.filter((page) => listsLang(page.lang));

// ---------------------------------------------------------------------------
// 1. 路由表自洽
// ---------------------------------------------------------------------------

function checkRoutes() {
  const seenZh = new Map<string, Route>();
  for (const route of allRoutes()) {
    const path = routePath(route);
    const resolved = resolveRoute(path.split('/').filter(Boolean));
    if (!resolved || JSON.stringify(resolved) !== JSON.stringify(route)) {
      error('route/roundtrip', `${path} 反解析得到 ${JSON.stringify(resolved)}，与原始 ${JSON.stringify(route)} 不一致`);
    }
    if (!path.startsWith('/') || (path !== '/' && path.endsWith('/'))) {
      error('route/shape', `${path} 不是规范路径（应以 / 开头且不以 / 结尾）`);
    }
    const previous = seenZh.get(path);
    if (previous) error('route/duplicate', `${path} 同时对应 ${JSON.stringify(previous)} 与 ${JSON.stringify(route)}`);
    seenZh.set(path, route);
  }
}

// ---------------------------------------------------------------------------
// 2. 标题与描述
// ---------------------------------------------------------------------------

function checkMeta() {
  const byTitle = new Map<string, string[]>();
  const byDescription = new Map<string, string[]>();
  const overflow = new Set<string>();

  for (const page of indexable) {
    const meta = routeMeta(page.route, page.lang);
    const label = `${page.path}${page.lang === 'en' ? ' (en)' : ''}`;

    if (!meta.title?.trim()) error('meta/title-missing', `${label} 没有标题`);
    if (!meta.metaDescription?.trim()) error('meta/description-missing', `${label} 没有描述`);

    if (meta.title) {
      const { text, fitted } = resolveTitleText(meta, page.lang);
      if (!fitted) {
        overflow.add(label);
        warn('meta/title-overflow', `${label} 的所有标题候选都超出 ${TITLE_LIMIT[page.lang]} 宽度，最终会被截断：「${text}」`);
      }
      byTitle.set(`${page.lang}|${text}`, [...(byTitle.get(`${page.lang}|${text}`) ?? []), label]);
    }

    // 描述长度按搜索结果摘要的口径硬性约束：中文 110～140 字、英文 165～190 字符（DESCRIPTION_LIMIT）。
    // 2026-12-22 的 Bing 扫描把 65～85 字、140～160 字符的描述也判为过短，下限因此抬高；区间由 routeMeta 的 fitDescription 保证。
    if (meta.metaDescription) {
      const length = [...meta.metaDescription].length;
      const { min, max } = DESCRIPTION_LIMIT[page.lang];
      if (length < min) error('meta/description-short', `${label} 描述 ${length} 字，低于 ${min}`);
      if (length > max) error('meta/description-long', `${label} 描述 ${length} 字，超过 ${max}`);
      byDescription.set(`${page.lang}|${meta.metaDescription}`, [
        ...(byDescription.get(`${page.lang}|${meta.metaDescription}`) ?? []),
        label,
      ]);
    }
  }

  for (const [key, labels] of byTitle) {
    if (labels.length > 1) warn('meta/title-duplicate', `${labels.join(' / ')} 共用标题「${key.split('|')[1]}」`);
  }
  for (const [key, labels] of byDescription) {
    if (labels.length > 1) warn('meta/description-duplicate', `${labels.join(' / ')} 共用描述「${key.split('|')[1].slice(0, 40)}…」`);
  }

  // 进度输出：被截断的标题最影响点击率，单独汇总一行
  if (overflow.size) note(`· 标题会被截断的页面：${overflow.size} 个（详见 warn）`);
}

// ---------------------------------------------------------------------------
// 3. JSON-LD
// ---------------------------------------------------------------------------

function checkSchema() {
  for (const page of indexable) {
    const label = `${page.path}${page.lang === 'en' ? ' (en)' : ''}`;
    const schema = pageSchema(page.route, page.lang);

    if (!isObj(schema) || schema['@context'] !== 'https://schema.org') {
      error('schema/context', `${label} 的 @context 不是 https://schema.org`);
      continue;
    }
    const graph = graphOf(schema);
    if (graph.length === 0) {
      error('schema/empty', `${label} 的 @graph 为空`);
      continue;
    }

    const types = graph.map(typeOf);
    for (const required of ['Organization', 'WebSite']) {
      if (!types.includes(required)) error('schema/base-type', `${label} 缺少 ${required}`);
    }
    for (const required of EXPECTED_TYPES[page.kind] ?? []) {
      if (!types.includes(required)) error('schema/expected-type', `${label}（${page.kind}）缺少 ${required}，实际：${types.join(',')}`);
    }

    const ids = graph.map((node) => node['@id']).filter((id): id is string => typeof id === 'string');
    const idSet = new Set(ids);
    if (idSet.size !== ids.length) {
      const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
      error('schema/duplicate-id', `${label} 的 @id 重复：${[...new Set(dupes)].join(', ')}`);
    }

    const refs = [...new Set(collectRefs(schema))];
    for (const ref of refs) {
      if (!idSet.has(ref)) error('schema/dangling-ref', `${label} 引用了不存在的 @id：${ref}`);
    }

    for (const url of new Set(collectUrls(schema))) {
      if (!isAbsoluteOnSite(url)) error('schema/url-not-absolute', `${label} 的 URL 不是本站绝对地址：${url}`);
    }

    // 页面类型节点：@id、url、dateModified 都要和路由表对得上
    const pageNode = graph.find((node) => PAGE_NODE_TYPES.includes(typeOf(node)));
    if (!pageNode) {
      error('schema/page-node', `${label} 找不到 WebPage / CollectionPage / AboutPage 节点`);
    } else {
      if (pageNode['@id'] !== `${page.url}#webpage`) error('schema/page-id', `${label} 页面节点 @id 应为 ${page.url}#webpage，实际 ${String(pageNode['@id'])}`);
      if (pageNode['url'] !== page.url) error('schema/page-url', `${label} 页面节点 url 应为 ${page.url}，实际 ${String(pageNode['url'])}`);
      const expected = routeModified(page.route);
      if (pageNode['dateModified'] !== expected) {
        error('schema/date-modified', `${label} dateModified=${String(pageNode['dateModified'])}，路由表给出 ${expected}`);
      }
    }

    // 面包屑：位置必须从 1 连续
    const breadcrumb = graph.find((node) => typeOf(node) === 'BreadcrumbList');
    if (breadcrumb) {
      const items = asArray(breadcrumb['itemListElement'] as Json[] | undefined).filter(isObj);
      items.forEach((item, i) => {
        if (item['position'] !== i + 1) error('schema/breadcrumb-position', `${label} 面包屑第 ${i + 1} 项 position=${String(item['position'])}`);
      });
      if (items.length < 2) warn('schema/breadcrumb-short', `${label} 面包屑只有 ${items.length} 项`);
    }
  }
}

// ---------------------------------------------------------------------------
// 4. Markdown 镜像
// ---------------------------------------------------------------------------

function checkMarkdown() {
  let mirrors = 0;
  for (const page of indexable) {
    if (!hasMarkdown(page.route)) continue;
    mirrors += 1;
    const label = `${page.path}${page.lang === 'en' ? ' (en)' : ''}`;
    const body = pageMarkdown(page.route, page.lang);
    const path = markdownPath(page.route, page.lang);

    if (!path.endsWith('.md')) error('md/path', `${label} 的 Markdown 地址不是 .md：${path}`);
    if (!body) {
      error('md/missing', `${label} 声明了 Markdown 镜像但 pageMarkdown 返回 null`);
      continue;
    }
    if (body.length < 400) warn('md/too-short', `${label} 的 Markdown 只有 ${body.length} 字符`);
    if (!body.startsWith('# ')) error('md/heading', `${label} 的 Markdown 第一行不是一级标题`);
    const relative = relativeLinks(body);
    if (relative.length) warn('md/relative-link', `${label} 的 Markdown 有相对链接：${relative.slice(0, 3).join('、')}`);
  }
  note(`· Markdown 镜像：${mirrors} 个可索引页面有 .md 版本`);
}

// ---------------------------------------------------------------------------
// 5. sitemap.xml
// ---------------------------------------------------------------------------

function checkSitemap() {
  const entries = asArray(
    sitemapRoute() as unknown as {
      url: string;
      lastModified?: unknown;
      alternates?: { languages?: Record<string, string> };
      videos?: unknown;
    }[]
  );
  const expected = new Map(listed.map((page) => [page.url, page]));
  const seen = new Set<string>();

  for (const entry of entries) {
    if (typeof entry.url !== 'string') {
      error('sitemap/url', '存在没有 url 的条目');
      continue;
    }
    if (seen.has(entry.url)) error('sitemap/duplicate', `${entry.url} 重复出现`);
    seen.add(entry.url);

    const page = expected.get(entry.url);
    if (!page) {
      error('sitemap/extra-url', `${entry.url} 不在可索引路由表里（noindex 泄漏或路由表不一致）`);
      continue;
    }
    if (!isAbsoluteOnSite(entry.url)) error('sitemap/url-absolute', `${entry.url} 不是本站绝对地址`);

    const lastmod = typeof entry.lastModified === 'string' ? entry.lastModified : String(entry.lastModified ?? '');
    if (!/^\d{4}-\d{2}-\d{2}/.test(lastmod)) error('sitemap/lastmod-format', `${entry.url} 的 lastModified 不是 YYYY-MM-DD：${lastmod}`);
    else if (lastmod.slice(0, 10) > today) error('sitemap/lastmod-future', `${entry.url} 的 lastModified 在未来：${lastmod}`);

    const languages = entry.alternates?.languages;
    if (hasEnglish(page.route)) {
      const path = page.path;
      const want: Record<string, string> = {
        'zh-CN': pageUrl(path, 'zh'),
        en: pageUrl(path, 'en'),
        'x-default': pageUrl(path, 'en'),
      };
      if (!languages) error('sitemap/alternates-missing', `${entry.url} 缺少 hreflang 互指`);
      else {
        for (const [code, url] of Object.entries(want)) {
          if (languages[code] !== url) error('sitemap/alternates-wrong', `${entry.url} 的 hreflang ${code}=${String(languages[code])}，应为 ${url}`);
        }
      }
    } else if (languages) {
      warn('sitemap/alternates-extra', `${entry.url} 不该有 hreflang，因为该页面没有英文版`);
    }

    if (entry.videos) {
      if (page.lang !== 'zh') error('sitemap/video-lang', `${entry.url} 是英文页却带视频信息（视频只有中文）`);
      if (page.kind !== 'lesson') error('sitemap/video-kind', `${entry.url} 不是课时页却带视频信息`);
    }
  }

  for (const url of expected.keys()) {
    if (!seen.has(url)) error('sitemap/missing-url', `${url} 可索引但不在 sitemap 里`);
  }

  note(`· sitemap：${entries.length} 条 URL（期望 ${expected.size}）`);
}

// ---------------------------------------------------------------------------
// 6. robots.txt
// ---------------------------------------------------------------------------

const REQUIRED_BOTS = ['Googlebot', 'Bingbot', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'OAI-SearchBot', 'Google-Extended'];

interface RobotsRule {
  userAgent?: string | string[];
  allow?: string | string[];
  disallow?: string | string[];
  other?: Record<string, string | number | Array<string | number>>;
}

function flattenRules(result: { rules?: unknown }) {
  const rules = Array.isArray(result.rules) ? (result.rules as RobotsRule[]) : [];
  const agents = new Map<string, RobotsRule[]>();
  for (const rule of rules) {
    const list = Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent];
    for (const agent of list) {
      if (!agent) continue;
      agents.set(agent, [...(agents.get(agent) ?? []), rule]);
    }
  }
  return agents;
}

function checkRobots() {
  const agents = flattenRules(robotsRoute());

  for (const bot of REQUIRED_BOTS) {
    if (!agents.has(bot)) error('robots/missing-bot', `没有显式声明 ${bot}`);
    else {
      const rules = agents.get(bot)!;
      if (!rules.some((rule) => rule.allow === '/')) warn('robots/bot-not-allowed', `${bot} 没有 allow: /`);
    }
  }
  if (!agents.has('*')) error('robots/missing-wildcard', '缺少 * 通配规则');

  const wildcard = agents.get('*') ?? [];
  const disallow = wildcard.flatMap((rule) => (Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow ?? '']));
  if (disallow.some((value) => value === '/')) error('robots/wildcard-blocked', '* 规则屏蔽了整站');
  for (const path of ['/api/', '/md-pages/']) {
    if (!disallow.includes(path)) warn('robots/internal-path', `* 规则没有屏蔽 ${path}（内部路径不该被索引）`);
  }

  const result = robotsRoute();
  if (result.sitemap !== absoluteUrl('/sitemap.xml')) {
    error('robots/sitemap', `sitemap 声明应为 ${absoluteUrl('/sitemap.xml')}，实际 ${String(result.sitemap)}`);
  }

  // RFC 9309 只认 User-Agent / Allow / Disallow / Sitemap，把 llms.txt 写成 LLMs-Txt: 之类的
  // 自定义指令会被站长工具判为「语法有误」（2026-12 线上 robots.txt 第 40 行就是这条）。
  const custom = [
    ...new Set(
      [...agents.values()]
        .flat()
        .flatMap((rule) => Object.keys(rule.other ?? {}))
        .filter((key) => /^llms/i.test(key)),
    ),
  ];
  if (custom.length > 0) {
    error('robots/nonstandard-directive', `robots.txt 出现非标准指令 ${custom.join('、')}，校验工具会判为语法错误`);
  }

  // 预览部署必须整站屏蔽，否则 *.vercel.app 会被当成重复站点
  const previous = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = 'preview';
  try {
    const preview = flattenRules(robotsRoute());
    const previewRules = preview.get('*') ?? [];
    const blocked = previewRules.some((rule) => {
      const value = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow ?? ''];
      return value.includes('/');
    });
    if (!blocked) error('robots/preview', 'VERCEL_ENV=preview 时没有整站屏蔽');
  } finally {
    if (previous === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = previous;
  }
}

// ---------------------------------------------------------------------------
// 7. llms.txt
// ---------------------------------------------------------------------------

const linkPattern = /\]\((https?:\/\/[^)\s]+)\)/g;

function checkLlms() {
  const text = llmsTxt();
  const links = new Set([...text.matchAll(linkPattern)].map((match) => match[1]));

  for (const page of listed) {
    const kinds = page.lang === 'zh' ? LLMS_ZH_KINDS : LLMS_EN_KINDS;
    if (!kinds.includes(page.kind)) continue;
    if (links.has(page.url)) continue;
    if (page.lang === 'zh') error('llms/missing-page', `${page.url} 可索引但没写进 llms.txt`);
    else warn('llms/missing-page-en', `${page.url} 属于 English 段落覆盖的类型，但没写进 llms.txt`);
  }
  for (const leak of ['/login', '/console', '/deal-room']) {
    if ([...links].some((url) => url === absoluteUrl(leak) || url.startsWith(`${absoluteUrl(leak)}/`))) {
      error('llms/noindex-leak', `llms.txt 收录了 noindex 页面 ${leak}`);
    }
  }

  for (const lang of LANGS.filter((l) => SITE_MODE === 'bilingual' || l === 'zh')) {
    const full = llmsFullTxt(lang);
    if (full.length < 5000) error('llms-full/too-short', `llms-full.txt（${lang}）只有 ${full.length} 字符`);
    const relative = relativeLinks(full);
    if (relative.length) warn('llms-full/relative-link', `llms-full.txt（${lang}）有相对链接：${relative.slice(0, 3).join('、')}`);
  }
  note(`· llms.txt：${links.size} 条链接；llms-full 中文 ${llmsFullTxt('zh').length} 字符 / 英文 ${llmsFullTxt('en').length} 字符`);
}

// ---------------------------------------------------------------------------
// 8. IndexNow 密钥文件
// ---------------------------------------------------------------------------

function checkIndexNow() {
  const file = join(process.cwd(), 'public', `${INDEXNOW_KEY}.txt`);
  if (!existsSync(file)) {
    error('indexnow/key-file', `缺少 public/${INDEXNOW_KEY}.txt，IndexNow 会校验失败`);
    return;
  }
  const content = readFileSync(file, 'utf8').trim();
  if (content !== INDEXNOW_KEY) error('indexnow/key-mismatch', `public/${INDEXNOW_KEY}.txt 的内容与 src/lib/site.ts 的 INDEXNOW_KEY 不一致`);
}

// ---------------------------------------------------------------------------
// 9. --live：抓取实际输出
// ---------------------------------------------------------------------------

const FETCH_TIMEOUT = 15_000;

type FetchResult = { ok: boolean; status: number; text: string; type: string };

async function fetchOnce(url: string): Promise<FetchResult> {
  const res = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT), redirect: 'follow' });
  return { ok: res.ok, status: res.status, text: await res.text(), type: res.headers.get('content-type') ?? '' };
}

/** 网络抖动会让整轮检查失败，所以对网络错误与 5xx 重试一次；4xx 是确定性结果，不重试 */
async function fetchText(url: string): Promise<FetchResult | null> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const result = await fetchOnce(url);
      if (attempt === 1 && result.status >= 500) continue;
      return result;
    } catch (cause) {
      if (attempt === 1) continue;
      error('live/network', `${url} 请求失败（已重试）：${(cause as Error).message}`);
      return null;
    }
  }
}

/** 抽样页面：每种页面类型取中文与英文各一个，另保留 noindex 页，覆盖面比只取中文广 */
function samplePages(): Page[] {
  const picked: Page[] = [];
  const seen = new Set<string>();
  for (const page of pages) {
    if (page.kind === 'console') continue;
    const key = `${page.kind}:${page.lang}`;
    if (seen.has(key)) continue;
    seen.add(key);
    picked.push(page);
  }
  return picked;
}

async function checkLive(base: string) {
  const [robotsTxt, sitemapXml, llmsTxtFile] = await Promise.all([
    fetchText(`${base}/robots.txt`),
    fetchText(`${base}/sitemap.xml`),
    fetchText(`${base}/llms.txt`),
  ]);

  if (robotsTxt) {
    if (!robotsTxt.ok) error('live/robots-status', `/robots.txt 返回 ${robotsTxt.status}`);
    if (!/GPTBot/.test(robotsTxt.text)) error('live/robots-ai', '/robots.txt 里没有 GPTBot，AI 爬虫放行规则可能没生效');
    if (!/Sitemap:/i.test(robotsTxt.text)) error('live/robots-sitemap', '/robots.txt 没有 Sitemap 声明');
  }

  if (sitemapXml) {
    if (!sitemapXml.ok) error('live/sitemap-status', `/sitemap.xml 返回 ${sitemapXml.status}`);
    const locs = [...sitemapXml.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
    const generated = new Set(listed.map((page) => page.url));
    const missing = [...generated].filter((url) => !locs.includes(url));
    const extra = locs.filter((url) => !generated.has(url));
    if (missing.length) error('live/sitemap-missing', `线上 sitemap 缺 ${missing.length} 条，例如 ${missing[0]}`);
    if (extra.length) warn('live/sitemap-extra', `线上 sitemap 多 ${extra.length} 条，例如 ${extra[0]}（部署的是旧版本？）`);
    note(`· 线上 sitemap：${locs.length} 条 URL`);
  }

  if (llmsTxtFile) {
    if (!llmsTxtFile.ok) error('live/llms-status', `/llms.txt 返回 ${llmsTxtFile.status}`);
    if (!llmsTxtFile.text.includes(absoluteUrl('/audit'))) warn('live/llms-content', '/llms.txt 里没有测评页链接，可能不是最新版本');
  }

  const samples = samplePages();
  note(`· 抽样检查 ${samples.length} 个页面`);

  for (const page of samples) {
    const label = `${page.path}${page.lang === 'en' ? ' (en)' : ''}`;
    // 内容抓 base（本地/预览也能验），canonical 与 hreflang 仍按生产地址断言
    const res = await fetchText(`${base}${localizePath(page.path, page.lang)}`);
    if (!res) continue;
    if (!res.ok) {
      error('live/page-status', `${label} 返回 ${res.status}`);
      continue;
    }

    const title = /<title>([^<]*)<\/title>/.exec(res.text)?.[1]?.trim() ?? '';
    if (!title) error('live/title', `${label} 没有 <title>`);
    else if (titleWidth(title, page.lang) > TITLE_LIMIT[page.lang]) {
      warn('live/title-long', `${label} 的 <title> 占据宽度 ${titleWidth(title, page.lang)}，超过 ${TITLE_LIMIT[page.lang]}：「${title}」`);
    }

    // 元数据必须是原生 UTF-8。曾经在 Bing 的 URL 检查里看到 og:title / og:description 是
    // &#20113;&#31471; 这样的数字字符引用——那说明某一层把中文转义输出了，Bing 与其它爬虫
    // 虽然能解码，但实体识别和展示都会变差。这里只禁数字字符引用，&amp; 这类必须的命名实体不算。
    if (!/<meta[^>]+charset=/i.test(res.text)) error('live/charset', `${label} 没有 <meta charset>`);
    const numericEntity = /&#(?:[0-9]{2,6}|x[0-9a-f]{2,6});/i;
    if (numericEntity.test(title)) error('live/title-entities', `${label} 的 <title> 含 HTML 数字实体：${title.slice(0, 80)}`);
    for (const [tag] of res.text.matchAll(/<meta[^>]+>/g)) {
      if (!numericEntity.test(tag)) continue;
      error('live/meta-entities', `${label} 的 meta 含 HTML 数字实体：${tag.slice(0, 140)}`);
      break;
    }

    // 渲染出来的 meta description 也要落到 DESCRIPTION_LIMIT 的区间，防止 page.tsx 与 routeMeta 再次走散。
    // noindex 页面（登录、后台、方案空间）不进搜索结果，不参与长度约束。
    const description = /<meta[^>]+name="description"[^>]+content="([^"]*)"/.exec(res.text)?.[1] ?? '';
    if (!description) error('live/description-missing', `${label} 没有 meta description`);
    else if (isIndexable(page.route)) {
      const length = [...description].length;
      const { min, max } = DESCRIPTION_LIMIT[page.lang];
      if (length < min) error('live/description-short', `${label} 的 meta description ${length} 字，低于 ${min}`);
      if (length > max) error('live/description-long', `${label} 的 meta description ${length} 字，超过 ${max}`);
    }

    const canonical = /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/.exec(res.text)?.[1] ?? '';
    if (canonical !== page.url) error('live/canonical', `${label} 的 canonical 为 ${canonical || '(缺失)'}，应为 ${page.url}`);

    if (hasEnglish(page.route)) {
      // Next 序列化出来的是 hrefLang（HTML 属性名不区分大小写，爬虫照样能读）
      for (const code of ['zh-CN', 'en', 'x-default']) {
        const found = new RegExp(`hreflang="${code}"`, 'i').test(res.text);
        if (!found) error('live/hreflang', `${label} 缺少 hreflang=${code}`);
      }
    }

    if (!isIndexable(page.route) && !/name="robots"[^>]*noindex/.test(res.text)) {
      error('live/noindex', `${label} 是 noindex 页面，但 HTML 里没有 robots noindex`);
    }

    // noindex 页面（登录、后台、方案空间）按设计不输出 JSON-LD，只检查可索引页面
    const blocks = [...res.text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    if (isIndexable(page.route) && blocks.length === 0) error('live/jsonld-missing', `${label} 没有 JSON-LD`);
    for (const [i, raw] of blocks.entries()) {
      try {
        const parsed: unknown = JSON.parse(raw);
        if (graphOf(parsed).length < 3) warn('live/jsonld-thin', `${label} 第 ${i + 1} 段 JSON-LD 的 @graph 少于 3 个节点`);
      } catch {
        error('live/jsonld-invalid', `${label} 第 ${i + 1} 段 JSON-LD 不是合法 JSON`);
      }
      // JSON 是合法的，但 \u4e91 这种转义会让大模型多绕一步；JSON.stringify 默认不转义非 ASCII
      if (/\\u[0-9a-fA-F]{4}/.test(raw)) warn('live/jsonld-escaped', `${label} 第 ${i + 1} 段 JSON-LD 含 \\uXXXX 转义`);
    }

    if (hasMarkdown(page.route)) {
      const mdPath = markdownPath(page.route, page.lang);
      const md = await fetchText(mdPath.startsWith('http') ? mdPath : `${base}${mdPath}`);
      if (!md) continue;
      if (!md.ok) error('live/md-status', `${label} 的 .md 镜像返回 ${md.status}`);
      else {
        if (!/markdown/i.test(md.type)) warn('live/md-type', `${label} 的 .md 镜像 Content-Type 为 ${md.type || '(空)'}`);
        if (!md.text.startsWith('# ')) error('live/md-body', `${label} 的 .md 镜像不是以一级标题开头`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 10. --gsc：用 Search Console 的真实收录数据核对线上表现（需要服务账号 key）
// ---------------------------------------------------------------------------

const GSC_HOST = new URL(SITE_URL).hostname.replace(/^www\./, '');
/** 默认查域名属性（sc-domain:），可用 GSC_SITE 覆盖成 URL 前缀属性 */
const GSC_PROPERTY = process.env.GSC_SITE ?? `sc-domain:${GSC_HOST}`;
/** 服务账号 JSON：默认用 DSH 里那份；不存在时跳过而不是报错 */
const GSC_KEY = process.env.GSC_SERVICE_ACCOUNT ?? join(homedir(), '.dsh', 'credentials', 'gsc-service-account.json');

const b64url = (value: string | Buffer) => Buffer.from(value).toString('base64url');

/** 用服务账号私钥签一个 JWT，换 Google 的 access token（不引第三方依赖） */
async function gscToken(keyPath: string): Promise<string> {
  const key = JSON.parse(readFileSync(keyPath, 'utf8')) as { client_email?: string; private_key?: string };
  if (!key.client_email || !key.private_key) throw new Error('服务账号 JSON 缺少 client_email / private_key');

  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = b64url(
    JSON.stringify({
      iss: key.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    })
  );
  const signature = createSign('RSA-SHA256').update(`${header}.${claims}`).sign(key.private_key, 'base64url');

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claims}.${signature}`,
    }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT),
  });
  if (!res.ok) throw new Error(`取 token 失败 ${res.status}：${(await res.text()).slice(0, 200)}`);
  const data = (await res.json()) as { access_token?: string };
  if (!data.access_token) throw new Error('token 响应里没有 access_token');
  return data.access_token;
}

async function gscJson<T>(token: string, url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json', ...(init?.headers ?? {}) },
    signal: AbortSignal.timeout(FETCH_TIMEOUT),
  });
  if (!res.ok) throw new Error(`${url} 返回 ${res.status}：${(await res.text()).slice(0, 200)}`);
  return (await res.json()) as T;
}

interface GscSitemap {
  path: string;
  errors?: string;
  warnings?: string;
  lastDownloaded?: string;
  contents?: { type: string; submitted?: string; indexed?: string }[];
}

interface GscIndexStatus {
  verdict?: string;
  coverageState?: string;
  robotsTxtState?: string;
  indexingState?: string;
  googleCanonical?: string;
  userCanonical?: string;
  lastCrawlTime?: string;
}

/** 抽查的页面：首页 + 每类内容取一个，覆盖中文与英文 */
function gscSample(): Page[] {
  const wanted: Route['kind'][] = ['home', 'service', 'insight', 'term', 'lesson'];
  const picked: Page[] = [];
  for (const kind of wanted) {
    const page = listed.find((item) => item.kind === kind);
    if (page) picked.push(page);
  }
  return picked;
}

async function checkGsc() {
  if (!existsSync(GSC_KEY)) {
    gscState.status = 'skipped';
    warn('gsc/skipped', `找不到服务账号 ${GSC_KEY}，跳过 GSC 检查（可用 GSC_SERVICE_ACCOUNT 指定路径）`);
    return;
  }

  let token: string;
  try {
    token = await gscToken(GSC_KEY);
  } catch (cause) {
    gscState.status = 'failed';
    warn('gsc/auth', `服务账号认证失败：${(cause as Error).message}`);
    return;
  }

  // 1) 属性：优先用 GSC_PROPERTY，其次接受带斜杠的 URL 前缀属性
  const sites = await gscJson<{ siteEntry?: { siteUrl: string; permissionLevel?: string }[] }>(
    token,
    'https://www.googleapis.com/webmasters/v3/sites'
  ).catch((cause: Error) => {
    warn('gsc/sites', `读取属性列表失败：${cause.message}`);
    return { siteEntry: [] };
  });
  const entries = asArray<{ siteUrl: string; permissionLevel?: string }>(sites.siteEntry);
  const property =
    entries.find((entry) => entry.siteUrl === GSC_PROPERTY)?.siteUrl ??
    entries.find((entry) => entry.siteUrl === `${SITE_URL}/`)?.siteUrl;
  if (!property) {
    error('gsc/property', `服务账号看不到属性 ${GSC_PROPERTY}（可见：${entries.map((e) => e.siteUrl).join('、') || '无'}），先去 Search Console 加用户`);
    return;
  }
  const encoded = encodeURIComponent(property);

  // 2) sitemap：必须已提交、无错误，且收录数与代码生成数对得上
  const sitemapData = await gscJson<{ sitemap?: GscSitemap[] }>(
    token,
    `https://www.googleapis.com/webmasters/v3/sites/${encoded}/sitemaps`
  ).catch((cause: Error) => {
    error('gsc/sitemaps', `读取 sitemap 失败：${cause.message}`);
    return { sitemap: [] };
  });
  const sitemaps = asArray<GscSitemap>(sitemapData.sitemap);
  const ours = sitemaps.find((item) => item.path === absoluteUrl('/sitemap.xml'));
  if (!ours) {
    error('gsc/sitemap-missing', `${absoluteUrl('/sitemap.xml')} 没有提交到 Search Console（已提交：${sitemaps.map((s) => s.path).join('、') || '无'}）`);
  } else {
    const errorCount = Number(ours.errors ?? 0);
    const warnCount = Number(ours.warnings ?? 0);
    if (errorCount > 0) error('gsc/sitemap-errors', `sitemap 有 ${errorCount} 个错误`);
    if (warnCount > 0) warn('gsc/sitemap-warnings', `sitemap 有 ${warnCount} 个警告`);

    // sitemap 接口的 contents.submitted 是「提交条数」，indexed 只在部分属性里才有值，
    // 所以这里只核对提交条数；真实收录情况看下面的 URL Inspection 抽查。
    const web = ours.contents?.find((content) => content.type === 'web');
    const submitted = Number(web?.submitted ?? 0);
    const indexed = Number(web?.indexed ?? 0);
    const expectedCount = listed.length;
    if (submitted > 0 && submitted !== expectedCount) {
      warn('gsc/sitemap-count', `sitemap 提交 ${submitted} 条，代码侧可索引 ${expectedCount} 页（上一次构建或已过期缓存？）`);
    }
    if (indexed > 0) {
      if (indexed < expectedCount * 0.7) {
        error('gsc/indexed-low', `GSC 显示已收录 ${indexed} 页，代码侧可索引 ${expectedCount} 页（低于 70%）`);
      } else if (indexed < expectedCount) {
        warn('gsc/indexed-partial', `GSC 显示已收录 ${indexed} / ${expectedCount} 页，其余可能还在抓取队列`);
      }
    }
    note(
      `· GSC sitemap：提交 ${submitted || '未知'} 条 / 期望 ${expectedCount}，错误 ${errorCount}、警告 ${warnCount}，最近下载 ${ours.lastDownloaded ?? '未知'}`
    );
  }

  gscState.status = 'ok';

  // 3) 抽查索引状态：URL Inspection API 偶发超时，重试一次、两路并发，避免整轮检查被拖到几分钟
  const samples = gscSample();
  note(`· GSC 抽查 ${samples.length} 个页面的索引状态`);

  const inspectOne = async (page: Page, attempt = 1): Promise<{ page: Page; data: unknown } | null> => {
    try {
      const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
        method: 'POST',
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: JSON.stringify({ inspectionUrl: page.url, siteUrl: property }),
        signal: AbortSignal.timeout(12_000),
      });
      if (!res.ok) throw new Error(`${res.status}：${(await res.text()).slice(0, 160)}`);
      return { page, data: await res.json() };
    } catch (cause) {
      if (attempt < 2) return inspectOne(page, attempt + 1);
      warn('gsc/inspect-unavailable', `${page.url} 查询失败（已重试）：${(cause as Error).message}`);
      return null;
    }
  };

  const inspected: (({ page: Page; data: unknown }) | null)[] = [];
  for (let i = 0; i < samples.length; i += 2) {
    inspected.push(...(await Promise.all(samples.slice(i, i + 2).map((page) => inspectOne(page)))));
  }

  for (const item of inspected) {
    if (!item) continue;
    const { page } = item;
    const data = item.data as { inspectionResult?: { indexStatusResult?: GscIndexStatus } };

    const result = data.inspectionResult?.indexStatusResult;
    if (!result) {
      warn('gsc/inspect-empty', `${page.url} 没有返回索引状态`);
      continue;
    }
    const state = result.coverageState ?? '状态未知';
    if (result.verdict === 'FAIL') {
      error('gsc/not-indexed', `${page.url} verdict=FAIL，${state}`);
    } else if (result.verdict === 'NEUTRAL') {
      // 最常见的是 "Discovered - currently not indexed"：已知地址但还没抓，属于新站正常阶段
      warn('gsc/pending-index', `${page.url} 还没被收录：${state}`);
    } else if (!/indexed/i.test(state)) {
      warn('gsc/coverage', `${page.url} 收录状态：${state}`);
    }
    if (result.googleCanonical && result.googleCanonical !== page.url) {
      error('gsc/canonical-mismatch', `${page.url} 的 Google canonical 是 ${result.googleCanonical}`);
    }
  }
}


// ---------------------------------------------------------------------------
// 10. 真实性红线：绝对化用语、承诺结果与金额（CLAUDE.md 开头的红线 5、6 与「不展示价格」）
// ---------------------------------------------------------------------------

/**
 * 只放几乎不会有正当用法的词：出现即报错。文章里讲「不要这样写」的句子会带否定词，按行跳过。
 * 确实需要写（例如引用第三方原文）时，在源码同一行加注释 redline-ok 并写明出处。
 */
const REDLINE_TERMS: { pattern: RegExp; label: string }[] = [
  { pattern: /龙头|顶级|首推|最划算|行业第一|全网第一|唯一一家|稳居|源源不断|小巨人/, label: '绝对化用语' },
  { pattern: /保证(排名|推荐|询盘|线索|效果|AI)|确保(排名|推荐)/, label: '承诺结果' },
  { pattern: /#1\b|\bnumber[- ]one\b|\bdominat(e|es|ing)\b|\bguarantee[sd]? (a |your )?(rank|ranking|recommendation|leads)/i, label: 'absolute / guaranteed claim' },
  { pattern: /\d[\d,.]*\s*(万|亿)?\s*(美元|美金|人民币)|(US)?\$\s?\d|¥\s?\d|\b(RMB|USD|CNY)\s?\d/, label: '金额' },
];
const NEGATION = /[？?]|没人|没有|不要|不写|不用|不能|不该|不会|不是|不做|不代表|不保证|承诺|做不到|跳过|别写|别用|别把|避免|禁止|禁用|拒绝|声称|宣称|号称|谨慎|反例|错误写法|\bno\b|\bnot\b|\bneither\b|\bnobody\b|n't\b|n’t\b|cannot|promis|unprovable|\bdo not\b|\bdon’t\b|\bdon't\b|\bavoid|\bnever\b|\bclaim|\bbeware|\bwarning/i;
const REDLINE_SOURCES = ['src/views', 'src/components'];

function redlineHits(text: string): string[] {
  const hits: string[] = [];
  for (const line of text.split(/\n/)) {
    if (line.includes('redline-ok') || NEGATION.test(line)) continue;
    for (const { pattern, label } of REDLINE_TERMS) {
      const match = line.match(pattern);
      if (match) hits.push(`${label}「${match[0]}」：${line.trim().slice(0, 80)}`);
    }
  }
  return hits;
}

function listFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'console' ? [] : listFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

function checkRedline() {
  let count = 0;
  const report = (where: string, text: string) => {
    for (const hit of redlineHits(text)) {
      count += 1;
      error('redline/term', `${where} ${hit}`);
    }
  };
  // 生成出来的对外文本：标题、描述、Markdown 正文（与页面正文同源）、llms.txt
  for (const page of indexable) {
    const label = `${page.path}${page.lang === 'en' ? ' (en)' : ''}`;
    const meta = routeMeta(page.route, page.lang);
    report(`${label} 标题/描述`, `${meta.title}\n${meta.description}\n${meta.metaDescription}`);
    if (hasMarkdown(page.route)) report(label, pageMarkdown(page.route, page.lang) ?? '');
  }
  report('llms.txt', llmsTxt());
  // 视图与组件里直接写死的文案（首页 Hero 等不在 Markdown 版里）；后台（console）不对外，跳过
  for (const file of REDLINE_SOURCES.flatMap((dir) => listFiles(dir))) {
    const text = readFileSync(file, 'utf8')
      .split('\n')
      .filter((line) => !/^\s*(\/\/|\*|\/\*)/.test(line))
      .join('\n');
    report(file, text);
  }
  note(`· 真实性红线扫描：${count ? `${count} 处命中` : '未发现绝对化用语、承诺结果或金额'}`);
}

// ---------------------------------------------------------------------------
// 运行
// ---------------------------------------------------------------------------

const started = Date.now();
checkRoutes();
checkMeta();
checkSchema();
checkMarkdown();
checkSitemap();
checkRobots();
checkLlms();
checkIndexNow();
checkRedline();
if (liveBase) await checkLive(liveBase);
if (gscEnabled) await checkGsc();

if (requireGsc && gscState.status !== 'ok') {
  error('gsc/required', `--require-gsc 要求 GSC 检查通过，实际状态：${gscState.status}`);
}

const errors = issues.filter((issue) => issue.level === 'error');
const warnings = issues.filter((issue) => issue.level === 'warn');

if (jsonOutput) {
  console.log(
    JSON.stringify(
      {
        base: SITE_URL,
        pages: pages.length,
        indexablePages: indexable.length,
        gsc: gscState.status,
        issues,
        errors: errors.length,
        warnings: warnings.length,
      },
      null,
      2
    )
  );
} else {
  const grouped = new Map<string, Issue[]>();
  for (const issue of issues) grouped.set(issue.rule, [...(grouped.get(issue.rule) ?? []), issue]);
  const ordered = [...grouped.entries()].sort(([a], [b]) => {
    const levelA = grouped.get(a)![0].level === 'error' ? 0 : 1;
    const levelB = grouped.get(b)![0].level === 'error' ? 0 : 1;
    return levelA - levelB || a.localeCompare(b);
  });

  for (const [rule, list] of ordered) {
    const mark = list[0].level === 'error' ? '✗' : '⚠';
    console.log(`\n${mark} ${rule}（${list.length}）`);
    for (const issue of list.slice(0, 20)) console.log(`   ${issue.detail}`);
    if (list.length > 20) console.log(`   …还有 ${list.length - 20} 条同类问题`);
  }

  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  console.log(
    `\n${errors.length ? '✗' : '✓'} ${errors.length} 个错误、${warnings.length} 个提醒；检查了 ${pages.length} 个页面（可索引 ${indexable.length}），用时 ${seconds}s`
  );
  if (gscEnabled) console.log(`  GSC：${gscState.status === 'ok' ? '已验证' : gscState.status === 'skipped' ? '未运行（缺服务账号）' : '认证失败'}`);
  if (errors.length) console.log('  错误会直接影响收录 / 富结果 / AI 引用，请修复后再发布。');
}

process.exitCode = errors.length > 0 || (strict && warnings.length > 0) ? 1 : 0;
