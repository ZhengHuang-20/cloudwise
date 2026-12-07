import React from 'react';
import Link from 'next/link';
import { ChevronRight, Sparkles } from 'lucide-react';
import { SERVICE_IDENTITY } from '../components/ui/serviceIdentity';
import { NAV_SERVICES } from '../components/navigation';
import { FaqList } from '../components/FaqList';
import { SERVICE_COUNT_CN, SERVICE_COUNT_EN } from '../lib/features';
import { COMPANY } from '../lib/site';
import { Bi, useLang } from '../context/LanguageContext';
import { useSite } from '../site/SiteContext';
import type { InsightSummary } from '../site/pageData';
import { HOME_FAQS } from '../data/homeFaqs';
import { SERVED_COMPANIES } from '../data/clients';

/**
 * 首页（2026-12 改版，docs/site-redesign-plan-2026-12.md 第 4 节）：8 个区块、可见文字 1,200 字以内，每块只做一件事。
 * 首屏 → 服务过的企业 → 四项服务 → 为什么选我们 → 怎么做 → 案例数据 → 最新文章 → 常见问题与行动条。
 * 只有首屏示意图有一次进场动效；测评表单在 /audit，首页只放按钮。
 * 所有说法都要能在 docs/fact-check.md 里找到「已核实」的出处，示意内容标明「示例」。
 */

const WHY: { title: Bi; body: Bi; link: Bi; href: string }[] = [
  {
    title: { zh: '每个数字都有出处', en: 'Every number has a source' },
    body: {
      zh: '案例数据写明来源和时间段；不写查不到出处的排名，也不承诺 AI 一定推荐你。',
      en: 'Case figures name the source system and the period. We don’t quote rankings we can’t source, and we don’t promise that AI will recommend you.',
    },
    link: { zh: '看案例数据', en: 'See the case data' },
    href: '/cases/ak-medical',
  },
  {
    title: { zh: '网站、内容和账号归你', en: 'Your website, content and accounts stay yours' },
    body: {
      zh: '账号从第一天起用你的企业主体注册，合作结束提供交接清单，具体以合同为准。',
      en: 'Accounts are registered under your company from day one, and you get a handover list when the work ends. The contract sets out the details.',
    },
    link: { zh: '资产归属说明', en: 'Who owns what' },
    href: '/insights/chingeo-asset-ownership',
  },
  {
    title: { zh: '可以按线索付费', en: 'You can pay per lead' },
    body: {
      zh: 'GEO 可按服务付费，也可按有效线索付费；线索口径与 KPI 合作前商定。',
      en: 'GEO can be paid for as a service or per valid lead. What counts as a lead, and the KPIs, are agreed before we start.',
    },
    link: { zh: '费用与合作方式', en: 'Cost and how we work' },
    href: '/geo-pricing',
  },
];

const STEPS: { title: Bi; body: Bi }[] = [
  {
    title: { zh: '测评基线', en: 'Baseline audit' },
    body: {
      zh: '以海外买家的身份向主流 AI 提问，记下你现在的位置。',
      en: 'We ask the main AI assistants what an overseas buyer would ask, and record where you stand today.',
    },
  },
  {
    title: { zh: '官网与内容', en: 'Website and content' },
    body: {
      zh: '做独立站与谷歌 SEO，把产品、认证和案例写成买家与 AI 都读得懂的页面。',
      en: 'We build the website and run Google SEO, turning products, certifications and cases into pages buyers and AI can read.',
    },
  },
  {
    title: { zh: '站外信源与社媒', en: 'Third-party sources and social' },
    body: {
      zh: '在行业媒体、目录和海外社媒上建立可查证的第三方信息。',
      en: 'We build checkable third-party information in trade media, directories and overseas social media.',
    },
  },
  {
    title: { zh: '复测与调整', en: 'Re-test and adjust' },
    body: {
      zh: '用同一组问题复测，对比变化，再决定下一步。',
      en: 'We re-test with the same questions, compare what changed, then decide the next step.',
    },
  },
];

/** 爱康医疗海外官网的 Search Console 数据（docs/fact-check.md「爱康医疗海外官网的 Google 搜索数据」，已核实） */
const CASE_STATS: { value: string; label: Bi }[] = [
  { value: '272', label: { zh: 'Google 搜索点击', en: 'Clicks' } },
  { value: '8,315', label: { zh: '展示次数', en: 'Impressions' } },
  { value: '8', label: { zh: '平均排名', en: 'Avg. position' } },
];

/** Search Console「成就」：28 天点击次数达到的数值与日期（2026 年） */
const CASE_MILESTONES: { value: string; date: string; label: Bi }[] = [
  { value: '60', date: '2026-09-17', label: { zh: '9 月 17 日', en: '17 Sep' } },
  { value: '70', date: '2026-09-20', label: { zh: '9 月 20 日', en: '20 Sep' } },
  { value: '90', date: '2026-09-30', label: { zh: '9 月 30 日', en: '30 Sep' } },
  { value: '100', date: '2026-11-04', label: { zh: '11 月 4 日', en: '4 Nov' } },
];

/** 首屏示意图：一条 AI 回答，句末的引用角标指向「你的官网」。不是真实测评结果，标明「示例」 */
const AnswerExample: React.FC = () => {
  const { t } = useLang();
  return (
    <figure className="tile overflow-hidden p-0 motion-safe:animate-sheet-in">
      <div className="flex items-center justify-between gap-4 border-b border-separator px-5 py-3.5 sm:px-6">
        <span className="flex items-center gap-2 text-caption font-semibold">
          <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
          {t('AI 回答', 'AI answer')}
        </span>
        <span className="badge">{t('示例', 'Example')}</span>
      </div>
      <div className="px-5 py-6 sm:px-6">
        <p className="ml-auto w-fit max-w-[85%] rounded-card bg-canvas px-4 py-2.5 text-body">
          {t('哪些中国工厂能做 IP67 防水连接器？', 'Which Chinese factories make IP67 waterproof connectors?')}
        </p>
        <p className="mt-5 text-body">
          {t('可以重点看', 'Take a close look at')} <strong className="font-semibold">{t('你的公司', 'your company')}</strong>
          {t('：官网公开了 IP67 测试报告和认证编号', ': its website publishes the IP67 test report and certificate numbers')}
          <span className="cite">1</span>
          {t('，行业目录里也查得到同样的信息', ', and the same details appear in an industry directory')}
          <span className="cite">2</span>
          {t('。', '.')}
        </p>
        <ol className="mt-5 space-y-2 border-t border-separator pt-4 text-caption text-label-secondary">
          <li className="flex items-center gap-2">
            <span className="cite">1</span>
            {t('你的官网 · 产品与认证页', 'Your website · product and certification page')}
          </li>
          <li className="flex items-center gap-2">
            <span className="cite">2</span>
            {t('行业目录 · 供应商档案', 'Industry directory · supplier profile')}
          </li>
        </ol>
      </div>
      <figcaption className="sr-only">{t('示例：AI 在回答里引用你的官网', 'Example: an AI answer that cites your website')}</figcaption>
    </figure>
  );
};

export const HomeView: React.FC<{ insights: InsightSummary[] }> = ({ insights }) => {
  const { lang, t, tb, path } = useLang();
  const { openBooking } = useSite();

  return (
    <div>
      {/* ===================== 1 首屏：标题横跨，下面左文右图 ===================== */}
      <section className="layout-wide pt-[clamp(3.5rem,2rem+5vw,6.5rem)]">
        <p className="eyebrow">{t('外贸 B2B 获客服务商', 'B2B lead generation for Chinese exporters')}</p>
        <h1 className="mt-4 text-display">
          {lang === 'zh' ? (
            <>
              <span className="inline-block">让海外买家</span>
              <br />
              <span className="inline-block">在 Google 和 AI 里</span>
              <span className="inline-block">找到你</span>
            </>
          ) : (
            <>
              Overseas buyers find you <br className="hidden md:inline" />
              on Google and in AI answers
            </>
          )}
        </h1>
        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-intro text-label-secondary">
              {t(
                '做外贸独立站、谷歌 SEO、GEO 与 AI 客服。先免费测一测：买家问 AI 时，会不会提到你。',
                'We build export websites and run Google SEO, GEO and AI customer service. Start with a free check: when buyers ask AI, does it mention you?'
              )}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link href={path('/audit')} className="btn btn-primary btn-lg">
                {t('申请免费测评', 'Get a free audit')}
              </Link>
              <button type="button" onClick={openBooking} className="btn btn-secondary btn-lg">
                {t('预约诊断会', 'Book a call')}
              </button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <AnswerExample />
          </div>
        </div>
      </section>

      {/* ===================== 2 服务过的企业（没有授权，不放 logo） ===================== */}
      <section aria-labelledby="home-clients" className="mt-16 border-y border-separator bg-surface md:mt-24">
        <div className="layout-wide py-7">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <h2 id="home-clients" className="text-caption font-semibold text-label-secondary">
              {t('服务过的企业', 'Companies we have worked with')}
            </h2>
            <p className="badge">{tb(COMPANY.endorsement)}</p>
          </div>
          {/* 名称一行排开（lg 两端对齐），窄屏自然换行 */}
          <ul className="mt-4 flex flex-wrap items-baseline gap-x-8 gap-y-2 lg:justify-between">
            {SERVED_COMPANIES.map((company) => (
              // 没有英文名的企业在英文页仍写中文名，标上语言，读屏软件才会按中文读
              <li
                key={company.name.zh}
                lang={lang === 'en' && /[\u4e00-\u9fff]/.test(company.name.en) ? 'zh-CN' : undefined}
                className="text-title-3 text-label-secondary"
              >
                {tb(company.name)}
                {company.note && <span className="ml-2 text-caption font-normal">{tb(company.note)}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===================== 3 四项服务：列表，不用卡片墙 ===================== */}
      <section aria-labelledby="home-services" className="section layout-wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="home-services" className="text-headline">
              {t(`${SERVICE_COUNT_CN}项服务`, `${SERVICE_COUNT_EN} services`)}
            </h2>
            <p className="mt-5 text-intro text-label-secondary">
              {t('外贸独立站与谷歌 SEO 一起规划、一起交付。', 'Export websites and Google SEO are planned and delivered together.')}
            </p>
            <Link href={path('/services')} className="link mt-6 text-body">
              {t('全部服务', 'All services')}
              <ChevronRight />
            </Link>
          </div>
          <ul className="divide-y divide-separator border-y border-separator lg:col-span-8">
            {NAV_SERVICES.map((item) => {
              const identity = item.service ? SERVICE_IDENTITY[item.service] : undefined;
              return (
                <li key={item.href}>
                  <Link href={path(item.href)} className="group flex items-start gap-5 py-6 sm:gap-6">
                    {identity && <identity.icon className={`mt-0.5 h-7 w-7 shrink-0 ${identity.text}`} aria-hidden="true" />}
                    <span className="min-w-0 flex-1">
                      <span className="block text-title-2 transition-colors group-hover:text-link">{tb(item.fullLabel)}</span>
                      <span className="mt-1 block text-body text-label-secondary">{tb(item.desc)}</span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 self-center text-label-secondary transition-colors group-hover:text-link" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ===================== 4 为什么选我们：3 条可核验的理由 ===================== */}
      <section aria-labelledby="home-why" className="section layout-wide pt-0">
        <h2 id="home-why" className="text-headline">
          {t('为什么选我们', 'Why ChinGEO')}
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {WHY.map((item) => (
            <li key={item.href} className="border-t-2 border-label pt-6">
              <h3 className="text-title-3">{tb(item.title)}</h3>
              <p className="mt-3 text-body text-label-secondary">{tb(item.body)}</p>
              <Link href={path(item.href)} className="link mt-4 text-body">
                {tb(item.link)}
                <ChevronRight />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ===================== 5 怎么做：全页只有这里用编号 ===================== */}
      <section aria-labelledby="home-process" className="section layout-wide pt-0">
        <h2 id="home-process" className="text-headline">
          {t('怎么做', 'How the work runs')}
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((step, index) => (
            <li
              key={step.title.zh}
              className="relative flex gap-4 lg:block lg:pr-4 lg:after:absolute lg:after:left-14 lg:after:-right-2 lg:after:top-5 lg:after:h-px lg:after:bg-separator-strong lg:last:after:hidden"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-separator-strong bg-surface text-body font-semibold tabular-nums">
                {index + 1}
              </span>
              <div className="pt-1.5 lg:pt-0">
                <h3 className="text-title-3 lg:mt-5">{tb(step.title)}</h3>
                <p className="mt-2 text-body text-label-secondary">{tb(step.body)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ===================== 6 案例：数字 + 出处（引用角标） ===================== */}
      <section aria-labelledby="home-case" className="section layout-wide pt-0">
        <div className="tile grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-caption text-label-secondary">{t('案例 · 港股上市（1789.HK）· 骨科植入物', 'Case · HKEX-listed (1789) · orthopaedic implants')}</p>
            <h2 id="home-case" className="mt-3 text-title-1">
              {t('爱康医疗：新建英文海外官网', 'Aikang Medical: a new English website for overseas buyers')}
            </h2>
            <p className="mt-4 text-body text-label-secondary">
              {t(
                '新建海外官网 ak-medical-global.com 的 Google 搜索数据。',
                'Google Search data for the new overseas site, ak-medical-global.com.'
              )}
            </p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-body">
              <Link href={path('/cases/ak-medical')} className="link">
                {t('阅读案例', 'Read the case')}
                <ChevronRight />
              </Link>
              <Link href={path('/cases')} className="link">
                {t('全部案例', 'All cases')}
                <ChevronRight />
              </Link>
            </p>
          </div>

          <div className="lg:col-span-7">
            <dl className="grid grid-cols-3 gap-x-6 gap-y-4">
              {CASE_STATS.map((stat) => (
                <div key={stat.value} className="flex flex-col">
                  <dt className="text-caption text-label-secondary">
                    {tb(stat.label)}
                    <span className="cite">1</span>
                  </dt>
                  {/* 标签在窄屏会折行，数字统一贴底对齐 */}
                  <dd className="mt-auto pt-1 text-title-1 tabular-nums sm:text-headline">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 text-caption text-label-secondary">
              {t('28 天点击次数达到', '28-day clicks reached')}
              <span className="cite">2</span>
            </p>
            <ol className="mt-3 grid grid-cols-4 border-t border-separator">
              {CASE_MILESTONES.map((m) => (
                <li key={m.date} className="relative pt-4">
                  <span className="absolute -top-1 left-0 h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                  <span className="block text-title-3 tabular-nums">{m.value}</span>
                  <time dateTime={m.date} className="block text-caption text-label-secondary">
                    {tb(m.label)}
                  </time>
                </li>
              ))}
            </ol>

            <ol className="mt-8 space-y-2 border-t border-separator pt-4 text-caption text-label-secondary">
              <li className="flex gap-2">
                <span className="cite shrink-0">1</span>
                <span>
                  {t(
                    'Search Console 效果报告，2026-08-15 至 2026-11-13，网页搜索；点击最多的是品牌词 ak medical。',
                    'Search Console performance report, 15 Aug to 13 Nov 2026, web search. The top query by clicks is the brand term “ak medical”.'
                  )}
                </span>
              </li>
              <li className="flex gap-2">
                <span className="cite shrink-0">2</span>
                <span>{t('Search Console 成就通知。', 'Search Console achievements.')}</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ===================== 7 最新 3 篇文章 ===================== */}
      {insights.length > 0 && (
        <section aria-labelledby="home-insights" className="section layout-wide pt-0">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="home-insights" className="text-headline">
              {t('最新文章', 'Latest articles')}
            </h2>
            <Link href={path('/insights')} className="link text-body">
              {t('全部文章', 'All articles')}
              <ChevronRight />
            </Link>
          </div>
          <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {insights.map((item) => (
              <li key={item.slug} className="border-t border-separator pt-5">
                <time dateTime={item.publishedAt} className="block text-caption tabular-nums text-label-secondary">
                  {item.publishedAt}
                </time>
                <h3 className="mt-2 text-title-3">
                  <Link href={path(`/insights/${item.slug}`)} className="transition-colors hover:text-link">
                    {item.title}
                  </Link>
                </h3>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ===================== 8 常见问题（折叠）+ 行动条 ===================== */}
      <section aria-labelledby="home-faq" className="section layout-wide pt-0">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="home-faq" className="text-headline">
              {t('常见问题', 'FAQ')}
            </h2>
            <p className="mt-6 flex flex-col items-start gap-2 text-body">
              <Link href={path('/insights/geo-vs-seo')} className="link">
                {t('GEO 与 SEO 的区别', 'GEO vs SEO')}
                <ChevronRight />
              </Link>
              <Link href={path('/about')} className="link">
                {t('关于我们', 'About us')}
                <ChevronRight />
              </Link>
            </p>
          </div>
          <FaqList collapsible hideTitle className="lg:col-span-8" items={HOME_FAQS.map((f) => ({ q: tb(f.q), a: tb(f.a) }))} />
        </div>
      </section>

      <section aria-labelledby="home-cta" className="layout-wide pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <div className="band-accent px-6 py-14 text-center md:px-12 md:py-20">
          <h2 id="home-cta" className="text-headline text-on-accent">
            {t('先看看 AI 怎么回答你的买家', 'See how AI answers your buyers')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-intro">
            {t('测评免费。提交官网或品牌名，顾问测完后联系你交付报告。', 'The audit is free. Send your website or brand name, and a consultant will contact you with the report.')}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link href={path('/audit')} className="btn btn-inverse btn-lg">
              {t('申请免费测评', 'Get a free audit')}
            </Link>
            <button type="button" onClick={openBooking} className="btn btn-outline-inverse btn-lg">
              {t('预约诊断会', 'Book a call')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
