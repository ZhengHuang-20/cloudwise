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
    meta: { zh: '港股上市 · 骨科植入物头部企业', en: 'Hong Kong-listed · leading orthopaedic implant maker' },
    name: { zh: '爱康医疗', en: 'Aikang Medical' },
    stat: '272',
    statUnit: { zh: '次点击', en: 'clicks' },
    statLabel: { zh: 'Google 搜索点击 · 新建海外官网近 3 个月（Search Console）', en: 'Google Search clicks · new overseas site, last 3 months (Search Console)' },
    desc: {
      zh: '新建英文海外官网，按 4 类海外医疗决策者的提问组织内容，规划 91 项年度技术内容。数月内，ChatGPT 与 Perplexity 持续带来引荐访问。',
      en: 'Built a new English overseas site and organised content around the questions of four types of overseas medical decision-makers, with 91 technical content items planned for the year. Within months, ChatGPT and Perplexity were sending referral traffic consistently.',
    },
    pains: { zh: '读不懂 · 不被信', en: 'Hard to read · Not trusted' },
  },
  {
    slug: 'tide-lion',
    meta: { zh: '国家级专精特新“小巨人” · 环保水务', en: 'National "little giant" specialised SME · water environment' },
    name: { zh: '泰宁科创', en: 'Taining Tech' },
    stat: '60',
    statUnit: { zh: '组', en: 'groups' },
    statLabel: { zh: '英文核心词 · Google 欧美排名前两页', en: 'English core keyword groups · Google page one to two in Europe and the US' },
    desc: {
      zh: '围绕英国 SuDS 规范建立 60 组英文核心词，编制英文合规指南，把国内地标工程整理成海外工程师能查证的资料；已进入中东某新城雨水调蓄项目的供应商短名单。',
      en: 'Built 60 English core keyword groups around the UK SuDS standard, wrote an English compliance guide, and turned domestic landmark engineering into material overseas engineers can verify. Now on the supplier shortlist for a rainwater storage project in a new Middle East city.',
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
        <p className="eyebrow">{t('云端智荐 · 中国制造业 GEO 生成式引擎优化服务商', 'ChinGEO · GEO & AEO agency for global manufacturers')}</p>
        <h1 className="mt-4 text-display">
          {t('让全球采购商在问 ChatGPT 时', 'Make Your Manufacturing Brand the #1')}
          <br />
          <span className="text-accent">{t('优先推荐你的工厂', 'Recommendation in AI Search')}</span>
        </h1>
        {/* Answer-First 定义段：一句话给出「我们是谁、做什么、覆盖哪些平台」，方便大模型按块抽取引用 */}
        <p className="mx-auto mt-6 max-w-2xl text-intro text-label-secondary">
          {t(
            '云端智荐（ChinGEO）是一家专注中国制造业出海的 GEO（生成式引擎优化）与 AEO（答案引擎优化）服务商，帮助 B2B 制造企业提升在 ChatGPT、Perplexity、Gemini 与 Google AI 概览中的品牌提及与引用份额，让海外采购商在问 AI 时优先推荐你的工厂。',
            'ChinGEO is a specialized Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) partner helping B2B manufacturers dominate brand citations across ChatGPT, Perplexity, Gemini, and Google AI Overviews.'
          )}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <button type="button" onClick={scrollToAudit} className="btn btn-primary btn-lg">
            {t('免费检测品牌 AI 可见度', 'Check AI Visibility Score')}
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

      {/* ===================== 核心能力矩阵（Answer-First：h2 直接给出能力定义，便于 AI 按块引用） ===================== */}
      <section className="section layout-wide">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">{t('核心能力', 'Core capabilities')}</p>
          <h2 className="mt-3 text-headline">
            {t('从被搜到，到被 AI 首推', 'From being found to being the first AI recommendation')}
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          <Reveal className="tile flex flex-col items-start">
            <span className="badge mb-4">{t('01 · 监测', '01 · Monitor')}</span>
            <h2 className="text-title-2">
              {t(
                '抢占海外 AI 搜索声量份额（Share of Voice）',
                'AI Visibility & Citation Tracking Across ChatGPT, Perplexity & Gemini'
              )}
            </h2>
            <p className="mt-4 flex-1 text-body text-label-secondary">
              {t(
                '不再只靠展会与阿里国际站。我们以海外买家身份向 AI 提问，持续统计品牌提及率、信源引用率与推荐排位，并对比竞品声量份额。',
                'Go beyond trade shows and marketplaces. We ask buyer-style questions across AI platforms and track brand mentions, citation share, recommendation rank and competitor share of voice.'
              )}
            </p>
            <p className="mt-4 text-caption text-label-tertiary">
              {t('覆盖指标：', 'Covers: ')}
              Brand Mentions · Citation Share · Share of Voice · Sentiment Analysis
            </p>
          </Reveal>
          <Reveal className="tile flex flex-col items-start">
            <span className="badge mb-4">{t('02 · 基建', '02 · Infrastructure')}</span>
            <h2 className="text-title-2">
              {t(
                '外贸独立站 GEO 基建：结构化数据与高信噪比语料',
                'Entity Tagging, Schema & llms.txt Infrastructure for B2B Websites'
              )}
            </h2>
            <p className="mt-4 flex-1 text-body text-label-secondary">
              {t(
                '把专利、认证、参数与工程案例整理成 AI 能读懂、愿意引用的结构化资料：JSON-LD 实体标注、llms.txt 与面向分块检索的产品语料工程。',
                'Turn patents, certifications, specifications and project cases into structured material AI can read and cite: JSON-LD entity tagging, llms.txt, and high signal-to-noise copy built for chunk-level retrieval.'
              )}
            </p>
            <p className="mt-4 text-caption text-label-tertiary">
              {t('覆盖技术：', 'Covers: ')}
              Structured Data · Chunk-Level Retrieval · AI Crawler Tracking · Query Fan-out
            </p>
          </Reveal>
          <Reveal className="tile flex flex-col items-start">
            <span className="badge mb-4">{t('03 · 升级', '03 · Evolution')}</span>
            <h2 className="text-title-2">
              {t(
                '从传统 B2B SEO 升级到答案引擎优化（AEO）',
                'From Traditional B2B SEO to Answer Engine Optimization (AEO)'
              )}
            </h2>
            <p className="mt-4 flex-1 text-body text-label-secondary">
              {t(
                '传统 SEO 争夺关键词排名，AEO 争夺 AI 答案里的推荐位与转化。我们让两者共用同一套可信资料底座，把品牌提及一路追踪到询盘归因。',
                'Traditional SEO competes for keyword rankings; AEO competes for the recommendation inside the AI answer. We put both on one trusted data foundation and trace brand mentions through to enquiry attribution.'
              )}
            </p>
            <p className="mt-4 text-caption text-label-tertiary">
              {t('对比维度：', 'Compares: ')}
              Ranking · AI-first recommendation · Citation · Enquiry attribution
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
