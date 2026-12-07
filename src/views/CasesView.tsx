import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { CiteStats, SourceNotes } from '../components/CaseData';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionRow } from '../components/ui/SectionRow';
import { caseList, ENGAGED_COMPANIES, solutionList } from '../data/caseStudiesData';
import { SERVICES, type Proof } from '../data/servicesData';
import { useLang } from '../context/LanguageContext';
import { caseSlug, solutionSlug } from '../site/links';
import { useSite } from '../site/SiteContext';

// 数据里的客户名形如「爱康医疗 (AK Medical)」，展示时拆成主名与英文名
export const splitName = (name: string) => {
  const match = name.match(/^(.*?)\s*\((.*)\)$/);
  return match ? { primary: match[1], secondary: match[2] } : { primary: name, secondary: '' };
};

/**
 * 某个案例可以引用的客户数据：服务数据里 caseHref 指向它的 proof（docs/fact-check.md 已核实），
 * 带统计数字的排在前面。案例列表与详情页只用这里的数字，不另写。
 */
export const caseProofs = (slug: string): Proof[] =>
  SERVICES.flatMap((svc) => (svc.proof && svc.proof.caseHref === `/cases/${slug}` ? [svc.proof] : [])).sort(
    (a, b) => b.stats.length - a.stats.length
  );

/** 案例列表 /cases：首屏右侧是服务过的企业，下面是公开案例（带出处的数字）与行业方案 */
export const CasesView: React.FC = () => {
  const { t, tb, lang, path } = useLang();
  const { openBooking } = useSite();
  const cases = caseList(lang);
  const solutions = solutionList(lang);

  return (
    <div>
      <PageHeader
        eyebrow={t('案例', 'Cases')}
        title={t('案例与行业方案', 'Cases and industry plans')}
        intro={t(
          '每个案例按同样的顺序写：起点、做了什么、结果，以及数据的口径。',
          'Every case follows the same order: the starting point, what we did, the results, and the basis of the data.'
        )}
        aside={
          <figure className="tile">
            <figcaption className="text-caption text-label-secondary">{t('服务过的企业', 'Companies we have worked with')}</figcaption>
            <ul className="mt-4 divide-y divide-separator border-y border-separator">
              {cases.map((c) => (
                <li key={c.id}>
                  <Link href={path(`/cases/${caseSlug(c.id)}`)} className="group flex items-center gap-4 py-3.5">
                    <span className="flex-1 text-title-3 transition-colors group-hover:text-link">{splitName(c.clientName).primary}</span>
                    <span className="text-caption text-label-secondary">{c.industry.split(' · ')[0]}</span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-label-tertiary" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            {/* 只写「出具过出海报告」这一件事（docs/fact-check.md），不写行业、数据与结果 */}
            <p className="mt-5 text-caption text-label-secondary">
              {t('出具过出海报告，合作细节不公开', 'Export reports delivered; details are not public')}
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-body">
              {ENGAGED_COMPANIES.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </figure>
        }
      />

      <div className="layout-wide pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <SectionRow
          id="cases-public"
          title={t('公开案例', 'Public cases')}
          note={t('每个数字都写明来源系统与期间。', 'Every number names its source system and period.')}
        >
          <ul className="divide-y divide-separator border-y border-separator">
            {cases.map((c) => {
              const slug = caseSlug(c.id);
              const name = splitName(c.clientName);
              const proof = caseProofs(slug).find((p) => p.stats.length >= 2);
              const solution = solutions.find((s) => s.relatedCaseId === c.id);
              return (
                <li key={c.id} className="py-8">
                  <p className="text-caption text-label-secondary">{c.industry}</p>
                  <h3 className="mt-1 text-title-2">
                    <Link href={path(`/cases/${slug}`)} className="transition-colors hover:text-link">
                      {name.primary}
                    </Link>
                    {name.secondary && <span className="ml-3 text-body text-label-secondary">{name.secondary}</span>}
                  </h3>
                  {proof ? (
                    <>
                      <div className="mt-6">
                        <CiteStats
                          columns={2}
                          items={proof.stats.slice(0, 2).map((s) => ({ value: s.value, label: tb(s.label), cite: 1 }))}
                        />
                      </div>
                      <SourceNotes className="mt-6" items={[{ cite: 1, text: tb(proof.short) }]} />
                    </>
                  ) : (
                    <p className="mt-3 text-body text-label-secondary">{c.results.directOutcome}</p>
                  )}
                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-body">
                    <Link href={path(`/cases/${slug}`)} className="link">
                      {t('阅读完整案例', 'Read the full case')}
                      <ChevronRight />
                    </Link>
                    {solution && (
                      <Link href={path(`/solutions/${solutionSlug(solution.id)}`)} className="link">
                        {solution.name}
                        <ChevronRight />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </SectionRow>

        <SectionRow
          id="cases-industries"
          title={t('行业方案', 'Industry plans')}
          note={t('按行业写清买家是谁、会问什么、要核对哪些证据。', 'Who the buyers are in each industry, what they ask and what evidence they check.')}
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

        <section aria-labelledby="cases-next" className="tile mt-4 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div>
            <h2 id="cases-next" className="text-title-1">
              {t('先看看你的企业在哪一步', 'See where your company stands')}
            </h2>
            <p className="mt-3 max-w-2xl text-body text-label-secondary">
              {t(
                '我们以海外买家身份向 AI 提问，看回答里有没有你，并检查官网能否被 AI 读取。',
                'We ask AI the questions an overseas buyer would, see whether you appear in the answers, and check whether AI can read your website.'
              )}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link href={path('/audit')} className="btn btn-primary">
              {t('申请免费测评', 'Get a free audit')}
            </Link>
            <button type="button" onClick={openBooking} className="btn btn-secondary">
              {t('预约诊断会', 'Book a call')}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
