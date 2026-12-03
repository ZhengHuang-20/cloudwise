import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronRight, ListChecks, Lock, Radar } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { SERVICE_IDENTITY, ServiceKey } from '../components/ui/serviceIdentity';
import { SERVICE_COUNT_CN, SERVICE_COUNT_EN, SHOW_FDE } from '../lib/features';
import { Bi, useLang } from '../context/LanguageContext';
import { VisibilityAudit } from './home/LazyVisibilityAudit';
import { useSite } from '../site/SiteContext';
import { SERVICES as SERVICE_DATA } from '../data/servicesData';
import { HOME_FAQS } from '../data/homeFaqs';
import { FaqList } from '../components/FaqList';

interface ServiceCard {
  key: ServiceKey;
  title: Bi;
  desc: Bi;
  link: Bi;
}

// 顺序即展示顺序：GEO 与 FDE 是主推服务，排在最前
const ALL_SERVICES: ServiceCard[] = [
  {
    key: 'geo',
    title: { zh: '出海 GEO 服务', en: 'Export GEO services' },
    desc: {
      zh: '海外采购商向 ChatGPT、Perplexity、Google AI 概览询问供应商时，提高你的品牌被引用的机会，并每月复测给你看。可以按线索付费，KPI 双方商定。',
      en: 'When overseas buyers ask ChatGPT, Perplexity or Google AI Overviews for suppliers, we improve the chance your brand gets cited, and re-test every month so you can see the result. You can pay per lead, with KPIs agreed together.',
    },
    link: { zh: '了解 GEO 信源方案', en: 'See the GEO source plan' },
  },
  {
    key: 'fde',
    title: { zh: 'FDE 驻场工程师', en: 'FDE on-site engineers' },
    desc: {
      zh: '带着 AI 驻场一线，把业务经验写成标准、装进系统、交给 AI 执行。源码、数据和会用的人都留给企业。',
      en: 'On-site engineers work alongside your business to turn experience into standards, load them into systems and hand them to AI to run. Source code, data and the people who can use it stay with your company.',
    },
    link: { zh: '了解三层建设', en: 'See the three-layer build' },
  },
  {
    key: 'site',
    title: { zh: 'SEO 与建站', en: 'SEO and website' },
    desc: {
      zh: '海外独立站按采购、技术、合规三类读者设计，再用一词一页的核心词库做外贸 SEO。爱康医疗新建海外官网，Google 搜索近 3 个月有 272 次点击（Search Console 数据）。',
      en: 'An overseas website designed for procurement, technical and compliance readers, plus export SEO with a one-page-per-term keyword library. The new Aikang Medical overseas site had 272 clicks from Google Search in 3 months (Search Console data).',
    },
    link: { zh: '查看 SEO 与建站及案例数据', en: 'See SEO and website, with case data' },
  },
  {
    key: 'chat',
    title: { zh: 'AI 智能客服与系统对接', en: 'AI customer service and system integration' },
    desc: {
      zh: '依据企业自己的参数库，全天候用多语种解答公差、认证与交期；超出资料范围的问题转给销售；识别询盘意向并同步到 CRM。',
      en: 'Answers multilingual questions about tolerances, certifications and lead times around the clock, based on your own product data. Questions beyond the material go to sales, and buying intent is synced to your CRM.',
    },
    link: { zh: '了解 AI 客服', en: 'See AI customer service' },
  },
];
const SERVICES = SHOW_FDE ? ALL_SERVICES : ALL_SERVICES.filter((service) => service.key !== 'fde');

// 售前工具：tab 为 'audit' 时滚动到首页的 AI 可见性测评，其余跳转到对应页面
const TOOLS: {
  tab: 'audit' | 'configurator' | 'deal-room';
  icon: React.ComponentType<{ className?: string }>;
  title: Bi;
  desc: Bi;
  link: Bi;
}[] = [
  {
    tab: 'audit',
    icon: Radar,
    title: { zh: 'AI 可见性测评', en: 'AI visibility audit' },
    desc: {
      zh: '输入官网或品牌名，我们以海外买家身份向 AI 搜索提问，看看你会不会被推荐、卡在哪一步。',
      en: 'Enter your website or brand name. We ask AI search engines questions as an overseas buyer would, and show whether you get recommended and where you drop off.',
    },
    link: { zh: '开始测评', en: 'Start the audit' },
  },
  {
    tab: 'configurator',
    icon: ListChecks,
    title: { zh: '方案组合与交付规划', en: 'Package planning and delivery' },
    desc: {
      zh: `自由组合 GEO${SHOW_FDE ? '、FDE 驻场、' : '、'}SEO 与建站、AI 客服，实时得到交付周期、阶段排期与交付物清单。`,
      en: `Combine GEO${SHOW_FDE ? ', FDE on-site engineering, ' : ', '}SEO and website, and AI customer service, and get delivery timelines, phased schedules and deliverables instantly.`,
    },
    link: { zh: '规划方案', en: 'Plan a project' },
  },
  {
    tab: 'deal-room',
    icon: Lock,
    title: { zh: '专属方案空间', en: 'Dedicated project room' },
    desc: {
      zh: '保存的方案自动生成共享空间，双方在这里推进行动计划、答疑讨论与在线签约。',
      en: 'Each saved plan gets a shared project room, where both sides track the action plan, answer questions and sign contracts online.',
    },
    link: { zh: '进入方案空间', en: 'Open the project room' },
  },
];

const CASES: {
  /** 案例详情页 /cases/<slug> */
  slug: string;
  meta: Bi;
  name: Bi;
  stat: string;
  statUnit: Bi;
  statLabel: Bi;
  desc: Bi;
  pains: Bi;
}[] = [
  {
    slug: 'ak-medical',
    meta: { zh: '港股上市（1789.HK）· 骨科植入物', en: 'Hong Kong-listed (1789.HK) · orthopaedic implants' },
    name: { zh: '爱康医疗', en: 'Aikang Medical' },
    stat: '272',
    statUnit: { zh: '次点击', en: 'clicks' },
    statLabel: { zh: 'Google 搜索点击 · 新建海外官网近 3 个月（Search Console）', en: 'Google Search clicks · new overseas site, last 3 months (Search Console)' },
    desc: {
      zh: '新建英文海外官网，按 4 类海外医疗决策者的提问组织内容。近 3 个月 272 次 Google 搜索点击、8,315 次展示，点击最多的是品牌词。',
      en: 'Built a new English overseas site and organised content around the questions of four types of overseas medical decision-makers. 272 Google Search clicks and 8,315 impressions in 3 months, mostly from brand terms.',
    },
    pains: { zh: '读不懂 · 不被信', en: 'Hard to read · Not trusted' },
  },
  {
    slug: 'tide-lion',
    meta: { zh: '环保水务 · 雨水综合利用', en: 'Water environment · rainwater management' },
    name: { zh: '泰宁科创', en: 'Taining Tech' },
    stat: '60',
    statUnit: { zh: '组', en: 'groups' },
    statLabel: { zh: '英文核心词库 · 按欧美市政工程师的用词重建（交付内容）', en: 'English core keyword groups · rebuilt around how European and US municipal engineers search (deliverable)' },
    desc: {
      zh: '围绕英国 SuDS 规范建立 60 组英文核心词，编制英文合规指南，把国内工程经验整理成海外工程师能查证的资料；效果数据待客户授权后公开。',
      en: 'Built 60 English core keyword groups around the UK SuDS standard, wrote an English compliance guide, and turned domestic engineering experience into material overseas engineers can verify. Results will be published once the client approves.',
    },
    pains: { zh: '看不见 · 接不住', en: "Invisible · Can't keep up" },
  },
];

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const serviceSlug = (key: ServiceKey) => SERVICE_DATA.find((svc) => svc.key === key)?.slug ?? '';

export const HomeView: React.FC = () => {
  const auditInputRef = useRef<HTMLInputElement>(null);
  const { t, tb, path } = useLang();
  const { openBooking: openBookingModal, navigate } = useSite();

  const scrollToAudit = () => {
    document.getElementById('audit')?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    auditInputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div>
      {/* ===================== Hero ===================== */}
      <section className="layout-text pt-[clamp(4rem,2rem+6vw,7.5rem)] text-center">
        <p className="eyebrow">{t('云端智荐 · 中国 B2B 出海 GEO 服务商', 'ChinGEO · GEO for Chinese B2B exporters')}</p>
        <h1 className="mt-4 text-display">
          {t('让海外买家找到你', 'Help overseas buyers find you')}
          <br />
          <span className="text-accent">{t('让 AI 推荐你的品牌', 'Get recommended by AI')}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-intro text-label-secondary">
          {t(
            `云端智荐（ChinGEO）是专注中国 B2B 出海 GEO（生成式引擎优化）的服务商，配套独立站、SEO、AI 客服${SHOW_FDE ? '与 FDE 驻场' : ''}。帮中国中型制造企业在 ChatGPT、Perplexity、Gemini 和 Google 里被海外买家找得到、读得懂、信得过，询盘来了有人接。`,
            `ChinGEO is a GEO (generative engine optimization) specialist for Chinese B2B exporters, backed by websites, SEO, AI customer service${SHOW_FDE ? ' and FDE on-site engineering' : ''}. We help mid-sized Chinese manufacturers get found, understood and trusted by overseas buyers on ChatGPT, Perplexity, Gemini and Google, and answer every enquiry.`
          )}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <button type="button" onClick={scrollToAudit} className="btn btn-primary btn-lg">
            {t('免费做 AI 可见性测评', 'Run a free AI visibility audit')}
          </button>
          <button type="button" onClick={openBookingModal} className="btn btn-secondary btn-lg">
            {t('预约诊断会', 'Book a diagnosis call')}
          </button>
        </div>
      </section>

      {/* ===================== 即时评估工具 ===================== */}
      <section id="audit" className="scroll-mt-20 pt-16 md:pt-20">
        <VisibilityAudit
          inputRef={auditInputRef}
          openBookingModal={openBookingModal}
          onGoToConfigurator={() => navigate('/configurator')}
        />
      </section>

      {/* ===================== 具体做什么：三张卡片各回答一个问题，便于读者与 AI 按段落引用 ===================== */}
      <section className="section layout-wide">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">{t('具体做什么', 'What the work involves')}</p>
          <h2 className="mt-3 text-headline">{t('先测清现状，再补资料', 'Measure first, then fix the material')}</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          <Reveal className="tile flex flex-col items-start">
            <span className="badge mb-4">{t('01 · 测评', '01 · Measure')}</span>
            <h3 className="text-title-2">{t('以海外买家身份，看 AI 怎么回答', 'See how AI answers your buyers')}</h3>
            <p className="mt-4 flex-1 text-body text-label-secondary">
              {t(
                '向 ChatGPT、Perplexity、Gemini 提出不带品牌名的采购问题，记录你是否被提到、排第几、官网有没有被列为来源，以及 AI 在同一批问题里提到了哪些同行，作为之后复测的对照。',
                'We ask ChatGPT, Perplexity and Gemini buyer questions that do not name your brand, and record whether you are mentioned, at what position, whether your website is cited as a source, and which other companies the answers name. The result is the baseline for later re-tests.'
              )}
            </p>
          </Reveal>
          <Reveal className="tile flex flex-col items-start">
            <span className="badge mb-4">{t('02 · 资料', '02 · Material')}</span>
            <h3 className="text-title-2">{t('把专利、认证与参数写成能核对的资料', 'Turn patents, certificates and specs into checkable material')}</h3>
            <p className="mt-4 flex-1 text-body text-label-secondary">
              {t(
                '官网做到不执行脚本也能读到正文，补齐结构化数据（JSON-LD）与 sitemap，把认证编号、测试报告与工程案例写成有出处、有日期的页面，方便 AI 与采购工程师查证。',
                'We make sure the website text is readable without running scripts, add structured data (JSON-LD) and a sitemap, and write certificate numbers, test reports and project cases as dated pages with sources that AI and buyer engineers can check.'
              )}
            </p>
          </Reveal>
          <Reveal className="tile flex flex-col items-start">
            <span className="badge mb-4">{t('03 · 底座', '03 · Foundation')}</span>
            <h3 className="text-title-2">{t('SEO 与 GEO 一起规划', 'Plan SEO and GEO together')}</h3>
            <p className="mt-4 flex-1 text-body text-label-secondary">
              {t(
                'SEO 争取搜索结果里的排名与点击，GEO 争取 AI 回答里的提及与引用。两者都依赖可抓取的官网和可查证的资料，所以一起规划；询盘进来后，用访问统计看它来自搜索、AI 助手还是其他渠道。',
                'SEO competes for rankings and clicks in search results; GEO competes for mentions and citations inside AI answers. Both depend on a crawlable website and verifiable material, so we plan them together, and once enquiries arrive, analytics show whether they came from search, AI assistants or other channels.'
              )}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===================== 核心服务 ===================== */}
      <section className="section layout-wide">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">{t('核心服务', 'Core services')}</p>
          <h2 className="mt-3 text-headline">
            <span className="inline-block">{t(`${SERVICE_COUNT_CN}项服务，`, `${SERVICE_COUNT_EN} services,`)}</span>
            <span className="inline-block">{t('一套获客系统', 'one lead-generation system')}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-intro text-label-secondary">
            {t('每一项服务都写明：做什么、交什么、怎样验收', 'Every service states what we do, what you receive, and how it is accepted')}
          </p>
        </Reveal>

        <Reveal className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const identity = SERVICE_IDENTITY[service.key];
            const Icon = identity.icon;
            // 三张：各占 2 列；四张（开启 FDE）：2 × 2
            const span = SERVICES.length === 4 ? 'lg:col-span-3' : index === 2 ? 'md:col-span-2 lg:col-span-2' : 'lg:col-span-2';
            return (
              <Link
                key={service.key}
                href={path(`/services/${serviceSlug(service.key)}`)}
                className={`tile interactive group flex flex-col items-start ${span}`}
              >
                <Icon className={`h-8 w-8 ${identity.text}`} />
                <h3 className="mt-6 text-title-2">{tb(service.title)}</h3>
                <p className="mt-3 flex-1 text-body text-label-secondary">{tb(service.desc)}</p>
                <span className="link mt-6 text-body">
                  {tb(service.link)}
                  <ChevronRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </Reveal>
      </section>

      {/* ===================== 售前工具 ===================== */}
      <section className="section layout-wide pt-0">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">{t('售前工具', 'Pre-sales tools')}</p>
          <h2 className="mt-3 text-headline">
            <span className="inline-block">{t('见销售之前，', 'Before a sales call,')}</span>
            <span className="inline-block">{t('先看清问题与方案', 'see the problem and the plan clearly')}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-intro text-label-secondary">
            {t('面向出海决策人的自助工具，免注册，打开即用。', 'Self-serve tools for export decision-makers. No sign-up, open and use.')}
          </p>
        </Reveal>

        <Reveal className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const body = (
              <>
                <Icon className="h-8 w-8 text-label" />
                <h3 className="mt-6 text-title-2">{tb(tool.title)}</h3>
                <p className="mt-3 flex-1 text-body text-label-secondary">{tb(tool.desc)}</p>
                <span className="link mt-6 text-body">
                  {tb(tool.link)}
                  <ChevronRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </>
            );
            return tool.tab === 'audit' ? (
              <button
                key={tool.tab}
                type="button"
                onClick={scrollToAudit}
                className="tile interactive group flex flex-col items-start"
              >
                {body}
              </button>
            ) : (
              <Link
                key={tool.tab}
                href={path(`/${tool.tab}`)}
                rel={tool.tab === 'deal-room' ? 'nofollow' : undefined}
                className="tile interactive group flex flex-col items-start"
              >
                {body}
              </Link>
            );
          })}
        </Reveal>
      </section>

      {/* ===================== 标杆案例 ===================== */}
      <section className="section layout-wide pt-0">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">{t('标杆案例', 'Case studies')}</p>
          <h2 className="mt-3 text-headline">
            <span className="inline-block">{t('看制造企业怎样走向海外', 'See how manufacturers go overseas')}</span>
          </h2>
          <Link href={path('/cases')} className="link mt-5 text-intro">
            {t('查看全部案例', 'View all cases')}
            <ChevronRight />
          </Link>
        </Reveal>

        <Reveal className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {CASES.map((item) => (
            <Link
              key={item.name.zh}
              href={path(`/cases/${item.slug}`)}
              className="tile interactive group flex flex-col items-start"
            >
              <p className="text-caption text-label-secondary">{tb(item.meta)}</p>
              <h3 className="mt-1 text-title-2">{tb(item.name)}</h3>
              <p className="mt-8 text-headline tabular-nums">
                {item.stat}
                <span className="ml-1 text-title-3 text-label-secondary">{tb(item.statUnit)}</span>
              </p>
              <p className="mt-1 text-caption text-label-secondary">{tb(item.statLabel)}</p>
              <p className="mt-6 flex-1 text-body text-label-secondary">{tb(item.desc)}</p>
              <div className="mt-8 flex w-full flex-wrap items-center justify-between gap-3 border-t border-separator pt-5">
                <span className="text-caption text-label-secondary">
                  {t('对应卡点：', 'Pain point: ')}
                  {tb(item.pains)}
                </span>
                <span className="link text-body">
                  {t('阅读案例', 'Read the case')}
                  <ChevronRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* ===================== 常见问题 ===================== */}
      <section className="section layout-reading pt-0">
        <FaqList items={HOME_FAQS.map((f) => ({ q: tb(f.q), a: tb(f.a) }))} />
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-body">
          <Link href={path('/insights/geo-vs-seo')} className="link">
            {t('GEO 与 SEO 的区别', 'GEO vs SEO')}
            <ChevronRight />
          </Link>
          <Link href={path('/glossary')} className="link">
            {t('术语百科', 'Glossary')}
            <ChevronRight />
          </Link>
          <Link href={path('/about')} className="link">
            {t('关于我们', 'About us')}
            <ChevronRight />
          </Link>
        </p>
      </section>

      {/* ===================== 收尾行动 ===================== */}
      <section className="section layout-text pt-0 text-center">
        <Reveal>
          <h2 className="text-headline">
            <span className="inline-block">{t('先看清现状，', 'See where you stand,')}</span>
            <span className="inline-block">{t('再决定做什么', 'then decide what to do')}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-intro text-label-secondary">
            {t(
              '先做免费的 AI 可见性测评；想要人工解读，就预约 30 分钟诊断会，会后给出书面的改进清单。',
              'Start with the free AI visibility audit. For a human read-through, book a 30-minute diagnosis call and receive a written improvement list afterwards.'
            )}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <button type="button" onClick={scrollToAudit} className="btn btn-primary btn-lg">
              {t('开始 AI 可见性测评', 'Start the AI visibility audit')}
            </button>
            <button type="button" onClick={openBookingModal} className="btn btn-secondary btn-lg">
              {t('预约 30 分钟诊断会', 'Book a 30-minute diagnosis call')}
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
