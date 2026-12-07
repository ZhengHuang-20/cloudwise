import { COURSE_COUNT_CN, COURSE_COUNT_EN } from '../lib/features';
import type { Bi } from '../lib/i18n';
import type { ServiceKey } from './ui/serviceIdentity';

/**
 * 全站导航的唯一数据源：Header、Footer 都从这里取。页面地址与路由表见 src/site/links.ts。
 *
 * 2026-12 改版（docs/site-redesign-plan-2026-12.md 第 3 节）：
 * - 顶部：服务 ▾ · 案例 · 行业方案 · 资源 ▾ · 关于，右侧只有一个按钮「免费测评」（NAV_BAR、NAV_CTA）；
 * - 页脚 4 列：服务 | 资源 | 公司 | 联系我们（FOOTER_COLUMNS），ICP 备案号配置后显示在底部一行。
 * 每个地址在页脚只出现一次，锚文本与导航一致，避免同一页面挂两个不同的锚文本。
 */
export type TabId =
  | 'home'
  | 'services'
  | 'cases'
  | 'solutions'
  | 'providers'
  | 'platforms'
  | 'pricing'
  | 'city'
  | 'academy'
  | 'insights'
  | 'glossary'
  | 'audit'
  | 'about'
  | 'privacy'
  | 'configurator'
  | 'deal-room'
  | 'login'
  | 'console';

export interface NavItem {
  id: TabId;
  /** 不带语言前缀的地址，用 useLang().path() 加前缀 */
  href: string;
  /** 导航栏短标签：2–5 个字 */
  label: Bi;
  /** 下拉菜单、页脚与移动端菜单中的名称 */
  fullLabel: Bi;
  /** 下拉菜单与移动端菜单里的一句话说明 */
  desc: Bi;
  /** 服务项：用 SERVICE_IDENTITY 的图标 */
  service?: ServiceKey;
  /** 只在地址完全相同时算当前页（如 /services，不包括 /services/geo） */
  exact?: boolean;
}

/** 顶部导航的下拉菜单 */
export interface NavMenu {
  id: 'services' | 'resources';
  label: Bi;
  items: NavItem[];
  /** 面板底部的补充链接 */
  extra: NavItem[];
}

const ITEM = {
  geo: {
    id: 'services',
    href: '/services/geo',
    label: { zh: 'GEO 优化', en: 'GEO' },
    fullLabel: { zh: 'GEO 优化', en: 'GEO' },
    desc: { zh: '让 ChatGPT 等 AI 引用并推荐你，含社媒运营', en: 'Get cited and recommended by ChatGPT and other AI, social media included' },
    service: 'geo',
  },
  website: {
    id: 'services',
    href: '/services/website',
    label: { zh: '外贸独立站', en: 'Export website' },
    fullLabel: { zh: '外贸独立站', en: 'Export website' },
    desc: { zh: '采购、技术、合规三类读者都读得懂的 B2B 官网', en: 'A B2B website procurement, engineering and compliance readers can all use' },
    service: 'site',
  },
  seo: {
    id: 'services',
    href: '/services/seo',
    label: { zh: '谷歌 SEO', en: 'Google SEO' },
    fullLabel: { zh: '谷歌 SEO', en: 'Google SEO' },
    desc: { zh: '一词一页做关键词，让买家在 Google 搜到你', en: 'One page per keyword, so buyers find you on Google' },
    service: 'seo',
  },
  chat: {
    id: 'services',
    href: '/services/ai-customer-service',
    label: { zh: 'AI 客服', en: 'AI customer service' },
    fullLabel: { zh: 'AI 客服', en: 'AI customer service' },
    desc: { zh: '多语种接待海外询盘，线索同步到 CRM', en: 'Multilingual replies to overseas enquiries, with leads synced to your CRM' },
    service: 'chat',
  },
  services: {
    id: 'services',
    href: '/services',
    label: { zh: '全部服务', en: 'All services' },
    fullLabel: { zh: '全部服务', en: 'All services' },
    desc: { zh: '四项服务怎么组合', en: 'How the four services fit together' },
    exact: true,
  },
  pricing: {
    id: 'pricing',
    href: '/geo-pricing',
    label: { zh: '费用', en: 'Cost' },
    fullLabel: { zh: 'GEO 费用与合作方式', en: 'GEO cost and how we work' },
    desc: { zh: '费用由什么决定，两种付费方式', en: 'What drives cost, and the two ways to pay' },
  },
  configurator: {
    id: 'configurator',
    href: '/configurator',
    label: { zh: '规划', en: 'Plan' },
    fullLabel: { zh: '方案规划', en: 'Project planner' },
    desc: { zh: '组合服务，查看周期与交付物', en: 'Combine services, review timelines and deliverables' },
  },
  audit: {
    id: 'audit',
    href: '/audit',
    label: { zh: '免费测评', en: 'Free audit' },
    fullLabel: { zh: 'AI 可见性测评', en: 'AI visibility audit' },
    desc: { zh: '免费查看 ChatGPT、Perplexity、Gemini 是否推荐你', en: 'Free check: do ChatGPT, Perplexity and Gemini recommend you' },
  },
  city: {
    id: 'city',
    href: '/geo/shenzhen',
    label: { zh: '深圳', en: 'Shenzhen' },
    fullLabel: { zh: '深圳 GEO 优化', en: 'GEO in Shenzhen' },
    desc: { zh: '总部在深圳，服务珠三角制造企业', en: 'Headquartered in Shenzhen, serving Pearl River Delta manufacturers' },
  },
  cases: {
    id: 'cases',
    href: '/cases',
    label: { zh: '案例', en: 'Cases' },
    fullLabel: { zh: '标杆案例', en: 'Case studies' },
    desc: { zh: '爱康医疗、泰宁科创实战拆解', en: 'Field breakdowns from Aikang Medical and Taining Tech' },
  },
  solutions: {
    id: 'solutions',
    href: '/solutions',
    label: { zh: '行业方案', en: 'Industries' },
    fullLabel: { zh: '行业方案', en: 'Industry plans' },
    desc: { zh: '8 个行业的获客方案', en: 'Plans for eight industries' },
  },
  insights: {
    id: 'insights',
    href: '/insights',
    label: { zh: '洞察', en: 'Insights' },
    fullLabel: { zh: 'GEO 洞察', en: 'GEO insights' },
    desc: { zh: '外贸 SEO 与 GEO 的方法和实操文章', en: 'Methods and practical guides for export SEO and GEO' },
  },
  academy: {
    id: 'academy',
    href: '/academy',
    label: { zh: '学院', en: 'Academy' },
    fullLabel: { zh: '出海学院', en: 'Export Academy' },
    desc: { zh: `${COURSE_COUNT_CN}门课程，按角色学习`, en: `${COURSE_COUNT_EN} courses, learn by role` },
  },
  glossary: {
    id: 'glossary',
    href: '/glossary',
    label: { zh: '术语', en: 'Glossary' },
    fullLabel: { zh: '术语百科', en: 'Glossary' },
    desc: { zh: '一问一答讲清 SEO、GEO 与 AI 搜索概念', en: 'SEO, GEO and AI search concepts, one question at a time' },
  },
  platforms: {
    id: 'platforms',
    href: '/ai-platforms',
    label: { zh: '平台', en: 'Platforms' },
    fullLabel: { zh: 'AI 平台优化', en: 'AI platform optimization' },
    desc: { zh: 'ChatGPT、Perplexity、Gemini 与 AI 概览', en: 'ChatGPT, Perplexity, Gemini and AI Overviews' },
  },
  providers: {
    id: 'providers',
    href: '/geo-providers',
    label: { zh: '选型', en: 'How to choose' },
    fullLabel: { zh: 'GEO 服务商怎么选', en: 'How to choose a GEO agency' },
    desc: { zh: '6 条可核验的判断标准', en: 'Six checkable criteria' },
  },
  about: {
    id: 'about',
    href: '/about',
    label: { zh: '关于', en: 'About' },
    fullLabel: { zh: '关于我们', en: 'About us' },
    desc: { zh: '公司主体、团队与联系方式', en: 'Company, team and contacts' },
  },
  privacy: {
    id: 'privacy',
    href: '/privacy',
    label: { zh: '隐私', en: 'Privacy' },
    fullLabel: { zh: '隐私政策', en: 'Privacy policy' },
    desc: { zh: '我们收集什么、怎么使用', en: 'What we collect and how we use it' },
  },
} satisfies Record<string, NavItem>;

/** 四项服务（顺序与首页、服务总览一致） */
export const NAV_SERVICES: NavItem[] = [ITEM.geo, ITEM.website, ITEM.seo, ITEM.chat];

const MENU_SERVICES: NavMenu = {
  id: 'services',
  label: { zh: '服务', en: 'Services' },
  items: NAV_SERVICES,
  extra: [ITEM.services, ITEM.pricing, ITEM.configurator],
};

const MENU_RESOURCES: NavMenu = {
  id: 'resources',
  label: { zh: '资源', en: 'Resources' },
  items: [ITEM.insights, ITEM.academy, ITEM.glossary, ITEM.platforms, ITEM.providers],
  extra: [],
};

/** 顶部导航：两个下拉菜单与三个直达链接，按显示顺序排列 */
export const NAV_BAR: (NavItem | NavMenu)[] = [MENU_SERVICES, ITEM.cases, ITEM.solutions, MENU_RESOURCES, ITEM.about];

export const isNavMenu = (entry: NavItem | NavMenu): entry is NavMenu => 'items' in entry;

/** 导航栏最右侧唯一的按钮 */
export const NAV_CTA = ITEM.audit;

/** 页脚 4 列中的前 3 列（第 4 列是联系人，来自 contactsData.ts） */
export const FOOTER_COLUMNS: { title: Bi; items: NavItem[] }[] = [
  { title: { zh: '服务', en: 'Services' }, items: [...NAV_SERVICES, ITEM.city, ITEM.pricing, ITEM.audit] },
  { title: { zh: '资源', en: 'Resources' }, items: [...MENU_RESOURCES.items, ITEM.configurator] },
  { title: { zh: '公司', en: 'Company' }, items: [ITEM.about, ITEM.cases, ITEM.solutions, ITEM.privacy] },
];

/** 当前路径（不带 /en 前缀）是否属于某个导航项 */
export const isCurrent = (item: NavItem, pathname: string) =>
  pathname === item.href || (!item.exact && pathname.startsWith(`${item.href}/`));
