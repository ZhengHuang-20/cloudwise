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

  if (!/rel="canonical"/i.test(html)) error(path, 'canonical', '缺少 canonical');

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

const main = async () => {
  const started = Date.now();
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
    console.log(`检查 ${base}`);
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
