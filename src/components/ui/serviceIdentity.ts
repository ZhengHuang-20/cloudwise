import { Bot, Globe, Search, Sparkles } from 'lucide-react';

/**
 * 服务与课程的固定识别（DESIGN.md §3.1）：图标与识别色全站一致，按课程字母 A–D 顺序排列。
 * 识别色只用于图标和小色点，不用于正文、按钮或大面积背景。
 */
export const SERVICE_IDENTITY = {
  site: { code: 'A', name: '外贸独立站', nameEn: 'Export website', icon: Globe, text: 'text-svc-site', dot: 'bg-svc-site' },
  seo: { code: 'B', name: '谷歌 SEO', nameEn: 'Google SEO', icon: Search, text: 'text-svc-seo', dot: 'bg-svc-seo' },
  geo: { code: 'C', name: 'GEO 优化', nameEn: 'GEO', icon: Sparkles, text: 'text-svc-geo', dot: 'bg-svc-geo' },
  chat: { code: 'D', name: 'AI 客服', nameEn: 'AI customer service', icon: Bot, text: 'text-svc-chat', dot: 'bg-svc-chat' },
} as const;

export type ServiceKey = keyof typeof SERVICE_IDENTITY;
