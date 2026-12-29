import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SERVICE_IDENTITY } from '../components/ui/serviceIdentity';
import { useLang } from '../context/LanguageContext';
import { FOUNDER } from '../data/founder';
import { SERVICES } from '../data/servicesData';
import { caseList } from '../data/caseStudiesData';
import { SERVICE_COUNT_CN, SERVICE_COUNT_EN } from '../lib/features';
import { BRAND, COMPANY, DISAMBIGUATION, OFFICIAL_ACCOUNTS, SISTER_SITE, SITE_URL, XIAOHONGSHU } from '../lib/site';
import { SocialIcon } from '../components/ui/SocialIcon';
import { caseSlug } from '../site/links';
import { splitName } from './CasesView';

/** 关于我们 /about：公司是谁、做什么、怎么做、怎么联系。只写可核实的事实 */
export const AboutView: React.FC = () => {
  const { t, tb, lang, path } = useLang();
  const cases = caseList(lang);

  return (
    <div>
      <PageHeader
        eyebrow={t('关于我们', 'About us')}
        title={t(`${BRAND.zh}（${BRAND.en}）`, `${BRAND.en} (${BRAND.zh})`)}
        intro={t(
          `${BRAND.zh}是深圳的 GEO 定制化服务专家，用${SERVICE_COUNT_CN}项服务（GEO、外贸独立站、谷歌 SEO、AI 客服），帮助中国工厂和外贸公司让海外买家在 Google 和 AI 里找得到、读得懂、信得过，询盘来了有人接。`,
          `${BRAND.en} is a custom GEO specialist in Shenzhen. Through ${SERVICE_COUNT_EN.toLowerCase()} services (GEO, B2B websites, Google SEO and AI customer service), we help exporters get found, read and trusted by overseas buyers on Google and in AI answers, and answer every enquiry.`
        )}
      />

      <div className="layout-text space-y-5 pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <section className="tile" aria-labelledby="facts-title">
          <h2 id="facts-title" className="text-title-2">
            {t('基本信息', 'At a glance')}
          </h2>
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            <div>
              <dt className="text-caption text-label-secondary">{t('中文名', 'Chinese name')}</dt>
              <dd className="mt-1 text-body">{BRAND.zh}</dd>
            </div>
            <div>
              <dt className="text-caption text-label-secondary">{t('英文名', 'English name')}</dt>
              <dd className="mt-1 text-body">{BRAND.en}</dd>
            </div>
            <div>
              <dt className="text-caption text-label-secondary">{t('官网', 'Website')}</dt>
              <dd className="mt-1 text-body">
                {SITE_URL.replace(/^https:\/\//, '')}
                {' · '}
                <a href={SISTER_SITE} className="link">
                  {SISTER_SITE.replace(/^https:\/\//, '')}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-caption text-label-secondary">{t('公司全称', 'Registered name')}</dt>
              <dd className="mt-1 text-body">
                {COMPANY.legalName.zh}
                {lang === 'en' && ` (${COMPANY.legalName.en})`}
              </dd>
            </div>
            <div>
              <dt className="text-caption text-label-secondary">{t('统一社会信用代码', 'Unified social credit code')}</dt>
              <dd className="mt-1 text-body tabular-nums">{COMPANY.creditCode}</dd>
            </div>
            <div>
              <dt className="text-caption text-label-secondary">{t('成立日期', 'Founded')}</dt>
              <dd className="mt-1 text-body tabular-nums">
                <time dateTime={COMPANY.foundingDate}>{COMPANY.foundingDate}</time>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-caption text-label-secondary">{t('注册地址', 'Registered address')}</dt>
              <dd className="mt-1 text-body">{tb(COMPANY.address.full)}</dd>
              <dd className="mt-2 text-body">
                <Link href={path('/geo/shenzhen')} className="link">
                  {t('深圳 GEO 优化服务说明', 'GEO services in Shenzhen')}
                  <ChevronRight aria-hidden="true" />
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-caption text-label-secondary">{t('合作身份', 'Partner ecosystem')}</dt>
              <dd className="mt-1 text-body">{tb(COMPANY.endorsement)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-caption text-label-secondary">{t('服务对象', 'Who we serve')}</dt>
              <dd className="mt-1 text-body">
                {t(
                  '需要开拓海外市场的中国制造企业，尤其是医疗器械、工业装备、环保工程等 B2B 行业；也适合替合作工厂做出口的贸易型外贸公司。',
                  'Chinese manufacturers expanding overseas, especially in B2B sectors such as medical devices, industrial equipment and environmental engineering, and also export trading companies that sell for partner factories.'
                )}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-caption text-label-secondary">{t('名称说明', 'About the name')}</dt>
              <dd className="mt-1 text-body">{tb(DISAMBIGUATION)}</dd>
            </div>
          </dl>
        </section>

        <section className="tile" aria-labelledby="services-title">
          <h2 id="services-title" className="text-title-2">
            {t('我们做什么', 'What we do')}
          </h2>
          <ul className="mt-6 divide-y divide-separator border-t border-separator">
            {SERVICES.map((svc) => {
              const identity = SERVICE_IDENTITY[svc.key];
              const Icon = identity.icon;
              return (
                <li key={svc.slug}>
                  <Link href={path(`/services/${svc.slug}`)} className="group flex items-start gap-4 py-4">
                    <Icon className={`mt-0.5 h-6 w-6 shrink-0 ${identity.text}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-body text-label">{t(identity.name, identity.nameEn)}</span>
                      <span className="mt-0.5 block text-caption text-label-secondary">{tb(svc.oneLiner)}</span>
                    </span>
                    <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-label-tertiary" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="tile" aria-labelledby="founder-title">
          <h2 id="founder-title" className="text-title-2">
            {t('创始人', 'Founder')}
          </h2>
          <p className="mt-6 text-title-3">{tb(FOUNDER.name)}</p>
          <p className="text-caption text-label-secondary">{tb(FOUNDER.title)}</p>
          <p className="mt-3 text-body text-label-secondary">{tb(FOUNDER.intro)}</p>
          <ul className="mt-6 divide-y divide-separator border-t border-separator">
            {FOUNDER.projects.map((p) => (
              <li key={p.name.zh} className="py-4">
                <p className="text-body font-semibold">{tb(p.name)}</p>
                <p className="mt-1 text-body text-label-secondary">{tb(p.desc)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-body">{tb(FOUNDER.common)}</p>
        </section>

        <section className="tile" aria-labelledby="principles-title">
          <h2 id="principles-title" className="text-title-2">
            {t('我们的做事原则', 'How we work')}
          </h2>
          <ul className="mt-6 space-y-4 text-body text-label-secondary">
            <li>
              <span className="font-semibold text-label">{t('数字写清来源。', 'State the source. ')}</span>
              {t(
                '每个数字都写明从哪里来、怎么测的。',
                'Every figure states where it comes from and how it was measured.'
              )}
            </li>
            <li>
              <span className="font-semibold text-label">{t('不承诺 AI 一定推荐。', 'No promise that AI will recommend you. ')}</span>
              {t(
                '我们提高被引用的机会，并每个季度用同一组问题复测、如实汇报。',
                'We raise the chance of being cited, then re-test every quarter with the same questions and report honestly.'
              )}
            </li>
            <li>
              <span className="font-semibold text-label">{t('网站和账号归你。', 'You own the site and accounts. ')}</span>
              {t('网站、账号、内容和数据都归你，我们教你的人怎么维护。', 'The website, accounts, content and data are yours, and we show your team how to maintain them.')}
            </li>
          </ul>
        </section>

        <section className="tile" aria-labelledby="cases-title">
          <h2 id="cases-title" className="text-title-2">
            {t('服务过的企业', 'Companies we have worked with')}
          </h2>
          <ul className="mt-6 space-y-3">
            {cases.map((c) => (
              <li key={c.id}>
                <Link href={path(`/cases/${caseSlug(c.id)}`)} className="link text-body">
                  {splitName(c.clientName).primary} · {c.industry}
                  <ChevronRight />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="tile" aria-labelledby="contact-title">
          <h2 id="contact-title" className="text-title-2">
            {t('联系我们', 'Contact us')}
          </h2>
          <p className="mt-6 text-caption text-label-secondary">
            {t('邮箱：', 'Email: ')}
            <a href={`mailto:${COMPANY.email}`} className="link">
              {COMPANY.email}
            </a>
          </p>
          <p className="mt-4 text-caption text-label-secondary">{t('官方账号', 'Official accounts')}</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            {OFFICIAL_ACCOUNTS.map((a) => (
              <li key={a.url}>
                <a href={a.url} target="_blank" rel="noopener noreferrer me" className="link inline-flex items-center gap-1.5 text-caption">
                  <SocialIcon platform={a.platform} className="size-4" />
                  {tb(a.label)}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-caption text-label-secondary">
            {t(`小红书「${XIAOHONGSHU.name}」（小红书号 ${XIAOHONGSHU.id}）`, `Xiaohongshu “${XIAOHONGSHU.name}” (ID ${XIAOHONGSHU.id})`)}
          </p>
        </section>
      </div>
    </div>
  );
};
