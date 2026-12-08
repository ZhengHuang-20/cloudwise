import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Lang } from '../lib/i18n';
import { BRAND, SITE_MODE, absoluteUrl, pageUrl } from '../lib/site';
import { routeMeta } from './meta';
import { allRoutes, hasEnglish, isIndexable, resolveRoute, routePath, type Route } from './routes';
import { pageSchema } from './schema';
import { TITLE_LIMIT, fitTitle, titleWidth } from './title';
import { hasMarkdown, markdownPath } from './markdown';
import { feedPath } from './feed';
import { RouteView } from './RouteView';
import { pageData } from './pageData';
import { ogImagePath } from './ogPath';

/**
 * 官网页面的服务端入口：app/(zh)/[[...slug]]、app/(zh)/zh/[[...slug]] 与 app/(en)/en/[[...slug]] 都只是转发到这里。
 * 解析路由 → 输出 metadata 与 JSON-LD → 由 RouteView（客户端组件，服务端预渲染）渲染页面。
 * 文章数据由 pageData 按路由算好、作为 props 传入，客户端组件不直接引入文章数据（见 pageData.ts）。
 */

/**
 * 页面所在的物理位置：
 * - root：根路径。双语站里是英文页面（经 rewrites 指到 /en）与后台，仅中文站里是全部中文页面；
 * - zh-prefix：双语站里的 /zh/ 前缀，中文内容页都在这里。
 */
export type Place = 'root' | 'zh-prefix';

/**
 * 每个部署、每个位置提供哪些页面（见 src/lib/site.ts 的 SITE_MODE）：
 * - 双语站 chingeo.com：英文内容页在英文根路径；中文内容页在 /zh/ 前缀下；后台（登录、客户后台）没有英文版，
 *   只在中文根布局下，不加前缀；
 * - 仅中文站 yunduanzhijian.com：全部中文页面在根路径，不提供英文页面，也不提供 /zh/ 前缀。
 */
const served = (lang: Lang, route: Route, place: Place) => {
  if (SITE_MODE === 'zh-only') return lang === 'zh' && place === 'root';
  if (lang === 'en') return hasEnglish(route);
  return place === 'zh-prefix' ? hasEnglish(route) : !hasEnglish(route);
};

const resolve = (lang: Lang, slug: string[] | undefined, place: Place): Route | null => {
  const route = resolveRoute(slug ?? []);
  return route && served(lang, route, place) ? route : null;
};

/** 构建时预渲染的全部页面 */
export const siteStaticParams = (lang: Lang, place: Place = 'root') =>
  allRoutes()
    .filter((route) => served(lang, route, place))
    .map((route) => ({ slug: routePath(route).split('/').filter(Boolean) }));

export function siteMetadata(lang: Lang, slug: string[] | undefined, place: Place = 'root'): Metadata {
  const route = resolve(lang, slug, place);
  if (!route) return {};
  const meta = routeMeta(route, lang);
  const path = routePath(route);
  // 规范地址：内容页是该语言的规范地址（见 pageUrl）；后台没有语言版本，就是根路径下的自己
  const canonical = hasEnglish(route) ? pageUrl(path, lang) : absoluteUrl(path);
  const candidates = [meta.title, ...(meta.shortTitles ?? [])];
  const title = meta.absoluteTitle
    ? { absolute: candidates.find((text) => titleWidth(text, lang) <= TITLE_LIMIT[lang]) ?? candidates[candidates.length - 1] }
    : fitTitle(candidates, lang);
  const ogTitle = meta.absoluteTitle ? meta.title : `${meta.title} - ${lang === 'en' ? BRAND.en : BRAND.zh}`;
  return {
    title,
    description: meta.metaDescription,
    keywords: meta.keywords,
    alternates: {
      canonical,
      languages: hasEnglish(route)
        ? { 'zh-CN': pageUrl(path, 'zh'), en: pageUrl(path, 'en'), 'x-default': pageUrl(path, 'en') }
        : undefined,
      // 机器可读的替代版本：页面的 Markdown 全文与文章 RSS
      types: {
        ...(hasMarkdown(route) ? { 'text/markdown': markdownPath(route, lang) } : {}),
        'application/rss+xml': [{ url: feedPath(lang), title: lang === 'en' ? `${BRAND.en} GEO insights` : `${BRAND.zh} GEO 洞察` }],
      },
    },
    robots: isIndexable(route) ? undefined : { index: false, follow: false },
    openGraph: {
      type: meta.article ? 'article' : 'website',
      url: canonical,
      siteName: lang === 'en' ? BRAND.en : BRAND.zh,
      title: ogTitle,
      description: meta.metaDescription,
      locale: lang === 'en' ? 'en_US' : 'zh_CN',
      alternateLocale: hasEnglish(route) ? [lang === 'en' ? 'zh_CN' : 'en_US'] : undefined,
      images: [{ url: ogImagePath(route, lang), width: 1200, height: 630, type: 'image/png', alt: ogTitle }],
      ...(meta.article ? { publishedTime: meta.article.publishedTime, modifiedTime: meta.article.modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description: meta.metaDescription, images: [ogImagePath(route, lang)] },
  };
}

/** JSON-LD：转义 <，避免内容里出现 </script> */
const JsonLd = ({ data }: { data: unknown }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);

export function SitePage({ lang, slug, place = 'root' }: { lang: Lang; slug?: string[]; place?: Place }) {
  const route = resolve(lang, slug, place);
  if (!route) notFound();
  return (
    <>
      {isIndexable(route) && <JsonLd data={pageSchema(route, lang)} />}
      <RouteView route={route} data={pageData(route, lang)} />
    </>
  );
}
