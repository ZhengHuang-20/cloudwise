/**
 * 中英文的基础类型与取值函数。不依赖 React，服务端（metadata、JSON-LD、llms.txt）与前端都可以 import；
 * 组件里用 useLang()（src/context/LanguageContext.tsx）。
 */
export type Lang = 'zh' | 'en';

/** 双语文本：数据文件里的标题、描述等用它，避免为每个字段另起一套英文字段 */
export interface Bi {
  zh: string;
  en: string;
}

/** 在非组件代码（数据文件、工具函数）里按语言取文本 */
export const pick = (text: Bi, lang: Lang) => (lang === 'en' ? text.en : text.zh);

/** 拼接中文片段：汉字与拉丁字母、数字相邻处补一个空格（“了解 GEO 优化”“与谷歌 SEO 一起交付”） */
export const zhJoin = (...parts: string[]) =>
  parts.reduce((acc, part) => (/[A-Za-z0-9]$/.test(acc) || /^[A-Za-z0-9]/.test(part) ? `${acc} ${part}` : acc + part));
