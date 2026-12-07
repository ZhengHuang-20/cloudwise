import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { MarkdownInline } from './Markdown';

/**
 * 常见问题。默认问答全部直接展示（不折叠），方便读者扫读，也方便搜索引擎与 AI 摘录；
 * collapsible 时用原生 <details> 折叠（首页与服务页用，答案仍在 HTML 里）。答案支持行内 Markdown（加粗、链接）。
 * 结构化数据由服务端页面输出（去掉 Markdown 标记）。
 */
export const FaqList: React.FC<{ items: { q: string; a: string }[]; className?: string; collapsible?: boolean; hideTitle?: boolean }> = ({
  items,
  className = '',
  collapsible = false,
  hideTitle = false,
}) => {
  const { t } = useLang();
  if (items.length === 0) return null;
  // hideTitle：标题由页面自己放（例如首页的左右分栏），这里只输出问答列表
  const Wrapper = hideTitle ? 'div' : 'section';
  return (
    <Wrapper aria-labelledby={hideTitle ? undefined : 'faq-title'} className={className}>
      {!hideTitle && (
        <h2 id="faq-title" className="text-title-2">
          {t('常见问题', 'Frequently asked questions')}
        </h2>
      )}
      {collapsible ? (
        <div className={`divide-y divide-separator border-y border-separator ${hideTitle ? '' : 'mt-6'}`}>
          {items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-title-3 [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-label-secondary transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="-mt-1 pb-5 text-body text-label-secondary">
                <MarkdownInline text={item.a} />
              </p>
            </details>
          ))}
        </div>
      ) : (
        <dl className="mt-6 divide-y divide-separator border-t border-separator">
          {items.map((item) => (
            <div key={item.q} className="py-5">
              <dt className="text-title-3">{item.q}</dt>
              <dd className="mt-2 text-body text-label-secondary">
                <MarkdownInline text={item.a} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </Wrapper>
  );
};
