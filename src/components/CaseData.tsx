import React from 'react';
import type { Lang } from '../lib/i18n';

/**
 * 案例数据的三件套（DESIGN.md §3.14 引用角标）：带角标的数字、里程碑时间线、底部来源。
 * 首页、服务页、案例页共用。数字只来自 docs/fact-check.md 里已核实的客户数据；
 * 每个角标都要在同一块内容底部的 SourceNotes 里有对应编号。
 */

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** ISO 日期 → “9 月 17 日” / “17 Sep”。不用 Intl，避免服务端与浏览器的区域设置不同导致水合不一致 */
export const shortDate = (iso: string, lang: Lang) => {
  const [, month, day] = iso.split('-').map(Number);
  return lang === 'zh' ? `${month} 月 ${day} 日` : `${day} ${MONTHS_EN[month - 1]}`;
};

export const CiteStats: React.FC<{
  items: { value: string; label: string; cite: number }[];
  /** 桌面端列数；窄屏 4 列时改为 2 列 */
  columns?: 2 | 3 | 4;
}> = ({ items, columns = 3 }) => {
  const grid = columns === 4 ? 'grid-cols-2 sm:grid-cols-4' : columns === 2 ? 'grid-cols-2' : 'grid-cols-3';
  return (
    <dl className={`grid gap-x-6 gap-y-6 ${grid}`}>
      {items.map((stat) => (
        <div key={stat.label} className="flex flex-col">
          <dt className="text-caption text-label-secondary">
            {stat.label}
            <span className="cite">{stat.cite}</span>
          </dt>
          {/* 标签在窄屏会折行，数字统一贴底对齐 */}
          <dd className="mt-auto pt-1 text-title-1 tabular-nums sm:text-headline">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export const Milestones: React.FC<{
  title: string;
  cite: number;
  items: { value: string; date: string; label: string }[];
}> = ({ title, cite, items }) => (
  <>
    <p className="text-caption text-label-secondary">
      {title}
      <span className="cite">{cite}</span>
    </p>
    <ol className="mt-3 grid grid-cols-4 border-t border-separator">
      {items.map((m) => (
        <li key={m.date} className="relative pt-4">
          <span className="absolute -top-1 left-0 h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
          <span className="block text-title-3 tabular-nums">{m.value}</span>
          <time dateTime={m.date} className="block text-caption text-label-secondary">
            {m.label}
          </time>
        </li>
      ))}
    </ol>
  </>
);

export const SourceNotes: React.FC<{ items: { cite: number; text: React.ReactNode }[]; className?: string }> = ({
  items,
  className = '',
}) => (
  <ol className={`space-y-2 border-t border-separator pt-4 text-caption text-label-secondary ${className}`}>
    {items.map((item) => (
      <li key={item.cite} className="flex gap-2">
        <span className="cite shrink-0">{item.cite}</span>
        <span>{item.text}</span>
      </li>
    ))}
  </ol>
);
