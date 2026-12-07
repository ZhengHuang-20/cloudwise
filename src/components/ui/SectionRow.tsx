import React from 'react';

/**
 * 专题页（服务、案例）的一节，DESIGN.md §4.1.1：上方一条细线，左 4 列是标题（桌面端吸顶），右 8 列是内容。
 * 用来代替「居中大标题 + 一排卡片」，长页面也能一眼扫到每节讲什么。
 */
export const SectionRow: React.FC<{
  id: string;
  title: React.ReactNode;
  /** 标题下的一句话或链接，保持简短 */
  note?: React.ReactNode;
  children: React.ReactNode;
}> = ({ id, title, note, children }) => (
  <section aria-labelledby={id} className="grid scroll-mt-20 gap-6 border-t border-separator py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
    <div className="lg:col-span-4">
      <div className="lg:sticky lg:top-24">
        <h2 id={id} className="text-title-1">
          {title}
        </h2>
        {note && <div className="mt-3 text-body text-label-secondary">{note}</div>}
      </div>
    </div>
    <div className="min-w-0 lg:col-span-8">{children}</div>
  </section>
);
