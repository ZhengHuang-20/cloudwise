import React from 'react';
import Link from 'next/link';
import { PageHeader } from '../components/ui/PageHeader';
import { FaqList } from '../components/FaqList';
import { Markdown } from '../components/Markdown';
import { useLang } from '../context/LanguageContext';
import { useSite } from '../site/SiteContext';
import { findCity } from '../data/citiesData';

/** 区域页 /geo/<slug>：目前只有深圳，内容在 src/data/citiesData.ts */
export const CityView: React.FC<{ slug: string }> = ({ slug }) => {
  const { t, tb, path } = useLang();
  const { openBooking } = useSite();
  const city = findCity(slug);
  if (!city) return null;

  return (
    <div>
      <PageHeader
        breadcrumbs={[{ label: t('服务', 'Services'), href: '/services' }, { label: tb(city.city) }]}
        eyebrow={t(`${tb(city.city)} · 服务区域`, `${tb(city.city)} · Service area`)}
        title={tb(city.h1)}
        intro={tb(city.intro)}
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
          <Markdown source={tb(city.guide)} />
        </article>

        <div className="tile">
          <FaqList items={city.faqs.map((f) => ({ q: tb(f.q), a: tb(f.a) }))} />
        </div>

        <section className="tile text-center">
          <h2 className="text-title-2">{t('先看基线，再决定下一步', 'See the baseline before the next step')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-body text-label-secondary">
            {t(
              '免费的 AI 可见性测评申请会以海外买家身份向 ChatGPT、Perplexity、Gemini 提问，并检查官网能否被 AI 读取。',
              'The free AI visibility check asks ChatGPT, Perplexity and Gemini questions as an overseas buyer would, and checks whether AI can read your website.'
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
