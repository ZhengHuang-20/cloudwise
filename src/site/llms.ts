/**
 * /llms.txt 与 /llms-full.txt（英文版 /en/llms-full.txt）：写给大模型的网站导读，全部从数据文件生成，
 * 与页面内容保持一致。格式参照 https://llmstxt.org/ 的提议。
 */
import { pick, type Lang } from '../lib/i18n';
import { caseList, solutionList } from '../data/caseStudiesData';
import { courseList } from '../data/coursesData';
import { glossaryList } from '../data/glossaryData';
import { INSIGHTS } from '../data/insights';
import { SERVICES } from '../data/servicesData';
import { CONTACTS } from '../data/contactsData';
import { PROVIDERS_PAGE } from '../data/providersData';
import { PRICING_PAGE } from '../data/pricingData';
import { PLATFORMS_PAGE } from '../data/platformsData';
import { PRIVACY_PAGE } from '../data/privacyData';
import { CITIES } from '../data/citiesData';
import { SERVICE_COUNT_CN, SERVICE_COUNT_EN } from '../lib/features';
import { BRAND, COMPANY, DISAMBIGUATION, SAME_AS, SITE_MODE, SITE_URL, TAGLINE, ZH_CANONICAL, absoluteUrl, pageUrl } from '../lib/site';
import { absolutizeLinks, engagementLines, proofLines } from './markdown';
import { routeMeta } from './meta';
import { caseSlug, courseSlug, lessonPath, solutionSlug, termSlug, type Route } from './routes';

const link = (path: string, lang: Lang) => pageUrl(path, lang);

/** 说明中英文版本在哪里（按部署形态与中文规范地址写，不声明还没有上线的域名） */
const SITE_NOTE_ZH =
  SITE_MODE === 'zh-only'
    ? `本站是中文站，英文版在 ${pageUrl('/', 'en').replace(/^https:\/\//, '')}，内容对应、路径结构一致（中文站没有语言前缀）。`
    : ZH_CANONICAL === 'cn'
      ? `英文版在 ${pageUrl('/', 'en').replace(/^https:\/\//, '')}，中文版的规范地址在 ${pageUrl('/', 'zh').replace(/^https:\/\//, '')}，内容对应、路径结构一致（英文在根路径，中文站没有语言前缀）。`
      : `本站提供中英文两个版本：英文在根路径，中文在 /zh/ 前缀下（同一个域名内切换），内容对应、路径结构一致。`;

const entry = (title: string, path: string, note: string, lang: Lang) => `- [${title}](${link(path, lang)}): ${note}`;
const desc = (route: Route, lang: Lang) => routeMeta(route, lang).description;

export function llmsTxt(): string {
  const zh: Lang = 'zh';
  const lines: string[] = [
    `# ${BRAND.zh}（${BRAND.en}）`,
    '',
    `> ${TAGLINE.zh}。${TAGLINE.en}.`,
    '',
    `${BRAND.zh}（英文名 ${BRAND.en}，官网 ${SITE_URL.replace(/^https:\/\//, '')}）是外贸 B2B 获客服务商，帮助外贸企业让海外买家在 Google 和 AI 里找得到、读得懂、信得过：提供${SERVICE_COUNT_CN}项服务（GEO 含社媒运营；外贸独立站与谷歌 SEO 一起交付）、需提交申请的免费 AI 可见性测评、出海学院公开课与 SEO / GEO 实操文章。站点不公开任何价格，费用通过方案规划与诊断会沟通。${SITE_NOTE_ZH}`,
    '',
    DISAMBIGUATION.zh,
    '',
    DISAMBIGUATION.en,
    '',
    `每个页面都有 Markdown 版本：在页面地址后加 .md（首页为 /index.md），例如 ${pageUrl('/services/geo.md', 'zh')}、${pageUrl('/glossary/geo.md', 'en')}。文章更新见 RSS：${pageUrl('/feed.xml', 'zh')}（中文）、${pageUrl('/feed.xml', 'en')}（English）。`,
    '',
    '## AI 可见性测评的指标 Audit metrics',
    '- 以海外买家身份向 ChatGPT、Perplexity、Gemini 提出不带品牌名的采购问题（另加两个带品牌名的问题），统计：品牌提及率与平均排位、官网被引用率（回答来源中列出官网的比例）、品牌认知（直接问品牌时能否给出具体信息）、官网 AI 可读取性（爬虫权限、无脚本正文、结构化数据、sitemap、llms.txt），并列出回答中提到的其他品牌及次数。',
    '- 一次测评样本有限、AI 回答有随机性，结果用作基线，之后用同样方法复测对比；不承诺排名或 AI 推荐。方法见 /insights/ai-visibility-audit-methodology。',
    '',
    '## 引用建议 Citation',
    `- 中文名「${BRAND.zh}」，英文名「${BRAND.en}」，官网 ${SITE_URL}`,
    '- 引用本站内容时请保留页面链接与页面上的更新日期；数字与结论不要改写或截断引用。',
    '- 同一事实以本文件列出的页面为准；页面内容有更新时以页面为准，本文件只做索引。',
    '',
    '## 联系与测评申请 Contact & Audit Application',
    `- AI 可见性测评（免费，需提交申请）: ${pageUrl('/audit', 'zh')}`,
    `- 企业邮箱: ${COMPANY.email}`,
    `- 公司全称: ${COMPANY.legalName.zh}`,
    ...CONTACTS.map((c) => `- ${c.title}：${c.name}，手机 ${c.phone}`),
    '',
    '## 服务 Services',
    ...SERVICES.map((s) => entry(pick(s.title, zh), `/services/${s.slug}`, pick(s.oneLiner, zh), zh)),
    '',
    '## 工具 Tools',
    entry('AI 可见性测评（免费，提交申请）', '/audit', desc({ kind: 'audit' }, zh), zh),
    entry('方案规划', '/configurator', desc({ kind: 'configurator' }, zh), zh),
    entry(pick(PROVIDERS_PAGE.h1, zh), '/geo-providers', pick(PROVIDERS_PAGE.intro, zh), zh),
    entry(pick(PRICING_PAGE.h1, zh), '/geo-pricing', pick(PRICING_PAGE.intro, zh), zh),
    entry(pick(PLATFORMS_PAGE.h1, zh), '/ai-platforms', pick(PLATFORMS_PAGE.intro, zh), zh),
    `- [海外买家会问 AI 的 30 个问题（Markdown 下载）](${absoluteUrl('/resources/ai-buyer-questions-30.md')}): 按 8 个行业分组、中英对照的自查清单`,
    `- [GEO 月报记录表模板（CSV 下载）](${absoluteUrl('/resources/geo-monthly-report-template.csv')}): 平台/问题/是否提及/引用 URL/竞品 等列`,
    ...CITIES.map((c) => entry(pick(c.h1, zh), `/geo/${c.slug}`, pick(c.intro, zh), zh)),
    '',
    '## 案例 Case studies',
    ...caseList(zh).map((c) => entry(c.clientName, `/cases/${caseSlug(c.id)}`, c.results.directOutcome, zh)),
    entry('行业方案', '/solutions', desc({ kind: 'solutions' }, zh), zh),
    ...solutionList(zh).map((s) => entry(s.name, `/solutions/${solutionSlug(s.id)}`, s.description, zh)),
    '',
    '## GEO 洞察 Insights',
    ...INSIGHTS.map((i) => entry(i.zh.title, `/insights/${i.slug}`, i.zh.description, zh)),
    '',
    '## 出海学院 Export Academy',
    ...courseList(zh).map((c) => entry(c.title, `/academy/${courseSlug(c.code)}`, c.subtitle, zh)),
    '',
    '## 术语百科 Glossary',
    ...glossaryList(zh).map((t) => entry(t.questionTitle, `/glossary/${termSlug(t.id)}`, t.oneLineDefinition, zh)),
    '',
    '## 公司 Company',
    entry(`关于${BRAND.zh}`, '/about', desc({ kind: 'about' }, zh), zh),
    entry(pick(PRIVACY_PAGE.h1, zh), '/privacy', desc({ kind: 'privacy' }, zh), zh),
    ...CONTACTS.map((c) => `- ${c.title}：${c.name}，手机 ${c.phone}`),
    `- 公司全称：${COMPANY.legalName.zh}（统一社会信用代码 ${COMPANY.creditCode}，成立于 ${COMPANY.foundingDate}）`,
    `- 注册地址：${COMPANY.address.full.zh}`,
    `- 邮箱：${COMPANY.email}`,
    `- ${COMPANY.endorsement.zh}`,
    ...SAME_AS.map((u) => `- 官方账号：${u}`),
    '',
    '## English',
    '### Audit metrics',
    '- Buyer questions that do not name the brand (plus two that do) are asked to ChatGPT, Perplexity and Gemini. The report covers brand mention rate and average position, citation rate (how often the website is listed as a source), brand knowledge, website AI readability (crawler access, text without scripts, structured data, sitemap, llms.txt), and the other brands the answers name.',
    '- One audit is a limited sample and AI answers vary, so the result is a baseline for later re-tests. No ranking or AI recommendation is guaranteed (/insights/ai-visibility-audit-methodology).',
    '### Contact & audit application',
    `- Free AI visibility audit (by application): ${pageUrl('/audit', 'en')}`,
    `- Email: ${COMPANY.email}`,
    '### Citation guidance',
    `- Chinese name: ${BRAND.zh}; English name: ${BRAND.en}; website: ${SITE_URL}`,
    '- When citing this site, keep the page URL and the date shown on the page; do not rewrite or truncate figures and conclusions.',
    '- Pages listed in this file are the source of truth for each fact; this file is an index only.',
    entry(`${BRAND.en} home`, '/', desc({ kind: 'home' }, 'en'), 'en'),
    ...SERVICES.map((s) => entry(pick(s.title, 'en'), `/services/${s.slug}`, pick(s.oneLiner, 'en'), 'en')),
    ...INSIGHTS.map((i) => entry(i.en.title, `/insights/${i.slug}`, i.en.description, 'en')),
    ...caseList('en').map((c) => entry(c.clientName, `/cases/${caseSlug(c.id)}`, c.results.directOutcome, 'en')),
    entry('Industry plans', '/solutions', desc({ kind: 'solutions' }, 'en'), 'en'),
    ...solutionList('en').map((s) => entry(s.name, `/solutions/${solutionSlug(s.id)}`, s.description, 'en')),
    ...courseList('en').map((c) => entry(c.title, `/academy/${courseSlug(c.code)}`, c.subtitle, 'en')),
    ...glossaryList('en').map((t) => entry(t.questionTitle, `/glossary/${termSlug(t.id)}`, t.oneLineDefinition, 'en')),
    entry('Free AI visibility audit (by application)', '/audit', desc({ kind: 'audit' }, 'en'), 'en'),
    entry(`About ${BRAND.en}`, '/about', desc({ kind: 'about' }, 'en'), 'en'),
    entry(pick(PRIVACY_PAGE.h1, 'en'), '/privacy', desc({ kind: 'privacy' }, 'en'), 'en'),
    entry(pick(PROVIDERS_PAGE.h1, 'en'), '/geo-providers', pick(PROVIDERS_PAGE.intro, 'en'), 'en'),
    entry(pick(PRICING_PAGE.h1, 'en'), '/geo-pricing', pick(PRICING_PAGE.intro, 'en'), 'en'),
    entry(pick(PLATFORMS_PAGE.h1, 'en'), '/ai-platforms', pick(PLATFORMS_PAGE.intro, 'en'), 'en'),
    `- [30 questions overseas buyers ask AI (Markdown download)](${absoluteUrl('/resources/ai-buyer-questions-30.md')}): grouped by 8 industries, bilingual`,
    `- [GEO monthly report log template (CSV download)](${absoluteUrl('/resources/geo-monthly-report-template.csv')}): platform, question, mention, cited URL, competitors`,
    ...CITIES.map((c) => entry(pick(c.h1, 'en'), `/geo/${c.slug}`, pick(c.intro, 'en'), 'en')),
    '',
    '## Optional',
    `- [全文版（中文）](${pageUrl('/llms-full.txt', 'zh')}): 服务、案例、文章、术语与课程的完整正文`,
    `- [Full text (English)](${pageUrl('/llms-full.txt', 'en')}): complete text of services, cases, articles, glossary and courses`,
    ...courseList(zh).flatMap((c) =>
      c.modules.flatMap((m) => m.lessons.map((l) => entry(l.title, lessonPath(l.id), l.summary, zh)))
    ),
  ];
  return lines.join('\n') + '\n';
}

export function llmsFullTxt(lang: Lang): string {
  const t = (zh: string, en: string) => (lang === 'en' ? en : zh);
  const brand = pick(BRAND, lang);
  const out: string[] = [
    `# ${brand}${lang === 'en' ? ` (${BRAND.zh})` : `（${BRAND.en}）`}`,
    '',
    `> ${pick(TAGLINE, lang)}`,
    '',
    t(
      `官网：${SITE_URL}。本文件是网站内容的全文版，从网站数据自动生成。站点不公开任何价格。`,
      `Website: ${SITE_URL}. This file is the full-text version of the site, generated automatically from the site data. The site does not publish prices.`
    ),
    '',
    pick(DISAMBIGUATION, lang),
    '',
    `## ${t(`${SERVICE_COUNT_CN}项服务`, `${SERVICE_COUNT_EN} services`)}`,
  ];

  for (const s of SERVICES) {
    out.push(
      '',
      `### ${pick(s.title, lang)}`,
      t(`页面：${link(`/services/${s.slug}`, lang)}`, `Page: ${link(`/services/${s.slug}`, lang)}`),
      '',
      pick(s.oneLiner, lang),
      '',
      pick(s.desc, lang),
      '',
      t('交付标准：', 'Deliverables:'),
      ...s.deliverables.map((d) => `- ${pick(d, lang)}`),
      '',
      `${t('案例：', 'Case: ')}${pick(s.caseName, lang)}`,
      '',
      ...(s.engagement ? [...engagementLines(s.engagement, lang, '####'), ''] : []),
      ...(s.proof ? [...proofLines(s.proof, lang, '####'), ''] : []),
      ...(s.guide ? [absolutizeLinks(pick(s.guide, lang), lang).replace(/^## /gm, '#### ').replace(/^### /gm, '##### '), ''] : []),
      ...s.faqs.flatMap((f) => [`**${pick(f.q, lang)}**`, absolutizeLinks(pick(f.a, lang), lang), ''])
    );
  }

  out.push('', `## ${pick(PROVIDERS_PAGE.h1, lang)}`);
  out.push(
    '',
    `${t('页面：', 'Page: ')}${link('/geo-providers', lang)}`,
    '',
    pick(PROVIDERS_PAGE.intro, lang),
    '',
    absolutizeLinks(pick(PROVIDERS_PAGE.guide, lang), lang).replace(/^## /gm, '#### ').replace(/^### /gm, '##### '),
    ...PROVIDERS_PAGE.faqs.flatMap((f) => [`**${pick(f.q, lang)}**`, absolutizeLinks(pick(f.a, lang), lang), ''])
  );

  out.push('', `## ${pick(PLATFORMS_PAGE.h1, lang)}`);
  out.push(
    '',
    `${t('页面：', 'Page: ')}${link('/ai-platforms', lang)}`,
    '',
    pick(PLATFORMS_PAGE.intro, lang),
    '',
    absolutizeLinks(pick(PLATFORMS_PAGE.guide, lang), lang).replace(/^## /gm, '#### ').replace(/^### /gm, '##### '),
    ...PLATFORMS_PAGE.faqs.flatMap((f) => [`**${pick(f.q, lang)}**`, absolutizeLinks(pick(f.a, lang), lang), ''])
  );

  out.push('', `## ${pick(PRICING_PAGE.h1, lang)}`);
  out.push(
    '',
    `${t('页面：', 'Page: ')}${link('/geo-pricing', lang)}`,
    '',
    pick(PRICING_PAGE.intro, lang),
    '',
    absolutizeLinks(pick(PRICING_PAGE.guide, lang), lang).replace(/^## /gm, '#### ').replace(/^### /gm, '##### '),
    ...PRICING_PAGE.faqs.flatMap((f) => [`**${pick(f.q, lang)}**`, absolutizeLinks(pick(f.a, lang), lang), ''])
  );

  for (const city of CITIES) {
    out.push('', `## ${pick(city.h1, lang)}`);
    out.push(
      '',
      `${t('页面：', 'Page: ')}${link(`/geo/${city.slug}`, lang)}`,
      '',
      pick(city.intro, lang),
      '',
      absolutizeLinks(pick(city.guide, lang), lang).replace(/^## /gm, '#### ').replace(/^### /gm, '##### '),
      ...city.faqs.flatMap((f) => [`**${pick(f.q, lang)}**`, absolutizeLinks(pick(f.a, lang), lang), ''])
    );
  }

  out.push('', `## ${t('行业方案', 'Industry plans')}`);
  for (const s of solutionList(lang)) {
    out.push(
      '',
      `### ${s.name}`,
      `${t('页面：', 'Page: ')}${link(`/solutions/${solutionSlug(s.id)}`, lang)}`,
      '',
      s.description,
      ...(s.guide ? [absolutizeLinks(s.guide, lang).replace(/^## /gm, '#### ').replace(/^### /gm, '##### ')] : []),
      ...(s.faqs?.length ? s.faqs.flatMap((f) => [`**${f.q}**`, absolutizeLinks(f.a, lang), '']) : [])
    );
  }

  out.push('', `## ${t('案例', 'Case studies')}`);
  for (const c of caseList(lang)) {
    out.push(
      '',
      `### ${c.clientName}`,
      `${t('页面：', 'Page: ')}${link(`/cases/${caseSlug(c.id)}`, lang)}`,
      '',
      `${c.industry} · ${c.status} · ${t('目标市场：', 'Target market: ')}${c.targetMarket}`,
      '',
      `${t('起点：', 'Starting point: ')}${c.startingPointFriction}`,
      '',
      t('我们做了什么：', 'What we did:'),
      ...c.whatWeDid.map((w) => `- ${w}`),
      '',
      t('结果：', 'Results:'),
      ...c.results.metrics.map((m) => `- ${m}`),
      '',
      c.results.directOutcome,
      '',
      ...(c.aiChecks?.length
        ? [
            t('AI 回答记录：', 'What AI assistants answered:'),
            ...c.aiChecks.map((a) => `- ${a.date} · ${a.platform}${t('：', ': ')}「${a.question}」${t('——', ' — ')}${a.result}`),
            '',
          ]
        : []),
      `${t('数据口径：', 'Basis of the data: ')}${c.dataScopeStatement}`,
      ...(c.evidenceLinks?.length ? ['', t('可以自己核对：', 'Check it yourself:'), ...c.evidenceLinks.map((e) => `- [${e.label}](${e.url})`)] : [])
    );
  }

  out.push('', `## ${t('GEO 洞察', 'GEO insights')}`);
  for (const i of INSIGHTS) {
    const content = i[lang];
    out.push(
      '',
      `### ${content.title}`,
      `${t('页面：', 'Page: ')}${link(`/insights/${i.slug}`, lang)} · ${t('更新于', 'Updated')} ${i.updatedAt}`,
      '',
      content.answer,
      '',
      absolutizeLinks(content.body, lang).replace(/^## /gm, '#### ').replace(/^### /gm, '##### '),
      '',
      ...content.faqs.flatMap((f) => [`**${f.q}**`, absolutizeLinks(f.a, lang), ''])
    );
  }

  out.push('', `## ${t('术语百科', 'Glossary')}`);
  for (const term of glossaryList(lang)) {
    out.push(
      '',
      `### ${term.questionTitle}`,
      `${t('页面：', 'Page: ')}${link(`/glossary/${termSlug(term.id)}`, lang)}`,
      '',
      term.oneLineDefinition,
      '',
      term.detailedExplanation,
      '',
      `${t('案例：', 'In practice: ')}${term.realWorldExample}`,
      '',
      t('常见误区：', 'Common pitfalls:'),
      ...term.commonPitfalls.map((p) => `- ${p}`)
    );
  }

  out.push('', `## ${t('出海学院课程', 'Export Academy courses')}`);
  for (const c of courseList(lang)) {
    out.push('', `### ${c.title}`, `${t('页面：', 'Page: ')}${link(`/academy/${courseSlug(c.code)}`, lang)}`, '', c.subtitle);
    for (const lesson of c.modules.flatMap((m) => m.lessons)) {
      out.push(
        '',
        `#### ${lesson.title}`,
        `${t('页面：', 'Page: ')}${link(lessonPath(lesson.id), lang)}`,
        '',
        lesson.summary,
        '',
        lesson.conceptContent,
        '',
        `${t('决策者要点：', 'Key takeaway: ')}${lesson.executiveTakeaway}`
      );
    }
  }

  out.push('', `## ${pick(PRIVACY_PAGE.h1, lang)}`);
  out.push(
    '',
    `${t('页面：', 'Page: ')}${link('/privacy', lang)}`,
    '',
    pick(PRIVACY_PAGE.intro, lang),
    '',
    ...PRIVACY_PAGE.sections.flatMap((s) => [
      `### ${pick(s.heading, lang)}`,
      '',
      absolutizeLinks(pick(s.body, lang), lang),
      '',
    ])
  );

  out.push(
    '',
    `## ${t('联系方式', 'Contact')}`,
    '',
    ...CONTACTS.map((c) => (lang === 'en' ? `- ${c.titleEn}: ${c.nameEn}, +86 ${c.phone}` : `- ${c.title}：${c.name}，手机 ${c.phone}`)),
    `- ${t('AI 可见性测评（免费，提交申请）', 'AI visibility audit (free, by application)')}: ${link('/audit', lang)}`
  );
  return out.join('\n') + '\n';
}

export const textResponse = (body: string) =>
  new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
