import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { CiteStats, SourceNotes } from '../components/CaseData';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionRow } from '../components/ui/SectionRow';
import { SERVICE_IDENTITY } from '../components/ui/serviceIdentity';
import { SERVICE_COUNT_CN, SERVICE_COUNT_EN } from '../lib/features';
import { zhJoin } from '../lib/i18n';
import { findService, solutionSlug } from '../site/links';
import { useLang } from '../context/LanguageContext';
import { SERVICES } from '../data/servicesData';
import { solutionList } from '../data/caseStudiesData';
import { useSite } from '../site/SiteContext';

/** 买家找供应商的四个卡点，按发生的先后排列：先要搜得到，再看得懂、信得过，最后有人接 */
const FRICTION_ORDER = ['seo', 'website', 'geo', 'ai-customer-service'];

/**
 * 服务总览 /services：只做导览（卡点 → 服务、每项服务一行、案例数字、合作方式、行业方案），
 * 每项服务的完整说明在各自的详情页，这里不再重复。
 */
export const ServicesView: React.FC = () => {
  const { t, tb, lang, path } = useLang();
  const { goToConfigurator } = useSite();
  const solutions = solutionList(lang);
  const ordered = FRICTION_ORDER.map((slug) => findService(slug)!);
  const seo = findService('seo')!;
  const website = findService('website')!;
  const geo = findService('geo')!;
  const perf = website.proof?.pagespeed?.rows[0];
  const nameOf = (key: keyof typeof SERVICE_IDENTITY) => t(SERVICE_IDENTITY[key].name, SERVICE_IDENTITY[key].nameEn);

  return (
    <div>
      <PageHeader
        eyebrow={t('服务', 'Services')}
        title={t(`${SERVICE_COUNT_CN}项核心服务，各解决一类卡点`, `${SERVICE_COUNT_EN} core services, each solving one bottleneck`)}
        intro={t(
          `${SERVICE_COUNT_CN}项服务共用同一套企业资料；外贸独立站与谷歌 SEO 一起交付。`,
          `All ${SERVICE_COUNT_EN.toLowerCase()} share one set of company material. The export website and Google SEO are delivered together.`
        )}
        aside={
          <figure className="tile">
            <figcaption className="text-caption text-label-secondary">
              {t(`海外买家找供应商时的${SERVICE_COUNT_CN}个卡点`, `${SERVICE_COUNT_EN} places overseas buyers get stuck`)}
            </figcaption>
            <ol className="mt-4 divide-y divide-separator border-t border-separator">
              {ordered.map((svc) => {
                const identity = SERVICE_IDENTITY[svc.key];
                const Icon = identity.icon;
                return (
                  <li key={svc.slug}>
                    <Link href={path(`/services/${svc.slug}`)} className="group flex items-center gap-4 py-3.5">
                      <span className={`${lang === 'en' ? 'w-28' : 'w-16'} shrink-0 text-body text-label-secondary`}>{tb(svc.friction)}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-label-tertiary" aria-hidden="true" />
                      <Icon className={`h-5 w-5 shrink-0 ${identity.text}`} aria-hidden="true" />
                      <span className="flex-1 text-title-3 transition-colors group-hover:text-link">{nameOf(svc.key)}</span>
                      <ChevronRight className="h-5 w-5 text-label-tertiary" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </figure>
        }
      />

      <div className="layout-wide pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <SectionRow id="services-list" title={t('每项服务做什么', 'What each service does')}>
          <ul className="divide-y divide-separator border-y border-separator">
            {SERVICES.map((svc) => {
              const identity = SERVICE_IDENTITY[svc.key];
              const Icon = identity.icon;
              return (
                <li key={svc.slug} id={`service-${svc.code}`} className="scroll-mt-24 py-8">
                  <div className="flex items-center gap-3">
                    <Icon className={`h-6 w-6 shrink-0 ${identity.text}`} aria-hidden="true" />
                    <h3 className="text-title-2">
                      <Link href={path(`/services/${svc.slug}`)} className="transition-colors hover:text-link">
                        {nameOf(svc.key)}
                      </Link>
                    </h3>
                  </div>
                  <p className="mt-3 text-body text-label-secondary">{tb(svc.oneLiner)}</p>
                  <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {svc.deliverables.slice(0, 4).map((item) => (
                      <li key={item.zh} className="flex gap-3 text-body">
                        <Check className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                        <span>{tb(item)}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={path(`/services/${svc.slug}`)} className="link mt-5 text-body">
                    {t(zhJoin('了解', nameOf(svc.key)), `About ${nameOf(svc.key)}`)}
                    <ChevronRight />
                  </Link>
                </li>
              );
            })}
          </ul>
        </SectionRow>

        {seo.proof && perf && (
          <SectionRow
            id="services-proof"
            title={t('案例数据', 'Case data')}
            note={t('爱康医疗新建的英文海外官网', 'The new English overseas site of Aikang Medical')}
          >
            <CiteStats
              items={[
                { value: seo.proof.stats[0].value, label: t('Google 搜索点击', 'Google Search clicks'), cite: 1 },
                { value: seo.proof.stats[1].value, label: t('展示次数', 'Impressions'), cite: 1 },
                { value: perf.mobile, label: t('PageSpeed 性能', 'PageSpeed performance'), cite: 2 },
              ]}
            />
            <SourceNotes
              className="mt-8"
              items={[
                { cite: 1, text: tb(seo.proof.short) },
                {
                  cite: 2,
                  text:
                    perf.mobile === perf.desktop
                      ? t('爱康医疗海外官网首页，手机端与桌面端，2026-11-24 单次测试', 'Aikang Medical overseas site home page, mobile and desktop, one test, 24 Nov 2026')
                      : t('爱康医疗海外官网首页，手机端，2026-11-24 单次测试', 'Aikang Medical overseas site home page, mobile, one test, 24 Nov 2026'),
                },
              ]}
            />
            <Link href={path('/cases/ak-medical')} className="link mt-6 text-body">
              {t('查看爱康医疗完整案例', 'Read the full Aikang Medical case')}
              <ChevronRight />
            </Link>
          </SectionRow>
        )}

        {geo.engagement && (
          <SectionRow id="services-engagement" title={t('合作方式', 'How we work together')}>
            <p className="text-title-2">{t('GEO 有两种付费方式，任选其一', 'GEO has two payment models; you choose one')}</p>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {geo.engagement.options.map((option) => (
                <li key={option.title.zh} className="flex items-center gap-2 text-body">
                  <Check className="h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                  {tb(option.title)}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-body text-label-secondary">
              {t('衡量效果的 KPI 在合作前双方商定。', 'The KPIs used to judge results are agreed before the work starts. ')}
              {tb(geo.engagement.note)}
            </p>
            <Link href={path('/geo-pricing')} className="link mt-5 text-body">
              {t('GEO 费用与合作方式', 'GEO pricing and engagement')}
              <ChevronRight />
            </Link>
          </SectionRow>
        )}

        <SectionRow
          id="services-industries"
          title={t('按行业看方案', 'Industry plans')}
          note={t('不同行业的买家要核对的证据不一样。', 'Buyers in each industry check different evidence.')}
        >
          <ul className="grid border-t border-separator sm:grid-cols-2 sm:gap-x-8">
            {solutions.map((sol) => (
              <li key={sol.id} className="border-b border-separator">
                <Link href={path(`/solutions/${solutionSlug(sol.id)}`)} className="group flex items-start justify-between gap-4 py-4">
                  <span className="text-body transition-colors group-hover:text-link">{sol.name}</span>
                  <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-label-tertiary" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </SectionRow>

        <section aria-labelledby="services-next" className="tile mt-4 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div>
            <h2 id="services-next" className="text-title-1">
              {t('不确定从哪一项开始？', 'Not sure where to start?')}
            </h2>
            <p className="mt-3 max-w-2xl text-body text-label-secondary">
              {t(
                '常见的起点是“独立站 + 谷歌 SEO + GEO”获客组合。方案规划会给出周期、阶段排期与交付物清单。',
                'A common starting point is the website + Google SEO + GEO package. The planner shows the timeline, phases and deliverables.'
              )}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <button
              type="button"
              onClick={() => goToConfigurator({ packageType: 'package-acquisition' })}
              className="btn btn-primary"
            >
              {t('配置获客组合', 'Plan the package')}
            </button>
            <Link href={path('/audit')} className="btn btn-secondary">
              {t('申请免费测评', 'Get a free audit')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
