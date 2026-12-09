/**
 * 页面上与结构化数据里共用的短名称。面包屑（src/components/ui/Breadcrumbs）显示的文字和
 * BreadcrumbList（src/site/schema.ts）必须一致，两边都从这里取，避免一边改了另一边没跟上。
 * 不依赖 React 与数据文件，前后端都可以 import。
 */

/** 客户名形如「爱康医疗 (AK Medical)」：拆成主名与括号里的别名 */
export const splitName = (name: string) => {
  const match = name.match(/^(.*?)\s*\((.*)\)$/);
  return match ? { primary: match[1], secondary: match[2] } : { primary: name, secondary: '' };
};

/** 课程标题形如「独立站建站——一个网站，同时写给买家、Google 和 AI」：拆成短名与副标题 */
export const splitTitle = (title: string) => {
  const [short, tagline] = title.split('——');
  return { short, tagline: tagline || short };
};
