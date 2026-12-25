import React from 'react';
import Link from 'next/link';
import { FOOTER_COLUMNS } from './navigation';
import { useLang } from '../context/LanguageContext';
import { COMPANY, ICP_RECORD, OFFICIAL_ACCOUNTS, SISTER_SITE, SITE_MODE, TAGLINE } from '../lib/site';
import { SocialIcon } from './ui/SocialIcon';

/** 页脚：品牌与定位 + 4 列（服务 | 资源 | 公司 | 联系我们），底部一行是版权、地址与 ICP 备案号（配置后才显示） */
export const Footer: React.FC = () => {
  const { t, tb, path } = useLang();
  return (
    <footer className="border-t border-separator bg-canvas">
      <div className="layout-wide py-12 md:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <p className="flex items-center gap-2 text-body font-semibold">
              <img src="/brand/logo-mark-64.webp" srcSet="/brand/logo-mark-64.webp 2x, /brand/logo-mark-96.webp 3x" alt="" width={32} height={28} className="h-7 w-auto" />
              {t('云端智荐', 'ChinGEO')}
            </p>
            <p className="mt-3 max-w-72 text-caption text-label-secondary">{tb(TAGLINE)}</p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title.zh} aria-label={t(`页脚 · ${column.title.zh}`, `Footer · ${column.title.en}`)}>
              <h2 className="text-caption font-semibold text-label">{tb(column.title)}</h2>
              <ul className="mt-3 space-y-2.5">
                {column.items.map((item) => (
                  <li key={item.href}>
                    <Link href={path(item.href)} className="text-caption text-label-secondary transition-colors hover:text-label">
                      {tb(item.fullLabel)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <section aria-labelledby="footer-contact" className="col-span-2 md:col-span-1">
            <h2 id="footer-contact" className="text-caption font-semibold text-label">
              {t('联系我们', 'Contact us')}
            </h2>
            <ul className="mt-3 space-y-3">
              <li className="text-caption">
                <p className="text-label-secondary">{t('邮箱', 'Email')}</p>
                <a href={`mailto:${COMPANY.email}`} className="link">
                  {COMPANY.email}
                </a>
              </li>
              <li className="text-caption">
                <p className="text-label-secondary">{t('官方账号', 'Official accounts')}</p>
                {/* 负左边距让第一个图标的图形与上面的文字对齐，点击区域不小于 36px */}
                <ul className="-ml-2 mt-1 flex flex-wrap">
                  {OFFICIAL_ACCOUNTS.map((a) => (
                    <li key={a.url}>
                      <a
                        href={a.url}
                        target="_blank"
                        rel="noopener noreferrer me"
                        aria-label={tb(a.label)}
                        title={tb(a.label)}
                        className="flex h-9 min-w-9 items-center justify-center rounded-control text-label-secondary transition-colors hover:text-label"
                      >
                        <SocialIcon platform={a.platform} />
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-12 space-y-1 border-t border-separator pt-6 text-caption text-label-secondary">
          {/* 两个官网互相显示对方的域名：chingeo.com 显示中文站，yunduanzhijian.com 显示国际站 */}
          <p>
            {SITE_MODE === 'zh-only' ? t('国际站（中英文）：', 'International site: ') : t('中国大陆网站：', 'Mainland China site (Chinese): ')}
            <a href={SISTER_SITE} className="link">
              {SISTER_SITE.replace(/^https:\/\//, '')}
            </a>
          </p>
          <p>{t(`Copyright © 2024 ${COMPANY.legalName.zh}。保留所有权利。`, `Copyright © 2024 ChinGEO (${COMPANY.legalName.zh}). All rights reserved.`)}</p>
          <p>
            {tb(COMPANY.address.full)}
            {ICP_RECORD && (
              <>
                {' · '}
                <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="hover:text-label">
                  {ICP_RECORD}
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};
