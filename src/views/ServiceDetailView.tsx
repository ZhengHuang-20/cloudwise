import React from 'react';
import Link from 'next/link';
import { Check, ChevronDown, ChevronRight } from 'lucide-react';
import { PageHeader, breakAfterColon } from '../components/ui/PageHeader';
import { SectionRow } from '../components/ui/SectionRow';
import { SERVICE_IDENTITY } from '../components/ui/serviceIdentity';
import { ServiceHeroFact } from '../components/ServiceHeroFact';
import { ServiceProof } from '../components/ServiceProof';
import { FaqList } from '../components/FaqList';
import { Markdown } from '../components/Markdown';
import { useLang } from '../context/LanguageContext';
import { courseList } from '../data/coursesData';
import { glossaryList } from '../data/glossaryData';
import { zhJoin } from '../lib/i18n';
import { splitSections } from '../lib/markdown';
import { courseCodeForLesson, courseSlug, findService, termSlug } from '../site/links';
import type { InsightSummary } from '../site/pageData';
import { useSite } from '../site/SiteContext';

/** 大号的单句陈述不加句号（DESIGN.md 第 5 节）；两句以上的保留 */
const asStatement = (text: string) => ((text.match(/[。！？.!?]/g) ?? []).length === 1 ? text.replace(/[。！？.!?]$/, '') : text);

/**
 * 单项服务详情页 /services/<slug>，专题页模板（DESIGN.md §4.1.1）：
 * 左对齐首屏（标题、一句话、两个按钮 + 右侧一块事实）→ 左标题右内容的分节 → 收尾行动区。
 * 长说明按小节折叠、常见问题折叠，正文都还在 HTML 里，搜索引擎与 AI 爬虫照样能读到。
 */
export const ServiceDetailView: React.FC<{ slug: string; insights?: InsightSummary[] }> = ({ slug, insights = [] }) => {
  const { t, tb, lang, path } = useLang();
  const { openBooking, goToConfigurator } = useSite();
  const svc = findService(slug)!;
  const identity = SERVICE_IDENTITY[svc.key];
  const Icon = identity.icon;
  const name = t(identity.name, identity.nameEn);

  const codes: string[] = [svc.code, ...(svc.extraCourseCodes ?? [])];
  const courses = courseList(lang).filter((c) => codes.includes(c.code));
  // 术语按「相关课时」归到课程，课程与服务一一对应（课程 C ↔ 服务 C）
  const terms = glossaryList(lang).filter((term) =>
    term.relatedLessonId ? codes.includes(courseCodeForLesson(term.relatedLessonId)) : false
  );
  const sections = svc.guide ? splitSections(tb(svc.guide)) : [];

  // 外贸独立站与谷歌 SEO 一起交付：写明，并链到另一页
  const paired = svc.pairedWith ? findService(svc.pairedWith) : undefined;
  const pairedName = paired ? t(SERVICE_IDENTITY[paired.key].name, SERVICE_IDENTITY[paired.key].nameEn) : '';
  // 中文里拉丁字母与汉字之间留一个空格（“谷歌 SEO 一起规划”）

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: t('服务', 'Services'), href: '/services' }, { label: name }]}
        // 面包屑已经写了服务名，眉标只放识别图标
        eyebrow={<Icon className={`h-7 w-7 ${identity.text}`} aria-hidden="true" />}
        title={breakAfterColon(tb(svc.title))}
        intro={tb(svc.oneLiner)}
        aside={<ServiceHeroFact svc={svc} />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={openBooking} className="btn btn-primary btn-lg">
            {t('预约诊断会', 'Book a call')}
          </button>
          <Link href={path('/audit')} className="btn btn-secondary btn-lg">
            {t('申请免费测评', 'Get a free audit')}
          </Link>
        </div>
      </PageHeader>

      <div className="layout-wide pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <SectionRow
          id="svc-why"
          title={t('为什么要做', 'Why it matters')}
          note={t(`解决的卡点：${tb(svc.friction)}`, `Bottleneck: ${tb(svc.friction).toLowerCase()}`)}
        >
          <p className="text-title-2">{asStatement(tb(svc.judgement))}</p>
          <p className="mt-5 text-body text-label-secondary">{tb(svc.desc)}</p>
          {paired && (
            <p className="well mt-8 text-body">
              {t(zhJoin(name, '与', pairedName, '一起规划、一起交付。'), `${name} and ${pairedName} are planned and delivered together. `)}
              <Link href={path(`/services/${paired.slug}`)} className="link">
                {t(`查看${pairedName}`, `See ${pairedName}`)}
                <ChevronRight />
              </Link>
            </p>
          )}
        </SectionRow>

        <SectionRow id="svc-deliverables" title={t('交付什么', 'What you get')}>
          <ul className="grid border-t border-separator sm:grid-cols-2 sm:gap-x-8">
            {svc.deliverables.map((item) => (
              <li key={item.zh} className="flex gap-3 border-b border-separator py-4 text-body">
                <Check className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                <span>{tb(item)}</span>
              </li>
            ))}
          </ul>
          {/* 没有案例数据块、也没有示例流程的服务，在这里写一行案例 */}
          {!svc.proof && !svc.example && (
            <p className="mt-8 text-body">
              <span className="text-label-secondary">{t('案例：', 'Case: ')}</span>
              {tb(svc.caseName)}{' '}
              <Link href={path('/cases/ak-medical')} className="link">
                {t('查看案例', 'Read the case')}
                <ChevronRight />
              </Link>
            </p>
          )}
        </SectionRow>

        {svc.proof && (
          <SectionRow id="svc-proof" title={t('案例数据', 'Case data')}>
            <ServiceProof proof={svc.proof} />
          </SectionRow>
        )}

        {svc.engagement && (
          <SectionRow
            id="svc-engagement"
            title={t('合作方式', 'How we work together')}
            note={
              <Link href={path('/geo-pricing')} className="link">
                {t('费用怎么算', 'How pricing works')}
                <ChevronRight />
              </Link>
            }
          >
            <h3 className="text-title-2">{tb(svc.engagement.title)}</h3>
            <p className="mt-3 text-body text-label-secondary">{tb(svc.engagement.intro)}</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {svc.engagement.options.map((option) => (
                <div key={option.title.zh} className="border-t-2 border-label pt-5">
                  <h4 className="text-title-3">{tb(option.title)}</h4>
                  <p className="mt-2 text-body text-label-secondary">{tb(option.desc)}</p>
                </div>
              ))}
            </div>
            <h4 className="mt-10 text-title-3">{tb(svc.engagement.kpi.title)}</h4>
            <p className="mt-2 text-body text-label-secondary">{tb(svc.engagement.kpi.desc)}</p>
            <p className="mt-6 text-caption text-label-secondary">{tb(svc.engagement.note)}</p>
          </SectionRow>
        )}

        {sections.length > 0 && (
          <SectionRow
            id="svc-guide"
            title={t('详细说明', 'In detail')}
            note={t(`${sections.length} 个小节，点开查看`, `${sections.length} sections, open any to read`)}
          >
            <div className="divide-y divide-separator border-y border-separator">
              {sections.map((section, i) => (
                <details key={section.title} className="group" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-title-3">{section.title}</h3>
                    <ChevronDown
                      className="mt-1 h-5 w-5 shrink-0 text-label-secondary transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <Markdown source={section.body} className="pb-6" />
                </details>
              ))}
            </div>
          </SectionRow>
        )}

        <SectionRow id="svc-faq" title={t('常见问题', 'FAQ')}>
          <FaqList collapsible hideTitle items={svc.faqs.map((f) => ({ q: tb(f.q), a: tb(f.a) }))} />
        </SectionRow>

        {(courses.length > 0 || terms.length > 0 || insights.length > 0) && (
          <SectionRow id="svc-more" title={t('继续了解', 'Learn more')}>
            <div className="space-y-10">
              {courses.length > 0 && (
                <div>
                  <h3 className="text-caption font-semibold text-label-secondary">{t('配套课程', 'Courses')}</h3>
                  <ul className="mt-3 space-y-3 text-body">
                    {courses.map((course) => (
                      <li key={course.code}>
                        <Link href={path(`/academy/${courseSlug(course.code)}`)} className="link">
                          {course.title.replace('——', t('：', ': '))}
                          <ChevronRight />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {terms.length > 0 && (
                <div>
                  <h3 className="text-caption font-semibold text-label-secondary">{t('相关术语', 'Related terms')}</h3>
                  <ul className="mt-3 grid gap-x-8 gap-y-3 text-body sm:grid-cols-2">
                    {terms.map((term) => (
                      <li key={term.id}>
                        <Link href={path(`/glossary/${termSlug(term.id)}`)} className="link">
                          {term.questionTitle}
                          <ChevronRight />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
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
            </div>
          </SectionRow>
        )}

        <section aria-labelledby="svc-next" className="tile mt-4 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div>
            <h2 id="svc-next" className="text-title-1">
              {t('先聊一次，再决定做不做', 'Talk it through before you decide')}
            </h2>
            <p className="mt-3 max-w-2xl text-body text-label-secondary">
              {t(
                '诊断会上，我们按你的产品和目标市场给出建议。想先看周期与交付物，可以用方案规划。',
                'On the call we give advice based on your products and target markets. To see timelines and deliverables first, use the project planner.'
              )}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <button type="button" onClick={openBooking} className="btn btn-primary">
              {t('预约诊断会', 'Book a call')}
            </button>
            <button
              type="button"
              onClick={() => goToConfigurator({ packageType: 'package-acquisition' })}
              className="btn btn-secondary"
            >
              {t('打开方案规划', 'Open the planner')}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
