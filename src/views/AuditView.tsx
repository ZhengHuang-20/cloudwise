import React, { useRef } from 'react';
import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { FaqList } from '../components/FaqList';
import { useLang } from '../context/LanguageContext';
import { useSite } from '../site/SiteContext';
import type { PageData } from '../site/pageData';
import { VisibilityAudit } from './home/LazyVisibilityAudit';

/** AI 可见性检测独立页 /audit（首页的 #audit 区块是同一个组件） */
export const AuditView: React.FC<{ method?: PageData['auditMethod'] }> = ({ method }) => {
  const { t, path } = useLang();
  const { openBooking, navigate } = useSite();
  const inputRef = useRef<HTMLInputElement>(null);

  const steps = [
    {
      title: t('检查官网', 'Check the website'),
      desc: t(
        'AI 爬虫能否访问、不执行 JavaScript 时有没有正文、有没有结构化数据、sitemap 与 llms.txt。',
        'Whether AI crawlers can access it, whether there is body text without JavaScript, and whether there is structured data, a sitemap and llms.txt.'
      ),
    },
    {
      title: t('以买家身份提问', 'Ask as a buyer'),
      desc: t(
        '向 ChatGPT、Perplexity、Gemini 提 6 个不带品牌名的采购问题和 2 个带品牌名的问题，每题问 2 次。',
        'Ask ChatGPT, Perplexity and Gemini 6 purchasing questions without your brand name and 2 that name it, twice each.'
      ),
    },
    {
      title: t('按固定公式计分', 'Score with fixed formulas'),
      desc: t(
        '统计提及率、引用率与品牌认知，与官网可读性按 7:3 合成总分，并列出被推荐最多的竞品。',
        'Mention rate, citation rate and brand knowledge are combined 7:3 with site readability into a total score, alongside the most-recommended competitors.'
      ),
    },
  ];

  const reportItems = [
    t(
      '官网可读性：AI 爬虫能不能访问、不执行 JavaScript 时有没有正文、有没有结构化数据、sitemap 与 llms.txt。',
      'Site readability: whether AI crawlers can access the site, whether there is body text without JavaScript, and whether structured data, a sitemap and llms.txt exist.'
    ),
    t(
      '各平台原始回答：以买家身份提问的问题清单，以及 ChatGPT、Perplexity、Gemini 返回的原文。',
      'Raw answers per platform: the buyer question list and the original answers returned by ChatGPT, Perplexity and Gemini.'
    ),
    t(
      '提及与引用：品牌被提到的次数、被引用的网页，以及是否进入推荐名单。',
      'Mentions and citations: how often the brand is mentioned, which pages are cited, and whether it makes the shortlist.'
    ),
    t(
      '竞品对比：同一组问题里被推荐最多的品牌，作为参照。',
      'Competitor comparison: the brands most often recommended for the same questions, as a reference.'
    ),
    t(
      '下一步清单：按优先级排列的改进建议，包括哪些可以自己做。',
      'Next steps: prioritised improvements, including what you can do without an agency.'
    ),
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t('免费工具', 'Free tool')}
        title={t('AI 可见性检测：AI 会向海外买家推荐你吗？', 'AI visibility check: will AI recommend you to overseas buyers?')}
        intro={t(
          '免费 AI 可见性检测：输入官网或品牌名，几分钟内看到 ChatGPT、Perplexity、Gemini 是否提到你、引用了哪些网页，以及官网能否被 AI 读取；结果也可以作为后续 AI 搜索可见性监测的基线。',
          'Free AI visibility check: enter your website or brand name and, within minutes, see whether ChatGPT, Perplexity and Gemini mention you, which pages they cite, and whether AI can read your website. The result also works as a baseline for ongoing AI search visibility monitoring.'
        )}
      />

      <VisibilityAudit inputRef={inputRef} openBookingModal={openBooking} onGoToConfigurator={() => navigate('/configurator')} />

      <div className="layout-text pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <section aria-labelledby="how-title" className="pt-[clamp(4rem,2.5rem+4vw,6rem)]">
          <h2 id="how-title" className="text-title-1">
            {t('AI 可见性检测怎么做', 'How the AI visibility check works')}
          </h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="card">
                <span className="text-caption tabular-nums text-label-secondary">0{i + 1}</span>
                <h3 className="mt-2 text-title-3">{step.title}</h3>
                <p className="mt-2 text-body text-label-secondary">{step.desc}</p>
              </li>
            ))}
          </ol>
          {method && (
            <Link href={path(`/insights/${method.slug}`)} className="link mt-6 text-body">
              {t('完整的测评方法、评分口径与局限', 'The full method, scoring and limits')}
              <ChevronRight />
            </Link>
          )}
        </section>

        <section aria-labelledby="report-title" className="mt-16">
          <h2 id="report-title" className="text-title-2">
            {t('检测报告里会看到什么', 'What the report includes')}
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {reportItems.map((item) => (
              <li key={item} className="flex gap-3 text-body">
                <Check className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-caption text-label-secondary">
            {t(
              '样本有限：AI 回答有随机性，单次检测不能代表长期结果；我们也不承诺排名或「保证 AI 推荐」。',
              'Sample size is limited: AI answers vary, so one check is not a long-term result, and we do not promise rankings or guaranteed recommendations.'
            )}
          </p>
        </section>

        {method && <FaqList items={method.faqs} className="mt-16" />}

        <section className="tile mt-16 text-center">
          <h2 className="text-title-2">{t('想要人工解读？', 'Want a human read-through?')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-body text-label-secondary">
            {t('预约 30 分钟诊断会，会后给出书面的改进清单', 'Book a 30-minute diagnosis call and receive a written improvement list afterwards')}
          </p>
          <button type="button" onClick={openBooking} className="btn btn-primary mt-6">
            {t('预约诊断会', 'Book a diagnosis call')}
          </button>
        </section>
      </div>
    </div>
  );
};
