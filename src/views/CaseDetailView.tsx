import React from 'react';
import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';
import { ProofFact } from '../components/ServiceHeroFact';
import { ServiceProof } from '../components/ServiceProof';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionRow } from '../components/ui/SectionRow';
import { caseList, solutionList } from '../data/caseStudiesData';
import { courseList } from '../data/coursesData';
import { useLang } from '../context/LanguageContext';
import { findCase, lessonPath, solutionSlug } from '../site/links';
import { useSite } from '../site/SiteContext';
import { caseProofs, splitName } from './CasesView';

/**
 * 案例详情页 /cases/<slug>（DESIGN.md §4.1.1 专题页模板）：首屏右侧是带出处的客户数据；
 * 还没有可公开的数据时，写目标市场与「效果数据待公开」，不拿交付内容充当成果。
 * 正文按起点 → 做了什么 → 结果与口径 → 经验的顺序，每节一行 SectionRow。
 */
export const CaseDetailView: React.FC<{ slug: string }> = ({ slug }) => {
  const { t, lang, path } = useLang();
  const { openBooking } = useSite();
  const id = findCase(slug)!.id;
  const currentCase = caseList(lang).find((c) => c.id === id)!;
  const name = splitName(currentCase.clientName);
  const proofs = caseProofs(slug);
  const heroProof = proofs[0];
  const hasResults = proofs.length > 0 || currentCase.results.metrics.length > 0;
  const solution = solutionList(lang).find((s) => s.relatedCaseId === id);
  const lessons = courseList(lang)
    .flatMap((c) => c.modules.flatMap((m) => m.lessons))
    .filter((lesson) => currentCase.relatedLessons.includes(lesson.id));

  const fact = (term: string, detail: React.ReactNode) => (
    <div>
      <dt className="text-caption text-label-secondary">{term}</dt>
      <dd className="mt-1 text-body">{detail}</dd>
    </div>
  );

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: t('案例', 'Cases'), href: '/cases' }, { label: name.primary }]}
        eyebrow={currentCase.industry.split(' · ')[0]}
        title={lang === 'en' ? currentCase.clientName : [name.primary, name.secondary].filter(Boolean).join(' ')}
        intro={currentCase.status}
        aside={
          heroProof ? (
            <ProofFact proof={heroProof} />
          ) : (
            <figure className="tile">
              <dl className="space-y-4 divide-y divide-separator [&>div+div]:pt-4">
                {fact(t('目标市场', 'Target market'), currentCase.targetMarket)}
                {fact(t('效果数据', 'Results data'), t('待客户提供截图并授权后公开', 'Published once the client provides screenshots and approval'))}
              </dl>
            </figure>
          )
        }
      />

      <div className="layout-wide pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <SectionRow id="case-start" title={t('起点', 'Starting point')}>
          <p className="text-intro">{currentCase.startingPointFriction}</p>
          <dl className="mt-8 grid gap-6 border-t border-separator pt-6 sm:grid-cols-2">
            {heroProof && fact(t('目标市场', 'Target market'), currentCase.targetMarket)}
            {fact(
              t('我们研究的海外决策者', 'Overseas decision-makers we studied'),
              <ul className="space-y-1">
                {currentCase.buyerRoles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            )}
          </dl>
        </SectionRow>

        <SectionRow id="case-work" title={t('我们做了什么', 'What we did')}>
          <ul className="border-t border-separator">
            {currentCase.whatWeDid.map((step) => (
              <li key={step} className="flex gap-3 border-b border-separator py-4 text-body">
                <Check className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </SectionRow>

        <SectionRow id="case-results" title={t('结果', 'Results')}>
          {proofs.length > 0 ? (
            // 有已核实的客户数据时，结果只用这些数据（results.metrics 与它重复，不再列出）
            <div className="space-y-16">
              {proofs.map((proof) => (
                <ServiceProof key={proof.title.zh} proof={proof} showIntro={false} showImages={false} showCaseLink={false} />
              ))}
            </div>
          ) : hasResults ? (
            <>
              <p className="text-intro">{currentCase.results.directOutcome}</p>
              <ul className="mt-6 space-y-3">
                {currentCase.results.metrics.map((metric) => (
                  <li key={metric} className="flex gap-3 text-body">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {/* 没有任何结果数据时（directOutcome 只是在复述交付内容），这一节只写数据口径 */}

          <div className={hasResults ? 'mt-12 border-t border-separator pt-6' : ''}>
            <h3 className="text-caption font-semibold text-label">{t('数据口径', 'Basis of the data')}</h3>
            <p className={`mt-2 max-w-3xl text-label-secondary ${hasResults ? 'text-caption' : 'text-body'}`}>{currentCase.dataScopeStatement}</p>
            {currentCase.evidenceLinks && currentCase.evidenceLinks.length > 0 && (
              <>
                <h3 className="mt-6 text-caption font-semibold text-label">{t('可以自己核对', 'Check it yourself')}</h3>
                <ul className="mt-2 space-y-2 text-caption">
                  {currentCase.evidenceLinks.map((item) => (
                    <li key={item.url}>
                      <a href={item.url} target="_blank" rel="noopener" className="link">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </SectionRow>

        {/* 带日期的 AI 回答记录：没有登记时整节不显示 */}
        {currentCase.aiChecks && currentCase.aiChecks.length > 0 && (
          <SectionRow
            id="case-ai-checks"
            title={t('AI 回答记录', 'What AI assistants answered')}
            note={t('AI 的回答会变化，以记录日期为准。', 'AI answers change over time, so each record holds for its date.')}
          >
            <ul className="border-t border-separator">
              {currentCase.aiChecks.map((check) => (
                <li key={`${check.date}-${check.platform}-${check.question}`} className="border-b border-separator py-5">
                  <p className="text-caption text-label-secondary tabular-nums">
                    <time dateTime={check.date}>{check.date}</time> · {check.platform}
                  </p>
                  <p className="mt-2 text-body font-semibold">{check.question}</p>
                  <p className="mt-1 text-body">{check.result}</p>
                  {check.screenshot && (
                    <a href={check.screenshot} target="_blank" rel="noopener" className="link mt-2 text-caption">
                      {t('查看截图', 'View screenshot')}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </SectionRow>
        )}

        {currentCase.testimonial && (
          <SectionRow id="case-testimonial" title={t('客户评价', 'What the client says')}>
            <figure>
              <blockquote className="text-title-3 font-normal">{currentCase.testimonial.quote}</blockquote>
              <figcaption className="mt-4 text-body text-label-secondary">
                {currentCase.testimonial.author} · {currentCase.testimonial.title}
              </figcaption>
            </figure>
          </SectionRow>
        )}

        {currentCase.reusableExperience.length > 0 && (
          <SectionRow id="case-lessons" title={t('可以复用的经验', 'Lessons you can reuse')}>
            <ul className="border-t border-separator">
              {currentCase.reusableExperience.map((item) => (
                <li key={item} className="border-b border-separator py-4 text-body">
                  {item}
                </li>
              ))}
            </ul>
          </SectionRow>
        )}

        {(solution || lessons.length > 0) && (
          <SectionRow id="case-more" title={t('继续了解', 'Read more')}>
            <div className="grid gap-10 sm:grid-cols-2">
              {solution && (
                <div>
                  <h3 className="text-caption text-label-secondary">{t('对应的行业方案', 'Matching industry plan')}</h3>
                  <Link href={path(`/solutions/${solutionSlug(solution.id)}`)} className="link mt-3 text-body">
                    {solution.name}
                    <ChevronRight />
                  </Link>
                  <p className="mt-1 text-body text-label-secondary">{solution.description}</p>
                </div>
              )}
              {lessons.length > 0 && (
                <div>
                  <h3 className="text-caption text-label-secondary">{t('相关课程', 'Related lessons')}</h3>
                  <ul className="mt-3 space-y-3 text-body">
                    {lessons.map((lesson) => (
                      <li key={lesson.id}>
                        <Link href={path(lessonPath(lesson.id))} className="link">
                          {lesson.title}
                          <ChevronRight />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </SectionRow>
        )}

        <section aria-labelledby="case-next" className="tile mt-4 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div>
            <h2 id="case-next" className="text-title-1">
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
