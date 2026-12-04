import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// FDE 展示开关的单一来源是 src/lib/features.ts（next.config 不能引入 TS 模块，这里读取源码里的值）
const SHOW_FDE = /export const SHOW_FDE = true\b/.test(readFileSync(new URL('./src/lib/features.ts', import.meta.url), 'utf8'));

// 关闭 FDE 后，已被收录的 FDE 页面永久跳转到对应的列表页，不留 404；重新打开时这些跳转自动失效
const FDE_REDIRECTS = ['', '/en'].flatMap((prefix) => [
  { source: `${prefix}/services/fde`, destination: `${prefix}/services` },
  { source: `${prefix}/academy/fde`, destination: `${prefix}/academy` },
  { source: `${prefix}/academy/fde/:lesson`, destination: `${prefix}/academy` },
  { source: `${prefix}/glossary/fde`, destination: `${prefix}/glossary` },
]);

// 已合并 / 已下线页面的 Markdown 版本（.md）也要跟着 HTML 一起跳转。
// 只删 HTML 的跳转不够：rewrites 会把 *.md 交给 md-pages 渲染，旧地址会变成 404，
// 而 AI 爬虫/智能体可能已经缓存了旧 .md 链接，所以按 HTML 的跳转规则补一份。
const REDIRECTED_MD = [
  // SEO 与建站合并
  ['/services/website.md', '/services/seo-website.md'],
  ['/services/seo.md', '/services/seo-website.md'],
  ['/en/services/website.md', '/en/services/seo-website.md'],
  ['/en/services/seo.md', '/en/services/seo-website.md'],
  // FDE 下线（仅开关关闭时生效，见 redirects()）
  ['/services/fde.md', '/services.md'],
  ['/en/services/fde.md', '/en/services.md'],
  ['/academy/fde.md', '/academy.md'],
  ['/en/academy/fde.md', '/en/academy.md'],
  ['/glossary/fde.md', '/glossary.md'],
  ['/en/glossary/fde.md', '/en/glossary.md'],
];

const FDE_MD_REDIRECTS = [
  '/services/fde.md',
  '/en/services/fde.md',
  '/academy/fde.md',
  '/en/academy/fde.md',
  '/glossary/fde.md',
  '/en/glossary/fde.md',
].map((source) => ({
  source,
  destination: (REDIRECTED_MD.find((pair) => pair[0] === source) || [])[1] || '/',
  permanent: true,
}));

// 本站自己加载 cw.js 时带上内容指纹（/cw.js?v=xxxx，见 src/site/RootLayout.tsx）：带指纹的地址内容永远不变，可以长期缓存；
// 脚本一改指纹就变，访客自动拿到新版。嵌入其他网站的 /cw.js（不带 v）仍是 1 小时缓存，改了脚本一小时内全部生效。
const CW_JS_VERSION = createHash('sha256').update(readFileSync(new URL('./public/cw.js', import.meta.url))).digest('hex').slice(0, 10);

// 预览部署（*.vercel.app）不进搜索引擎，正式站才允许收录；robots.txt 也按同一变量区分（app/robots.ts）
const isPreview = process.env.VERCEL_ENV === 'preview';

// 正式域名（与 src/lib/site.ts 的 SITE_URL 同口径；next.config 不能 import TS 模块，这里直接读环境变量）
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://chingeo.com').replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // 测评报告 PDF（pdfkit）在运行时读取自带的字体数据，不能被打进服务端包里；字体文件要随函数一起部署
  serverExternalPackages: ['pdfkit'],
  // 注意 keys 是 route glob（picomatch）：动态段写成 * 才能匹配实际路由路径，
  // 写成 [id] 会被当成字符类而匹配不到，PDF 在线上就会因为找不到字体而失败。
  outputFileTracingIncludes: { '/api/admin/audits/*/download': ['./assets/og/*.ttf'] },
  // 仓库用 TypeScript 7（原生编译器，没有 Next 构建期类型检查需要的 JS API）。
  // 类型检查改由 `bun run lint`（tsc --noEmit）负责。
  typescript: { ignoreBuildErrors: true },
  env: { CW_JS_VERSION },
  // 每个内容页的 Markdown 版本（src/site/markdown.ts）：/services/geo.md → app/md-pages/zh/services/geo
  async redirects() {
    // SEO 与建站合并为一项服务：旧的两个服务页地址永久跳转到合并后的页面
    const seoWebsite = ['/services/website', '/services/seo', '/en/services/website', '/en/services/seo'].map((source) => ({
      source,
      destination: source.startsWith('/en') ? '/en/services/seo-website' : '/services/seo-website',
      permanent: true,
    }));
    const mergedMd = ['/services/website.md', '/services/seo.md', '/en/services/website.md', '/en/services/seo.md'].map((source) => ({
      source,
      destination: source.startsWith('/en') ? '/en/services/seo-website.md' : '/services/seo-website.md',
      permanent: true,
    }));
    // 域级规范化：www 与裸域曾并存，导致权重分散、搜索引擎在两组主机名间来回切换。
    // 全站 301 把 www.chingeo.com 永久收敛到 chingeo.com，与每页的自指向 canonical 同口径。
    // has.host 用正则匹配主机名；预览部署的 host 不含 www.chingeo.com，不受影响。
    const wwwToApex = {
      source: '/:path*',
      has: [{ type: 'host', value: '^www\\.chingeo\\.com$' }],
      destination: `${SITE_URL}/:path*`,
      // 308（permanent: true）与 301 在搜索引擎里等价，都按永久跳转处理并合并权重；308 额外保证
      // 请求方法不被改成 GET。线上 www 的跳转由 Vercel 域名设置先行处理（同样是 308），
      // 这条是应用层兜底：域名设置被改成别名或本地直连 www 时才轮到它。
      permanent: true,
    };
    // /index 与 /en/index 会被 Next 当成首页渲染（带指回首页的 canonical），这里直接 308 到首页，避免出现重复 URL
    const indexAlias = [
      { source: '/index', destination: '/', permanent: true },
      { source: '/en/index', destination: '/en', permanent: true },
    ];
    return [
      wwwToApex,
      ...indexAlias,
      ...seoWebsite,
      ...mergedMd,
      ...(SHOW_FDE ? [] : [...FDE_REDIRECTS.map((r) => ({ ...r, permanent: true })), ...FDE_MD_REDIRECTS]),
    ];
  },
  async rewrites() {
    return [
      { source: '/index.md', destination: '/md-pages/zh' },
      { source: '/en/index.md', destination: '/md-pages/en' },
      { source: '/en/:path*.md', destination: '/md-pages/en/:path*' },
      { source: '/:path*.md', destination: '/md-pages/zh/:path*' },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      ...(isPreview ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] : []),
      // Markdown 版本的内部地址不直接对外，也不进索引
      { source: '/md-pages/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }] },
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
      // 课程视频与封面图：文件名不变时内容不变，允许 CDN 长缓存
      { source: '/videos/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, s-maxage=2592000' }] },
      // 嵌入其他网站的采集脚本（public/cw.js）
      {
        source: '/cw.js',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
      // 带内容指纹的地址（只有本站自己用）：同名头以后一条为准，覆盖上面的 1 小时
      {
        source: '/cw.js',
        has: [{ type: 'query', key: 'v' }],
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
