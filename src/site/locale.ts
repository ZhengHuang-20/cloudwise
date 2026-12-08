import type { Lang } from '../lib/i18n';
import { SITE_LANG, SITE_MODE, ZH_PREFIX, pageUrl } from '../lib/site';

/**
 * 站内路径与语言。
 * - 双语站 chingeo.com：英文在根路径，中文在 /zh 前缀下（同一个域名内切换，域名不变）；
 * - 仅中文站 yunduanzhijian.com：中文在根路径，不带任何前缀。
 * 后台（/login、/console）、接口、分享图与静态文件不属于任何语言，不加前缀。
 */

/** 不属于任何语言版本的路径：后台、接口、分享图、内部路径 */
const UNPREFIXED = /^\/(login|console|api|og|md-pages|_next)(\/|$)/;
/** 静态文件（脚本、图片、视频、字体、PDF）不加前缀 */
const ASSET = /\.(js|css|png|jpe?g|gif|webp|avif|svg|ico|mp4|webm|pdf|woff2?|ttf)$/i;

/** 站内路径：双语站里的中文页面加 /zh 前缀，其他情况原样返回。站内链接、canonical、Markdown 路径都用它 */
export const localizePath = (path: string, lang?: Lang) => {
  if (SITE_MODE !== 'bilingual' || lang !== 'zh') return path;
  if (UNPREFIXED.test(path) || ASSET.test(path)) return path;
  return path === '/' ? ZH_PREFIX : `${ZH_PREFIX}${path}`;
};

/**
 * 指向某种语言版本的链接（语言切换用）：
 * 双语站里两种语言在同一个域名下，用相对路径；仅中文站只有中文，英文版指向英文站的完整地址。
 */
export const langHref = (path: string, lang: Lang) =>
  SITE_MODE === 'bilingual' ? localizePath(path, lang) : lang === 'zh' ? path : pageUrl(path, lang);

/**
 * 从地址栏路径取出语言与不带语言前缀的路径。
 * 双语站：/zh 或 /zh/... 是中文，其余是英文；仅中文站全部是中文。
 * 线上不再有 /en 前缀（会 301 到根路径），这里只容忍 Next 重写后的内部路径 /en/...
 */
export const splitLocale = (pathname: string): { lang: Lang; path: string } => {
  if (SITE_MODE === 'bilingual' && (pathname === ZH_PREFIX || pathname.startsWith(`${ZH_PREFIX}/`))) {
    return { lang: 'zh', path: pathname.slice(ZH_PREFIX.length) || '/' };
  }
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return { lang: 'en', path: pathname.slice(3) || '/' };
  }
  return { lang: SITE_LANG, path: pathname || '/' };
};
