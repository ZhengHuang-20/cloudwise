import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { useLang } from '../context/LanguageContext';
import { solutionList } from '../data/caseStudiesData';
import { solutionSlug } from '../site/links';
import { useSite } from '../site/SiteContext';

/** 行业方案索引页 /solutions：列出全部行业方案，页脚与「更多」导航的入口 */
export const SolutionsView: React.FC = () => {
  const { t, lang, path } = useLang();
  const { openBooking } = useSite();
  const solutions = solutionList(lang);

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: t('服务', 'Services'), href: '/services' }, { label: t('行业方案', 'Industry plans') }]}
        eyebrow={t('行业方案', 'Industry plans')}
        title={t('11 个行业方案：让 AI 在买家提问时看到你', 'Eleven industry plans: be seen when buyers ask AI')}
        intro={t(
          '不同行业的买家问 AI 的问题、要核对的证据差别很大。先选行业，看这类企业该准备哪些可核验的资料、我们怎么做。',
          'Buyers in different industries ask AI different questions and check different evidence. Pick an industry to see what verifiable material companies should prepare and how we work.'
        )}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link href={path('/audit')} className="btn btn-primary btn-lg">
            {t('先申请免费 AI 可见性测评', 'Apply for the free AI visibility check')}
          </Link>
          <button type="button" onClick={openBooking} className="btn btn-secondary btn-lg">
            {t('预约诊断会', 'Book a diagnosis call')}
          </button>
        </div>
      </PageHeader>

      <div className="layout-wide pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <Link
              key={solution.id}
              href={path(`/solutions/${solutionSlug(solution.id)}`)}
              className="tile interactive group flex flex-col items-start"
            >
              <h2 className="text-title-3">{solution.name}</h2>
              <p className="mt-2 flex-1 text-body text-label-secondary">{solution.description}</p>
              <span className="link mt-4 text-body">
                {t('查看行业方案', 'View the plan')}
                <ChevronRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
