import React from 'react';
import { Breadcrumbs, Crumb } from './Breadcrumbs';

/**
 * 二级页面统一页头（DESIGN.md §4.1）：眉标 → H1 → 导语 → 可选的附加内容。
 * 每个页面只能有一个 H1，且只能由这里输出。
 *
 * - 默认居中（列表、资源类页面）。
 * - `aside` 传入时为专题页页头（服务、案例，DESIGN.md §4.1.1）：左对齐、加宽，左 7 右 5，右侧放案例数字或标明「示例」的示意。
 */
interface PageHeaderProps {
  /** 详情页的面包屑（首页会自动加在最前面） */
  breadcrumbs?: Crumb[];
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ breadcrumbs, eyebrow, title, intro, children, aside }) => {
  if (aside) {
    return (
      <header className="page-header layout-wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            {breadcrumbs && (
              <div className="mb-6">
                <Breadcrumbs items={breadcrumbs} align="start" />
              </div>
            )}
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            <h1 className="text-headline">{title}</h1>
            {intro && <p className="mt-5 max-w-2xl text-intro text-label-secondary">{intro}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
          <div className="lg:col-span-5">{aside}</div>
        </div>
      </header>
    );
  }
  return (
    <header className="page-header layout-text text-center">
      {breadcrumbs && (
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      )}
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="text-headline">{title}</h1>
      {intro && <p className="mx-auto mt-5 max-w-2xl text-intro text-label-secondary">{intro}</p>}
      {children && <div className="mt-8">{children}</div>}
    </header>
  );
};

/** 中文标题在冒号后断行（“外贸独立站建设：／让海外买家看得懂、信得过”），避免把“海外”这类词拆到两行；英文标题原样返回 */
export const breakAfterColon = (text: string): React.ReactNode =>
  text.includes('：')
    ? text.split(/(?<=：)/).map((part) => (
        <span key={part} className="inline-block">
          {part}
        </span>
      ))
    : text;
