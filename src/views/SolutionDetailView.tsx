import React from 'react';
import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';
import { caseList, solutionList } from '../data/caseStudiesData';
import { useLang } from '../context/LanguageContext';
import { PageHeader } from '../components/ui/PageHeader';
import { FaqList } from '../components/FaqList';
import { Markdown } from '../components/Markdown';
import { SERVICES } from '../data/servicesData';
import { caseSlug, findSolution, solutionSlug } from '../site/links';
import type { InsightSummary } from '../site/pageData';
import { useSite } from '../site/SiteContext';
import { splitName } from './CasesView';

/**
 * 行业方案由哪些服务交付：GEO 是方案的主体，方案里「官网要放哪些可核验的证据」由外贸独立站承接
 * （与谷歌 SEO 一起交付，服务页里写明并互链）。顺序即展示顺序。
 */
const DELIVERED_BY = ['geo', 'website'];

/** 行业方案详情页 /solutions/<slug> */
export const SolutionDetailView: React.FC<{ slug: string; insights?: InsightSummary[] }> = ({ slug, insights = [] }) => {
  const { t, tb, lang, path } = useLang();
  const { openBooking } = useSite();
  const id = findSolution(slug)!.id;
  const solutions = solutionList(lang);
  const sol = solutions.find((s) => s.id === id)!;
  const others = solutions.filter((s) => s.id !== id);
  const relatedCase = caseList(lang).find((c) => c.id === sol.relatedCaseId);
  const services = DELIVERED_BY.map((key) => SERVICES.find((svc) => svc.slug === key)).filter((svc) => svc !== undefined);

  return (
    <div>
      <PageHeader
        breadcrumbs={[
          { label: t('服务', 'Services'), href: '/services' },
          { label: t('行业方案', 'Industry plans'), href: '/solutions' },
          { label: sol.name },
        ]}
        eyebrow={t('行业方案', 'Industry plan')}
        title={sol.name}
        intro={sol.description}
      />

      <div className="layout-text space-y-5 pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        {sol.guide && (
          <article className="tile">
            <Markdown source={sol.guide} />
          </article>
        )}

        <section className="tile" aria-labelledby="dm-title">
          <h2 id="dm-title" className="text-title-2">
            {t('海外决策者关注什么', 'What overseas decision-makers focus on')}
          </h2>
          <dl className="mt-4 divide-y divide-separator">
            {sol.overseasDecisionMakers.map((dm) => (
              <div key={dm.role} className="py-4">
                <dt className="text-title-3">{dm.role}</dt>
                <dd className="mt-1 text-body text-label-secondary">{dm.focusPoints.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="tile" aria-labelledby="questions-title">
            <h2 id="questions-title" className="text-title-3">
              {t('买家常问的问题（英文原文）', 'Questions buyers ask')}
            </h2>
            <ul className="mt-4 space-y-3">
              {sol.typicalProblemClusters.map((q) => (
                <li key={q} lang="en" className="text-body text-label-secondary">
                  {q}
                </li>
              ))}
            </ul>
          </section>
          <section className="tile" aria-labelledby="formats-title">
            <h2 id="formats-title" className="text-title-3">
              {t('推荐的内容形式', 'Recommended content formats')}
            </h2>
            <ul className="mt-4 space-y-3">
              {sol.recommendedContentFormat.map((f) => (
                <li key={f} className="flex gap-3 text-body">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-success" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="tile" aria-labelledby="compliance-title">
          <h2 id="compliance-title" className="text-title-3">
            {t('合规要点', 'Compliance notes')}
          </h2>
          <ul className="mt-4 space-y-3">
            {sol.complianceNotes.map((n) => (
              <li key={n} className="text-body text-label-secondary">
                {n}
              </li>
            ))}
          </ul>
        </section>

        {sol.faqs && sol.faqs.length > 0 && (
          <div className="tile">
            <FaqList items={sol.faqs} />
          </div>
        )}

        {relatedCase && (
          <Link href={path(`/cases/${caseSlug(relatedCase.id)}`)} className="tile interactive group flex flex-col items-start">
            <p className="text-caption text-label-secondary">{t('对应案例', 'Matching case')}</p>
            <h2 className="mt-2 text-title-2">{splitName(relatedCase.clientName).primary}</h2>
            <p className="mt-2 text-body text-label-secondary">{relatedCase.results.directOutcome}</p>
            <span className="link mt-5 text-body">
              {t('阅读案例', 'Read the case')}
              <ChevronRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </Link>
        )}

        {/* 继续了解：方案由哪些服务交付、费用怎么算、对应的行业文章与其他行业方案。
            行业方案是离成交最近的页面之一，这里把它和服务页、费用页、行业文章连起来，不让它成为只进不出的孤页 */}
        <section className="tile" aria-labelledby="sol-more">
          <h2 id="sol-more" className="text-title-2">
            {t('继续了解', 'Learn more')}
          </h2>
          <div className="mt-6 space-y-10">
            <div>
              <h3 className="text-caption font-semibold text-label-secondary">{t('交付这套方案的服务', 'Services that deliver this plan')}</h3>
              <ul className="mt-3 space-y-3 text-body">
                {services.map((svc) => (
                  <li key={svc.slug}>
                    <Link href={path(`/services/${svc.slug}`)} className="link">
                      {tb(svc.title)}
                      <ChevronRight />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={path('/geo-pricing')} className="link">
                    {t('GEO 费用与合作方式：按服务付费或按线索付费', 'GEO cost and how we work: pay per service or pay per lead')}
                    <ChevronRight />
                  </Link>
                </li>
              </ul>
            </div>

            {insights.length > 0 && (
              <div>
                <h3 className="text-caption font-semibold text-label-secondary">{t('相关文章', 'Related articles')}</h3>
                <ul className="mt-3 divide-y divide-separator border-y border-separator">
                  {insights.map((item) => (
                    <li key={item.slug}>
                      <Link href={path(`/insights/${item.slug}`)} className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                        <time dateTime={item.publishedAt} className="shrink-0 text-caption text-label-secondary tabular-nums">
                          {item.publishedAt}
                        </time>
                        <span className="text-body transition-colors group-hover:text-link">{item.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="text-caption font-semibold text-label-secondary">{t('其他行业方案', 'Other industry plans')}</h3>
              <ul className="mt-3 grid gap-x-8 gap-y-3 text-body sm:grid-cols-2">
                {others.map((other) => (
                  <li key={other.id}>
                    <Link href={path(`/solutions/${solutionSlug(other.id)}`)} className="link">
                      {other.name}
                      <ChevronRight />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="pt-[clamp(3.5rem,2rem+4vw,6rem)] text-center">
          <h2 className="text-headline">{t('同行业，聊聊你的情况', 'Same industry? Tell us about your situation')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-body text-label-secondary">
            {t(
              '想先看看 AI 现在怎么介绍你，可以申请免费的 AI 可见性测评，由顾问完成后交付报告。',
              'To see how AI describes you today first, apply for the free AI visibility audit; our team runs it and delivers the report.'
            )}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button type="button" onClick={openBooking} className="btn btn-primary btn-lg">
              {t('预约诊断会', 'Book a diagnosis call')}
            </button>
            <Link href={path('/audit')} className="btn btn-secondary btn-lg">
              {t('申请免费测评', 'Apply for the audit')}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
