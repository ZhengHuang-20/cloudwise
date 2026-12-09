/**
 * 部署后站内 QA：抓取 sitemap 里的全部页面，检查标题唯一性、H1 数量、canonical、JSON-LD 可解析性，
 * 并抽查站内链接是否可达。只读，不写文件；用于上线后与 CI 回归。
 *
 *   npx tsx scripts/seo-qa.ts                          # 默认检查 http://localhost:3000
 *   npx tsx scripts/seo-qa.ts --base=https://chingeo.com
 *   npx tsx scripts/seo-qa.ts --base=https://chingeo.com --json
 *   npx tsx scripts/seo-qa.ts --base=https://chingeo.com --skip-links   # 只查页面本身
 *
 * 退出码：有 error 时为 1，便于 CI 与上线流程使用。
 *
 * 与 scripts/seo-audit.ts 的分工：seo-audit 在构建前读源码做静态规范检查（不需要服务器）；
 * 本脚本在部署后抓真实 HTML，验证「线上实际输出」是否正确。两者互补。
 */

import { breadcrumbMismatch, canonicalOf, faqQuestionsNotVisible, htmlLang } from './qa-checks';

const argv = process.argv.slice(2);
const arg = (name: string, fallback: string) => {
  const hit = argv.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (!hit) return fallback;
  return hit.includes('=') ? hit.slice(hit.indexOf('=') + 1) : 'true';
};

const base = arg('base', 'http://localhost:3000').replace(/\/+$/, '');
const asJson = argv.includes('--json');
const skipLinks = argv.includes('--skip-links');
const limit = Number(arg('limit', '0')) || 0;

const CONCURRENCY = 8;
const TIMEOUT_MS = 30_000;

interface Issue {
  level: 'error' | 'warn';
  page: string;
  rule: string;
  detail: string;
}

const issues: Issue[] = [];
const error = (page: string, rule: string, detail: string) => issues.push({ level: 'error', page, rule, detail });
const warn = (page: string, rule: string, detail: string) => issues.push({ level: 'warn', page, rule, detail });

const fetchHtml = async (url: string) => {
  const res = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'user-agent': 'seo-qa/1.0 (+https://chingeo.com)' },
  });
  return { status: res.status, text: await res.text() };
};

const tagText = (html: string, tag: string) => {
  const match = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i').exec(html);
  return match ? match[1].replace(/<[^>]+>/g, '').trim() : '';
};

const pageUrls = async () => {
  const { status, text } = await fetchHtml(`${base}/sitemap.xml`);
  if (status !== 200) throw new Error(`sitemap.xml 返回 ${status}`);
  // sitemap 里的 loc 是正式域名；检查目标可能是本地或预览地址，统一改写为 --base 的域名
  return [...text.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map((m) => m[1].trim().replace(/^https?:\/\/[^/]+/, ''));
};

const mapLimit = async <T, R>(items: T[], fn: (item: T, index: number) => Promise<R>) => {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index], index);
    }
  };
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, worker));
  return results;
};

const internalLinks = new Set<string>();
const linkSource = new Map<string, string>();

const checkPage = async (url: string) => {
  const path = url || '/';
  let html = '';
  try {
    const res = await fetchHtml(`${base}${path}`);
    if (res.status !== 200) {
      error(path, 'status', `HTTP ${res.status}`);
      return;
    }
    html = res.text;
  } catch (e) {
    error(path, 'fetch', String((e as Error).message).slice(0, 120));
    return;
  }

  const title = tagText(html, 'title');
  if (!title) error(path, 'title', '缺少 <title>');
  else titleOf.set(posixTitleKey(path), title);

  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1Count !== 1) error(path, 'h1', `H1 数量为 ${h1Count}`);

  const canonical = canonicalOf(html);
  if (!canonical) error(path, 'canonical', '缺少 canonical');
  else if (/[?#]/.test(canonical)) error(path, 'canonical-query', `canonical 带了查询参数或锚点：${canonical}`);

  // 结构化数据要与页面可见内容一致：FAQ 问题在正文里看得到，面包屑名称与页面上的面包屑一致
  for (const question of faqQuestionsNotVisible(html)) error(path, 'faq-not-visible', `FAQPage 的问题不在页面正文里：「${question.slice(0, 60)}」`);
  const crumbs = breadcrumbMismatch(html);
  if (crumbs) error(path, 'breadcrumb-mismatch', `页面：${crumbs.visible.join(' › ')}；JSON-LD：${crumbs.jsonLd.join(' › ')}`);

  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(block[1]);
    } catch {
      error(path, 'jsonld', 'JSON-LD 无法解析');
      break;
    }
  }

  for (const match of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const href = match[1];
    if (href.startsWith('/_next') || href.startsWith('/api') || href.startsWith('/md-pages') || href.startsWith('/og')) continue;
    internalLinks.add(href);
    if (!linkSource.has(href)) linkSource.set(href, path);
  }
};

/** 标题重复检测的 key：中文页与英文页同标题不算重复 */
const titleOf = new Map<string, string>();
const posixTitleKey = (path: string) => path.replace(/^\/en(?=\/|$)/, '') || '/';

/**
 * 旧地址与常见变体的跳转：必须是永久跳转（301/308）、Location 非空，最终落到 200 的规范地址。
 * 期望目标是站内路径；跳到另一个域名（仅中文站把 /en 交给英文站）时只核对跳转本身。
 */
const REDIRECTS: [from: string, to: string][] = [
  ['/en', '/'],
  ['/en/', '/'],
  ['/en/services', '/services'],
  ['/index', '/'],
  ['/services/', '/services'],
  ['/services/seo-website', '/services/website'],
  ['/services/fde', '/services'],
  ['/academy/fde', '/academy'],
  ['/glossary/fde', '/glossary'],
  ['/insights/llms-txt-guide', '/insights'],
];

/** 仅中文站（yunduanzhijian.com）另有的跳转：chingeo.com 习惯的 /zh 前缀跳回根路径；/en 系列跳到 chingeo.com，只核对跳转本身 */
const ZH_ONLY_REDIRECTS: [from: string, to: string][] = [
  ['/zh', '/'],
  ['/zh/services', '/services'],
  ['/zh/services/geo.md', '/services/geo.md'],
];

const checkRedirect = async ([from, to]: [string, string]) => {
  let url = `${base}${from}`;
  for (let hop = 0; hop < 5; hop++) {
    const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (res.status === 200) {
      const final = new URL(url);
      if (final.origin === new URL(base).origin && final.pathname !== to) error(from, 'redirect-target', `落到 ${final.pathname}，期望 ${to}`);
      if (hop === 0) error(from, 'redirect-missing', '没有跳转，直接返回 200');
      return;
    }
    if (![301, 308].includes(res.status)) {
      error(from, 'redirect-status', `第 ${hop + 1} 跳返回 HTTP ${res.status}，期望 301/308`);
      return;
    }
    const location = res.headers.get('location') ?? '';
    if (!location) {
      error(from, 'redirect-empty-location', `第 ${hop + 1} 跳的 Location 为空`);
      return;
    }
    const next = new URL(location, url);
    if (next.origin !== new URL(base).origin) return; // 跨域交给另一个站点，跳转本身合格
    url = next.href;
  }
  error(from, 'redirect-loop', '超过 5 次跳转');
};

/** 带跟踪参数访问时 canonical 不能带参数（Next 的 metadata canonical 是静态的，这里防回归） */
const checkQueryCanonical = async () => {
  const path = '/services?utm_source=seo-qa&gclid=seo-qa';
  const { status, text } = await fetchHtml(`${base}${path}`);
  if (status !== 200) return error(path, 'status', `HTTP ${status}`);
  const canonical = canonicalOf(text);
  if (!canonical || /[?#]/.test(canonical)) error(path, 'canonical-query', `canonical 为「${canonical}」，应是不带参数的规范地址`);
};

const main = async () => {
  const started = Date.now();
  // 站点模式按首页的 <html lang> 判断，不依赖运行本脚本时的环境变量
  const zhOnly = htmlLang((await fetchHtml(`${base}/`)).text).startsWith('zh');
  await mapLimit(zhOnly ? [...REDIRECTS, ...ZH_ONLY_REDIRECTS] : REDIRECTS, checkRedirect);
  await checkQueryCanonical();
  const urls = await pageUrls();
  const targets = limit > 0 ? urls.slice(0, limit) : urls;

  await mapLimit(targets, checkPage);

  // 标题重复
  const seen = new Map<string, string>();
  for (const [key, title] of titleOf) {
    if (seen.has(title)) error(key, 'title-duplicate', `与 ${seen.get(title)} 标题相同：「${title.slice(0, 60)}」`);
    else seen.set(title, key);
  }

  // 站内链接可达性
  if (!skipLinks) {
    const paths = [...internalLinks].filter((p) => !p.endsWith('.xml') && !p.endsWith('.txt'));
    await mapLimit(paths, async (path) => {
      try {
        const res = await fetch(`${base}${path}`, { redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (res.status !== 200) error(path, 'broken-link', `HTTP ${res.status}（来自 ${linkSource.get(path) ?? '未知页面'}）`);
      } catch (e) {
        error(path, 'broken-link', `请求失败（来自 ${linkSource.get(path) ?? '未知页面'}）：${String((e as Error).message).slice(0, 80)}`);
      }
    });
  }

  const errors = issues.filter((i) => i.level === 'error');
  const warns = issues.filter((i) => i.level === 'warn');
  const summary = {
    base,
    mode: zhOnly ? 'zh-only' : 'bilingual',
    pages: targets.length,
    internalLinks: internalLinks.size,
    errors: errors.length,
    warnings: warns.length,
    seconds: Number(((Date.now() - started) / 1000).toFixed(1)),
    issues,
  };

  if (asJson) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(`检查 ${base}（${zhOnly ? '仅中文站' : '双语站'}）`);
    console.log(`· 页面：${targets.length}；站内链接：${internalLinks.size}；用时 ${summary.seconds}s`);
    for (const issue of issues.slice(0, 50)) console.log(`${issue.level === 'error' ? '✗' : '⚠'} [${issue.rule}] ${issue.page}：${issue.detail}`);
    console.log('');
    console.log(errors.length === 0 && warns.length === 0 ? '✓ 0 个错误、0 个提醒' : `${errors.length} 个错误、${warns.length} 个提醒`);
  }

  process.exitCode = errors.length ? 1 : 0;
};

main().catch((e) => {
  console.error(`检查失败：${String((e as Error)?.message ?? e)}`);
  process.exitCode = 1;
});
