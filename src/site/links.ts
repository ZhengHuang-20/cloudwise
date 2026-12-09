/**
 * 前端可用的路由工具：Route 类型、数据 id ↔ URL slug、路径换算。
 * 这里不引入「GEO 洞察」文章数据，所以客户端组件从这里 import 时，文章正文不会被打进浏览器脚本。
 * 需要文章数据的部分（URL 解析、全部页面列表、更新日期、findInsight）在服务端的 routes.ts。
 */
import { SERVICES } from '../data/servicesData';
import { CASE_STUDIES, INDUSTRY_SOLUTIONS } from '../data/caseStudiesData';
import { COURSES } from '../data/coursesData';
import { GLOSSARY_TERMS, type GlossaryTerm } from '../data/glossaryData';
export { localizePath, splitLocale } from './locale';

export type Route =
  | { kind: 'home' }
  | { kind: 'services' }
  | { kind: 'service'; slug: string }
  | { kind: 'cases' }
  | { kind: 'case'; slug: string }
  | { kind: 'solutions' }
  | { kind: 'solution'; slug: string }
  | { kind: 'providers' }
  | { kind: 'platforms' }
  | { kind: 'pricing' }
  | { kind: 'city'; slug: string }
  | { kind: 'academy' }
  | { kind: 'course'; slug: string }
  | { kind: 'lesson'; course: string; slug: string }
  | { kind: 'insights' }
  | { kind: 'insight'; slug: string }
  | { kind: 'glossary' }
  | { kind: 'term'; slug: string }
  | { kind: 'audit' }
  | { kind: 'about' }
  | { kind: 'privacy' }
  | { kind: 'configurator' }
  | { kind: 'deal-room' }
  | { kind: 'login' }
  | { kind: 'console'; section?: string };

export type RouteKind = Route['kind'];

// ---------- 数据 id ↔ URL slug ----------

export const caseSlug = (id: string) => id.replace(/^case-/, '');
export const solutionSlug = (id: string) => id.replace(/^solution-/, '');
export const termSlug = (id: string) => id.replace(/^term-/, '');
export const lessonSlug = (id: string) => id.replace(/^lesson-/, '');
/** 课程地址固定（/academy/website、/academy/seo 等）；服务页 /services/website、/services/seo 与课程 A、B 一一对应 */
const COURSE_SLUGS: Record<string, string> = { A: 'website', B: 'seo', C: 'geo', D: 'ai-customer-service' };
export const courseSlug = (code: string) => COURSE_SLUGS[code] ?? code.toLowerCase();

export const findService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const findCase = (slug: string) => CASE_STUDIES.find((c) => caseSlug(c.id) === slug);
export const findSolution = (slug: string) => INDUSTRY_SOLUTIONS.find((s) => solutionSlug(s.id) === slug);
export const findCourse = (slug: string) => COURSES.find((c) => courseSlug(c.code) === slug);
export const findTerm = (slug: string) => GLOSSARY_TERMS.find((t) => termSlug(t.id) === slug);
export const findLesson = (courseSlugValue: string, slug: string) => {
  const course = findCourse(courseSlugValue);
  const lesson = course?.modules.flatMap((m) => m.lessons).find((l) => lessonSlug(l.id) === slug);
  return course && lesson ? { course, lesson } : null;
};

/** 课时 id → 课时页路径（不带语言前缀） */
export const lessonPath = (lessonId: string) => {
  for (const course of COURSES) {
    if (course.modules.some((m) => m.lessons.some((l) => l.id === lessonId))) {
      return `/academy/${courseSlug(course.code)}/${lessonSlug(lessonId)}`;
    }
  }
  return '/academy';
};

/** 后台的子页面（与 src/views/console/ConsoleContext 的 Section 对应） */
export const CONSOLE_SECTIONS = ['overview', 'leads', 'install', 'orgs', 'users', 'sites', 'requests', 'audits'] as const;

// ---------- Route → URL ----------

/** 不带语言前缀的路径，例如 /services/geo */
export function routePath(route: Route): string {
  switch (route.kind) {
    case 'home':
      return '/';
    case 'service':
      return `/services/${route.slug}`;
    case 'case':
      return `/cases/${route.slug}`;
    case 'solutions':
      return '/solutions';
    case 'solution':
      return `/solutions/${route.slug}`;
    case 'providers':
      return '/geo-providers';
    case 'platforms':
      return '/ai-platforms';
    case 'pricing':
      return '/geo-pricing';
    case 'privacy':
      return '/privacy';
    case 'city':
      return `/geo/${route.slug}`;
    case 'course':
      return `/academy/${route.slug}`;
    case 'lesson':
      return `/academy/${route.course}/${route.slug}`;
    case 'insight':
      return `/insights/${route.slug}`;
    case 'term':
      return `/glossary/${route.slug}`;
    case 'console':
      return route.section ? `/console/${route.section}` : '/console';
    default:
      return `/${route.kind}`;
  }
}

/** 后台与个人方案页不进搜索引擎 */
export const isIndexable = (route: Route) => !['deal-room', 'login', 'console'].includes(route.kind);

/** 后台只有中文 */
export const hasEnglish = (route: Route) => !['login', 'console'].includes(route.kind);

/** 课程代码对应的服务（含 extraCourseCodes）：课程页、课时页据此链回服务页 */
export const servicesForCourse = (code: string) =>
  SERVICES.filter((svc) => svc.code === code || (svc.extraCourseCodes ?? []).some((extra) => extra === code));

/**
 * 课时 id（真实格式 lesson-c-1-1，也容忍裸写 c-1-1）→ 课程字母 C；术语的 relatedLessonId 走同一条链路。
 * 认不出的 id 返回空串，宁可少一条链接也不要挂到错误的服务上。
 */
export const courseCodeForLesson = (lessonId: string) => {
  const [code] = lessonId.replace(/^lesson-/, '').split('-');
  return code && /^[a-e]$/i.test(code) ? code.toUpperCase() : '';
};

/** 课时 id → 服务（一门课只对应一项服务） */
export const serviceForLesson = (lessonId: string) => {
  const code = courseCodeForLesson(lessonId);
  return code ? servicesForCourse(code)[0] : undefined;
};

/**
 * 术语对应的服务：先按「相关课时」归到课程（课程与服务一一对应），没有相关课时的术语按分类兜底：
 * SEO/GEO 类归 GEO 服务，技术底座类归外贸独立站（与谷歌 SEO 一起交付），智能客服类归 AI 客服。
 * 术语页据此给出一条指向服务页的链接，服务页据此列出相关术语，保证每个术语页都能走到一个商业页面。
 */
const TERM_CATEGORY_SERVICE: Record<GlossaryTerm['category'], string> = {
  'SEO/GEO': 'geo',
  技术底座: 'website',
  智能客服: 'ai-customer-service',
};
export const serviceForTerm = (term: Pick<GlossaryTerm, 'relatedLessonId' | 'category'>) =>
  (term.relatedLessonId ? serviceForLesson(term.relatedLessonId) : undefined) ?? findService(TERM_CATEGORY_SERVICE[term.category]);

/** Header 高亮用：路由属于哪个导航项 */
export const navSection = (route: Route): string => {
  switch (route.kind) {
    case 'service':
      return 'services';
    case 'case':
      return 'cases';
    case 'solution':
    case 'solutions':
      return 'solutions';
    case 'course':
    case 'lesson':
      return 'academy';
    case 'insight':
      return 'insights';
    case 'term':
      return 'glossary';
    default:
      return route.kind;
  }
};
