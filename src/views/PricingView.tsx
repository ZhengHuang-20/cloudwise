import React from 'react';
import Link from 'next/link';
import { PageHeader } from '../components/ui/PageHeader';
import { FaqList } from '../components/FaqList';
import { Markdown } from '../components/Markdown';
import { useLang } from '../context/LanguageContext';
import { useSite } from '../site/SiteContext';
import { PRICING_PAGE } from '../data/pricingData';

/** 「GEO 优化多少钱」落地页 /geo-pricing：解释费用构成、合作方式与验收，不公开金额 */
export const PricingView: React.FC = () => {
  const { t, tb, path } = useLang();
  const { openBooking } = useSite();
  const { h1, intro, guide, faqs } = PRICING_PAGE;

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: t('服务', 'Services'), href: '/services' }, { label: tb(h1) }]}
        eyebrow={t('费用与合作方式', 'Cost and collaboration')}
        title={tb(h1)}
        intro={tb(intro)}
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

      <div className="layout-text space-y-5 pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <article className="tile">
          <Markdown source={tb(guide)} />
        </article>

        <div className="tile">
          <FaqList items={faqs.map((f) => ({ q: tb(f.q), a: tb(f.a) }))} />
        </div>

        <section className="tile text-center">
          <h2 className="text-title-2">{t('先看清现状，再谈预算', 'See the baseline before discussing budget')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-body text-label-secondary">
            {t(
              '免费的 AI 可见性测评会给出基线，帮助判断哪些工作必须做、哪些可以放到第二阶段。',
              'A free AI visibility check gives you a baseline to judge which work is essential and what can wait for a second phase.'
            )}
          </p>
          <Link href={path('/audit')} className="btn btn-primary mt-6">
            {t('申请测评', 'Apply for the audit')}
          </Link>
        </section>
      </div>
    </div>
  );
};
