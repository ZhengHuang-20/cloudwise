import React from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { Markdown } from '../components/Markdown';
import { FaqList } from '../components/FaqList';
import { useLang } from '../context/LanguageContext';
import { PRIVACY_PAGE } from '../data/privacyData';

/** 隐私政策与数据使用说明 /privacy */
export const PrivacyView: React.FC = () => {
  const { t, tb } = useLang();
  const { h1, intro, updatedAt, sections, faqs } = PRIVACY_PAGE;

  return (
    <div className="pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
      <PageHeader
        eyebrow={t('法律与隐私', 'Legal and privacy')}
        title={tb(h1)}
        intro={tb(intro)}
      >
        <p className="text-caption text-label-secondary">
          {t('更新日期：', 'Last updated: ')}
          <time dateTime={updatedAt}>{updatedAt}</time>
        </p>
      </PageHeader>

      <div className="layout-text space-y-5">
        {sections.map((section) => (
          <article key={section.heading.zh} className="tile">
            <h2 className="text-title-2">{tb(section.heading)}</h2>
            <div className="mt-4">
              <Markdown source={tb(section.body)} />
            </div>
          </article>
        ))}

        <article className="tile">
          <FaqList items={faqs.map((f) => ({ q: tb(f.q), a: tb(f.a) }))} />
        </article>
      </div>
    </div>
  );
};
