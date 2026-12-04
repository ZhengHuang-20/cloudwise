import React from 'react';
import Link from 'next/link';
import { PageHeader } from '../components/ui/PageHeader';
import { FaqList } from '../components/FaqList';
import { Markdown } from '../components/Markdown';
import { useLang } from '../context/LanguageContext';
import { useSite } from '../site/SiteContext';
import { PLATFORMS_PAGE } from '../data/platformsData';

/** AI 平台优化专项页 /ai-platforms：承接「ChatGPT / Perplexity / Gemini / AI 概览 + 优化」类词，内容在 src/data/platformsData.ts */
export const PlatformsView: React.FC = () => {
  const { t, tb, path } = useLang();
  const { openBooking } = useSite();
  const { h1, intro, guide, faqs } = PLATFORMS_PAGE;

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: t('服务', 'Services'), href: '/services' }, { label: tb(h1) }]}
        eyebrow={t('平台专项', 'By platform')}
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
          <h2 className="text-title-2">{t('先看三个平台现在怎么回答', 'See how three platforms answer today')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-body text-label-secondary">
            {t(
              '免费的 AI 可见性测评会以海外买家身份向 ChatGPT、Perplexity、Gemini 提问，记录是否提到你、引用了哪些网页，并检查官网能否被 AI 爬虫读取。',
              'The free AI visibility audit asks ChatGPT, Perplexity and Gemini questions as an overseas buyer would, records whether you are mentioned and which pages are cited, and checks whether AI crawlers can read your site.'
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
