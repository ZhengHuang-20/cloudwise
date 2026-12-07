import type { Lang } from '../lib/i18n';
import { SITE_LANG, pageUrl } from '../lib/site';

/**
 * 站内路径：两个域名各管一种语言，语言都放在各自域名的根路径，不再有语言前缀（中文站 yunduanzhijian.com，英文站 chingeo.com）。
 * 保留 lang 参数是为了让调用方不用改；站内链接用它，跨语言的完整地址用 langHref / pageUrl。
 */
export const localizePath = (path: string, _lang?: Lang) => path;

/** 指向某种语言版本的链接：当前站点的语言用相对路径，另一种语言是另一个域名的完整地址 */
export const langHref = (path: string, lang: Lang) => (lang === SITE_LANG ? path : pageUrl(path, lang));

/** 从地址栏路径取出不带语言前缀的路径。线上不再有 /en 前缀（会 301 到根路径），这里只容忍 Next 重写后的内部路径 /en/... */
export const splitLocale = (pathname: string): { lang: Lang; path: string } => {
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return { lang: 'en', path: pathname.slice(3) || '/' };
  }
  return { lang: SITE_LANG, path: pathname || '/' };
};
