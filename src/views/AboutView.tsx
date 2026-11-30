import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SERVICE_IDENTITY } from '../components/ui/serviceIdentity';
import { useLang } from '../context/LanguageContext';
import { CONTACTS, formatPhone } from '../data/contactsData';
import { FOUNDER } from '../data/fdeData';
import { SERVICES } from '../data/servicesData';
import { caseList } from '../data/caseStudiesData';
import { SERVICE_COUNT_CN, SERVICE_COUNT_EN, SHOW_FDE } from '../lib/features';
import { BRAND, COMPANY, DISAMBIGUATION, OFFICIAL_ACCOUNTS, SITE_URL, XIAOHONGSHU } from '../lib/site';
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
          `${BRAND.zh}是专注中国 B2B 出海 GEO 的服务商，用${SERVICE_COUNT_CN}项核心服务（GEO、${SHOW_FDE ? 'FDE 驻场、' : ''}SEO 与建站、AI 客服），帮助制造企业让海外买家找得到、读得懂、信得过，询盘来了有人接。`,
          `${BRAND.en} is a GEO specialist for Chinese B2B exporters. Through ${SERVICE_COUNT_EN.toLowerCase()} core services (GEO, SEO and website, AI customer service${SHOW_FDE ? ' and FDE on-site engineering' : ''}), we help manufacturers get found, read and trusted by overseas buyers, and answer every enquiry.`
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
              <dd className="mt-1 text-body">{SITE_URL.replace(/^https:\/\//, '')}</dd>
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
              <dt className="text-caption text-label-secondary">{t('生态身份', 'Ecosystem')}</dt>
              <dd className="mt-1 text-body">{tb(COMPANY.endorsement)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-caption text-label-secondary">{t('服务对象', 'Who we serve')}</dt>
              <dd className="mt-1 text-body">
                {t(
                  '需要开拓海外市场的中国制造企业，尤其是医疗器械、工业装备、环保工程等 B2B 行业。',
                  'Chinese manufacturers expanding overseas, especially in B2B sectors such as medical devices, industrial equipment and environmental engineering.'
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
              <span className="font-semibold text-label">{t('写清口径。', 'State the basis. ')}</span>
              {t(
                '每个数字都注明来源与测量方法，两个站点的对比就写明是两个站点。',
                'Every figure states its source and how it was measured; a comparison of two sites says it is two sites.'
              )}
            </li>
            <li>
              <span className="font-semibold text-label">{t('不承诺 AI 一定推荐。', 'No promise that AI will recommend you. ')}</span>
              {t(
                '我们提高被引用的机会，并每月用同一组问题复测、如实汇报。',
                'We raise the chance of being cited, then re-test every month with the same questions and report honestly.'
              )}
            </li>
            <li>
              <span className="font-semibold text-label">{t('能力留给企业。', 'The capability stays with you. ')}</span>
              {t('源码、数据与文档归企业，并培养企业自己的人。', 'Source code, data and documentation belong to you, and we train your own people.')}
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
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {CONTACTS.map((c) => (
              <li key={c.phone}>
                <p className="text-caption text-label-secondary">{t(c.title, c.titleEn)}</p>
                <p className="mt-1 text-body">{t(c.name, c.nameEn)}</p>
                <a href={`tel:${c.phone}`} className="link tabular-nums">
                  {formatPhone(c.phone)}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-caption text-label-secondary">
            {t('邮箱：', 'Email: ')}
            <a href={`mailto:${COMPANY.email}`} className="link">
              {COMPANY.email}
            </a>
          </p>
          <p className="mt-2 text-caption text-label-secondary">
            {t('官方账号：', 'Official accounts: ')}
            {OFFICIAL_ACCOUNTS.map((a, i) => (
              <React.Fragment key={a.url}>
                {i > 0 && ' · '}
                <a href={a.url} target="_blank" rel="noopener noreferrer me" className="link">
                  {tb(a.label)}
                </a>
              </React.Fragment>
            ))}
            {t(
              ` · 小红书「${XIAOHONGSHU.name}」（小红书号 ${XIAOHONGSHU.id}）`,
              ` · Xiaohongshu “${XIAOHONGSHU.name}” (ID ${XIAOHONGSHU.id})`
            )}
          </p>
        </section>
      </div>
    </div>
  );
};
