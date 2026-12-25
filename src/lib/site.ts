/**
 * 官网的身份信息：正式域名、中英文品牌名与官方账号。canonical、sitemap、llms.txt、JSON-LD 都从这里取，
 * 前后端都可以 import（不含服务端专用代码）。
 */

/** 正式域名（不带结尾斜杠）。预览环境也输出正式域名的 canonical，避免预览地址被当成正式站点 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://chingeo.com').replace(/\/+$/, '');

/**
 * 双域名、同一份代码部署两处：
 * - 英文站 chingeo.com（Vercel，双语站）：英文在根路径、默认语言；访客点「中文」留在同一个域名，进入 /zh/ 前缀下的中文页面；
 * - 中文站 yunduanzhijian.com（阿里云，国内访问与 ICP 备案，仅中文站）：只有中文，在根路径，不显示语言切换。
 * 当前部署是哪一种由 SITE_LANG（根路径的语言）决定：NEXT_PUBLIC_SITE_LANG 优先，否则看 SITE_URL 是不是中文站域名。
 * SITE_LANG 为 en 时是双语站（SITE_MODE = bilingual），为 zh 时是仅中文站（SITE_MODE = zh-only）。
 */
export const LANG_ORIGIN = { zh: 'https://yunduanzhijian.com', en: 'https://chingeo.com' } as const;

export const SITE_LANG: 'zh' | 'en' = (() => {
  const set = process.env.NEXT_PUBLIC_SITE_LANG;
  if (set === 'zh' || set === 'en') return set;
  return SITE_URL === LANG_ORIGIN.zh || SITE_URL === 'https://www.yunduanzhijian.com' ? 'zh' : 'en';
})();

export type SiteMode = 'bilingual' | 'zh-only';
export const SITE_MODE: SiteMode = SITE_LANG === 'en' ? 'bilingual' : 'zh-only';

/**
 * 另一个官网：chingeo.com 上是中文站 yunduanzhijian.com，反之亦然。两站是同一家公司，页脚与关于页互相显示域名并链接，
 * Organization 的 sameAs 也写上对方（中文站已于 2026-12 上线）。这只表明两站的关系，与中文规范地址（ZH_CANONICAL）无关。
 */
export const SISTER_SITE: string = SITE_MODE === 'zh-only' ? LANG_ORIGIN.en : LANG_ORIGIN.zh;

/** 双语站里中文页面的路径前缀（英文在根路径，没有前缀） */
export const ZH_PREFIX = '/zh';

/**
 * 中文页面的规范地址放在哪里（只影响双语站 chingeo.com；仅中文站的中文页面永远以自己为规范地址）：
 * - self（默认）：中文站 yunduanzhijian.com 还没有上线（备案未完成）时，chingeo.com/zh/ 是中文的唯一线上版本，
 *   它自己就是规范地址，可以被收录，hreflang 互指指向它；
 * - cn：yunduanzhijian.com 上线后，把 chingeo.com 部署的 NEXT_PUBLIC_ZH_CANONICAL 设为 cn 并重新部署，
 *   中文的规范地址统一指向国内域名，chingeo.com/zh/ 只是给访客切换用的页面（canonical 指向国内域名，不进 sitemap 与 llms.txt），避免重复内容。
 */
export const ZH_CANONICAL: 'self' | 'cn' = process.env.NEXT_PUBLIC_ZH_CANONICAL === 'cn' ? 'cn' : 'self';

/** 某种语言版本的规范地址的前缀部分（域名 + 路径前缀，不带结尾斜杠） */
const pageBase = (lang: 'zh' | 'en') => {
  if (lang === 'en') return LANG_ORIGIN.en;
  return SITE_MODE === 'zh-only' || ZH_CANONICAL === 'cn' ? LANG_ORIGIN.zh : `${LANG_ORIGIN.en}${ZH_PREFIX}`;
};

/**
 * 某种语言版本页面的规范地址（完整地址）。hreflang、canonical、JSON-LD、llms.txt、RSS 用它；
 * 站内链接用 localizePath（相对路径），语言切换用 langHref。
 */
export const pageUrl = (path: string, lang: 'zh' | 'en') => `${pageBase(lang)}${path === '/' ? '' : path}`;

/**
 * 本部署的 sitemap、llms.txt 要不要列出某种语言的页面（只列规范地址在本站的语言）：
 * 双语站列英文；中文只在 ZH_CANONICAL=self 时列。仅中文站只列中文。
 */
export const listsLang = (lang: 'zh' | 'en') =>
  SITE_MODE === 'zh-only' ? lang === 'zh' : lang === 'en' || ZH_CANONICAL === 'self';

/**
 * ICP 备案号：yunduanzhijian.com 的备案已于 2026-12-17 通过审核（工信部通知，备案/许可证编号 粤ICP备2026209160号，
 * 主体为公司，由用户提供）。只在仅中文站（SITE_MODE = zh-only）页脚显示，并链接到工信部备案系统；
 * chingeo.com 没有备案，双语站不显示。NEXT_PUBLIC_ICP_RECORD 可覆盖（管局若下发带「-1」的网站序号，在环境变量里填完整号）；
 * 配成空字符串可关闭显示。
 */
export const ICP_RECORD_CN = '粤ICP备2026209160号';
export const ICP_RECORD = (process.env.NEXT_PUBLIC_ICP_RECORD ?? (SITE_MODE === 'zh-only' ? ICP_RECORD_CN : '')).trim();

/** IndexNow 密钥：公开的，对应文件 public/<key>.txt（见 scripts/indexnow.ts）。换密钥要同时换文件名与内容 */
export const INDEXNOW_KEY = 'f787532cd2eeb8ca71dccdac74ae3c37';

export const BRAND = {
  zh: '云端智荐',
  en: 'ChinGEO',
} as const;

/**
 * 一句话定位：页面描述、Organization schema、llms.txt 共用。
 * 定位已定为「你的 GEO 定制化服务专家」（2026-12-22 用户选定，替换原来的「外贸 B2B 获客服务商」）：
 * 外贸独立站、谷歌 SEO、GEO（含社媒运营）与 AI 客服，让海外买家在 Google 和 AI 里找到你；独立站与 SEO 一起交付。
 * 未经用户明确要求不要修改措辞，也不要改回“AI 售前支持系统”或只做 GEO 的说法。
 */
export const TAGLINE = {
  zh: '你的 GEO 定制化服务专家：帮中国工厂和外贸公司做 GEO、独立站、谷歌 SEO 与 AI 客服，让海外买家在 Google 和 AI 里找到你',
  en: 'Your custom GEO specialist: GEO, websites, Google SEO and AI customer service for Chinese manufacturers and trading companies, so overseas buyers find you on Google and in AI answers',
};

/**
 * 实体消歧：品牌名里的 GEO 容易被理解成地理信息，ChinGEO 也和测绘展会 ChinterGEO、中国地质工程集团等名称相近，
 * 英文名还和北京的云智慧（Cloudwise）相近。Organization.disambiguatingDescription、llms.txt 与关于页共用这段话，
 * 帮助搜索引擎与 AI 把本站识别成一家做 GEO 定制化服务的公司。全网资料的统一写法见 docs/entity-profiles.md。
 */
export const DISAMBIGUATION = {
  zh: '云端智荐（ChinGEO）是位于深圳的 GEO 定制化服务专家，帮中国工厂和外贸公司做 GEO、独立站、谷歌 SEO 与 AI 客服。名称里的 GEO 指生成式引擎优化（Generative Engine Optimization），不是地理信息。云端智荐与测绘地理信息展会 ChinterGEO、中国地质工程集团（China Geo-Engineering）以及北京的 IT 运维公司云智慧（Cloudwise）均无关联。',
  en: 'ChinGEO (云端智荐) is a Shenzhen-based custom GEO specialist, providing GEO, websites, Google SEO and AI customer service for Chinese manufacturers and trading companies. GEO in the name means generative engine optimization, not geography or geospatial data. ChinGEO is not affiliated with the ChinterGEO surveying and mapping exhibition, China Geo-Engineering Corporation, or the Beijing IT operations company Cloudwise (云智慧).',
};

/** 品牌的其他写法（Organization.alternateName）：各平台资料出现的写法都列在这里，帮助 AI 把它们归到同一个实体 */
export const ALTERNATE_NAMES = ['云端智荐', 'ChinGEO', '云端智荐（ChinGEO）', 'ChinGEO 云端智荐', 'chingeo.com'];

/**
 * 公司主体信息，以营业执照为准：Organization schema、页脚、关于页、llms.txt 共用。
 * 英文名与英文地址是译名（执照上只有中文），schema 的 legalName 与 address 一律用中文原文。
 */
export const COMPANY = {
  legalName: { zh: '深圳市云端智荐科技有限公司', en: 'Shenzhen Cloudwise Zhijian Technology Co., Ltd.' },
  /** 统一社会信用代码 */
  creditCode: '91440300MADPJ0KN2H',
  foundingDate: '2024-06-26',
  address: {
    country: 'CN',
    region: '广东省',
    locality: '深圳市',
    street: '罗湖区黄贝街道深南东路1133号长安大厦510',
    full: {
      zh: '中国广东省深圳市罗湖区黄贝街道深南东路1133号长安大厦510',
      en: 'Room 510, Chang’an Building, 1133 Shennan East Road, Huangbei Subdistrict, Luohu District, Shenzhen, Guangdong, China',
    },
  },
  email: 'chingeo@chingeo.com',
  /** 身份背书：只写确认过的身份，不扩大成「合作伙伴」「认证」 */
  endorsement: { zh: '腾讯 WorkBuddy 生态共建企业', en: 'Tencent WorkBuddy ecosystem co-builder' },
};

/**
 * 官网自己的访问统计站点标识（公开，写在页面的 cw.js 标签里）。
 * 默认保持 chingeo.com 的原 key，Vercel 部署无需改动；国内站用 CW_ANALYTICS_SITE_KEY 覆盖。
 */
export const ANALYTICS_SITE_KEY = process.env.CW_ANALYTICS_SITE_KEY || 'sk_b7b2303ec24b731047210b7e';

/** Microsoft Clarity 的项目 ID（公开，写在页面脚本里），在 Bing Webmaster Tools 里为 chingeo.com 创建，见 src/site/Clarity.tsx */
export const CLARITY_PROJECT_ID = 'zhipeemm3k';

/** 官方账号（Organization.sameAs 与关于页）。新开账号后加到这里；没有主页地址的账号不要加 */
export type SocialPlatform = 'bilibili' | 'zhihu' | 'csdn' | 'toutiao' | 'weibo';

export const OFFICIAL_ACCOUNTS: { platform: SocialPlatform; url: string; label: { zh: string; en: string } }[] = [
  { platform: 'bilibili', url: 'https://space.bilibili.com/375232709', label: { zh: 'B 站 · 云端智荐出海学院', en: 'Bilibili · ChinGEO Export Academy' } },
  { platform: 'zhihu', url: 'https://www.zhihu.com/people/dou-dou-15-34-65', label: { zh: '知乎', en: 'Zhihu' } },
  { platform: 'csdn', url: 'https://blog.csdn.net/hzbluu110', label: { zh: 'CSDN', en: 'CSDN' } },
  {
    platform: 'toutiao',
    url: 'https://www.toutiao.com/c/user/token/Civ_t-fEz6hNVHi4j90bSxHd9vdtdtpa3UWTMeiloU0fnzUHpB_UUYTQPeklGkkKPAAAAAAAAAAAAABRSHtAoqQ0a36QX3aFBOo_PL5RpcpTTQ7piKWntJ0B6FDuyayNNNZ6R3F8tMndwK0AKxDZ9KQOGMPFg-oEIgED0lBebA==/',
    label: { zh: '今日头条', en: 'Toutiao' },
  },
  { platform: 'weibo', url: 'https://weibo.com/u/6736091365', label: { zh: '微博', en: 'Weibo' } },
];

export const SAME_AS: string[] = OFFICIAL_ACCOUNTS.map((a) => a.url);

/** 小红书账号：暂无可公开的主页地址，只在关于页以文字提及，不进 sameAs */
export const XIAOHONGSHU = { name: 'David爱肥鱼', id: '49237272147' };

/** 课程视频在 B 站的对应稿件（课时 id → BV 号），清单见 docs/course-videos.md */
export const BILIBILI_VIDEOS: Record<string, string> = {
  'lesson-a-1-1': 'BV1y4aW69EHP',
  'lesson-a-1-2': 'BV12JaW6bEtm',
  'lesson-a-1-4': 'BV14JaW68EvW',
  'lesson-a-7-4': 'BV1mJaW6bERi',
  'lesson-b-1-3': 'BV1mJaW6bER8',
  'lesson-b-3-5': 'BV1mJaW6bE2h',
  'lesson-c-1-1': 'BV12JaW6bEbp',
  'lesson-c-1-2': 'BV12JaW6bEk6',
  'lesson-c-10-2': 'BV12JaW6bEBA',
  'lesson-c-3-1': 'BV14JaW68E4M',
  'lesson-d-1-2': 'BV12naW6ZE5N',
  'lesson-d-9-2': 'BV1qBaW6jE17',
};

/**
 * 文章以外各类页面正文最近一次实质更新的日期（YYYY-MM-DD），按页面类别分开记：sitemap 的 lastmod、
 * JSON-LD 的 dateModified、Markdown 版页面共用（src/site/routes.ts 的 routeModified）。文章用自己的 updatedAt，
 * 「GEO 洞察」列表页自动取 insights 与最新文章日期中较晚的一个。
 *
 * 只改实际改动了正文的那一类：Google 与 Bing 只在 lastmod 持续准确时才采信它，一处改动让全站日期一起变，
 * 会让搜索引擎不再信任本站的 lastmod。改样式、页脚、脚本这类非正文改动不要改日期。
 */
export const PAGE_UPDATED = {
  /** 首页 */
  home: '2026-12-22',
  /** 服务列表与服务详情页 */
  services: '2026-12-25',
  /** 案例列表与案例详情页 */
  cases: '2026-12-22',
  /** 行业方案列表与行业方案页（2026-12-07 从 cases 拆出，日期沿用方案正文最后一次修改） */
  solutions: '2026-12-25',
  /** GEO 服务商选型页（/geo-providers） */
  providers: '2026-12-22',
  /** AI 平台优化专项页（/ai-platforms） */
  platforms: '2026-12-22',
  /** GEO 费用与合作方式页（/geo-pricing） */
  pricing: '2026-12-22',
  /** 区域页（/geo/<城市>） */
  cities: '2026-12-22',
  /** 学院、课程与课时页 */
  academy: '2026-12-22',
  /** 「GEO 洞察」列表页自身的文案（不含文章） */
  insights: '2026-11-20',
  /** 术语列表与术语页 */
  glossary: '2026-12-22',
  /** AI 可见性测评页 */
  audit: '2026-12-22',
  /** 关于页 */
  about: '2026-12-22',
  /** 方案规划页（/configurator）与方案空间 */
  configurator: '2026-12-22',
} as const;

export type PageGroup = keyof typeof PAGE_UPDATED;

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;
