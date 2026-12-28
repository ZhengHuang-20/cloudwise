import React from 'react';
import Link from 'next/link';
import { useLang } from '../context/LanguageContext';
import { useSite } from '../site/SiteContext';

/**
 * 指向方案规划（/configurator）的真实链接（next/link → <a href>），保留原按钮的样式与预填参数。
 * 之前服务页的入口是 <button onClick={() => goToConfigurator(...)}>：页面只靠导航与页脚才能到方案规划，
 * 正文里没有可爬取的 href（与 seo/roast-roadmap.md 第 2 条「开始测评是 button 不是链接」同一类问题）。
 * 点击时先写入预填参数，再交给 Link 做站内跳转；中键 / 新标签打开时加载默认参数（默认就是 package-acquisition）。
 */
export const PlannerLink: React.FC<{
  prefill: Record<string, unknown>;
  className?: string;
  children: React.ReactNode;
}> = ({ prefill, className, children }) => {
  const { path } = useLang();
  const { prefillConfigurator } = useSite();
  return (
    <Link href={path('/configurator')} onClick={() => prefillConfigurator(prefill)} className={className}>
      {children}
    </Link>
  );
};
