import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import type { Lang } from '../lib/i18n';
import { ANALYTICS_SITE_KEY, BRAND, SITE_LANG, SITE_URL } from '../lib/site';
import { SiteShell } from './SiteShell';
import { Clarity } from './Clarity';
import '../index.css';

/**
 * 中英文两个根布局（app/(zh)/layout.tsx、app/(en)/layout.tsx）共用的外壳。
 * 两种语言各有自己的 <html lang>，切换语言是整页跳转。
 */

// 站长平台的验证码：环境变量优先，改了要重新部署。
// 百度验证码是中文站专属：默认只在 yunduanzhijian.com（SITE_LANG=zh）输出，Vercel 上的英文站不受影响。
const env = (name: string) => process.env[name] || undefined;
const baiduVerification = env('BAIDU_SITE_VERIFICATION') || (SITE_LANG === 'zh' ? 'codeva-YEOQKwZQHg' : undefined);
const verificationOther = Object.fromEntries(
  [
    ['msvalidate.01', env('BING_SITE_VERIFICATION')],
    ['baidu-site-verification', baiduVerification],
    ['bytedance-verification-code', env('TOUTIAO_SITE_VERIFICATION')],
    ['360-site-verification', env('SO360_SITE_VERIFICATION')],
    ['sogou_site_verification', env('SOGOU_SITE_VERIFICATION')],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]))
);

export const rootMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: { default: lang === 'en' ? BRAND.en : BRAND.zh, template: `%s - ${lang === 'en' ? BRAND.en : BRAND.zh}` },
  applicationName: lang === 'en' ? BRAND.en : BRAND.zh,
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  formatDetection: { telephone: false },
  verification: {
    google: env('GOOGLE_SITE_VERIFICATION'),
    other: Object.keys(verificationOther).length ? verificationOther : undefined,
  },
});

export const rootViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f5f7f6',
  colorScheme: 'light',
};

// 访问统计（public/cw.js）只在正式部署上报：本地开发与预览部署的域名不在站点登记里，上报会被拒绝
const ANALYTICS_ON = process.env.VERCEL_ENV === 'production';

export function RootLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang === 'en' ? 'en' : 'zh-CN'} suppressHydrationWarning>
      <head>
        {ANALYTICS_ON && <script async src={`/cw.js?v=${process.env.CW_JS_VERSION}`} data-site={ANALYTICS_SITE_KEY} />}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
        {/* 百度：声明页面同时适配 PC 与移动端；360 浏览器：按极速模式（webkit）渲染 */}
        <meta name="applicable-device" content="pc,mobile" />
        <meta name="renderer" content="webkit" />
      </head>
      <body>
        <SiteShell lang={lang}>{children}</SiteShell>
        {/* Vercel Web Analytics：项目在 Vercel 开启 Web Analytics 后才会上报 */}
        <Analytics />
        {/* Microsoft Clarity：热力图与会话回放，同样只在正式部署加载（不含登录与后台） */}
        {ANALYTICS_ON && <Clarity />}
      </body>
    </html>
  );
}
