import React, { useRef } from 'react';
import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { FaqList } from '../components/FaqList';
import { useLang } from '../context/LanguageContext';
import { useSite } from '../site/SiteContext';
import type { PageData } from '../site/pageData';
import { VisibilityAudit } from './home/LazyVisibilityAudit';

/** AI 可见性测评申请页 /audit：站内唯一的测评申请表单（2026-12 首页改版后，首页只放去这里的按钮） */
export const AuditView: React.FC<{ method?: PageData['auditMethod'] }> = ({ method }) => {
  const { t, path } = useLang();
  const { openBooking, navigate } = useSite();
  const inputRef = useRef<HTMLInputElement>(null);

  const steps = [
    {
      title: t('提交申请', 'Submit an application'),
      desc: t(
        '填写官网域名或品牌名、联系人与手机号；只填品牌名时，我们联网查找官网。提交后页面不会即时出结果。',
        'Enter the website or brand, a contact name and a mobile number. If you only give a brand, we search the web for its site. Results are not shown instantly on the page.'
      ),
    },
    {
      title: t('我们完成测评', 'We run the audit'),
      desc: t(
        '以海外买家身份向 ChatGPT、Perplexity、Gemini 提 6 个不带品牌名的采购问题和 2 个带品牌名的问题，统计提及、排位与引用，同时检查官网能否被 AI 读取。',
        'We ask ChatGPT, Perplexity and Gemini 6 procurement questions without your brand name and 2 that name it, then score mentions, ranking and citations, and check whether AI can read your website.'
      ),
    },
    {
      title: t('联系并交付', 'We get in touch'),
      desc: t(
        '通常 1 个工作日内通过你留下的手机号联系，交付 PDF 报告，并说明主要发现与下一步。',
        'We usually contact you within one business day on the number you left, deliver the PDF report and explain the key findings and next steps.'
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
        eyebrow={t('免费测评', 'Free audit')}
        title={t('AI 可见性测评：AI 会向海外买家推荐你吗？', 'AI visibility audit: will AI recommend you to overseas buyers?')}
        intro={t(
          '提交官网域名或品牌名称，我们以海外买家身份向 ChatGPT、Perplexity、Gemini 提问，统计你被提及、被引用的情况，并检查官网能否被 AI 读取。测评由我们完成，通常 1 个工作日内联系你，交付 PDF 报告。',
          'Submit your website or brand name. We ask ChatGPT, Perplexity and Gemini questions as an overseas buyer would, track your mentions and citations, and check whether AI can read your website. Our team runs the audit and usually contacts you within one business day with the PDF report.'
        )}
      />

      <VisibilityAudit inputRef={inputRef} openBookingModal={openBooking} onGoToConfigurator={() => navigate('/configurator')} />

      <div className="layout-text pb-[clamp(4.5rem,2.5rem+6vw,8.75rem)]">
        <section aria-labelledby="how-title" className="pt-[clamp(4rem,2.5rem+4vw,6rem)]">
          <h2 id="how-title" className="text-title-1">
            {t('测评怎么进行', 'How the audit works')}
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
            {t('报告里会看到什么', 'What the report includes')}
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
          <h2 className="text-title-2">{t('拿到报告后，想一起定改进顺序？', 'Want to turn the report into a plan?')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-body text-label-secondary">
            {t('预约 30 分钟诊断会，我们按报告逐项讨论，会后给出书面的改进清单', 'Book a 30-minute diagnosis call. We go through the report item by item and send a written improvement list afterwards')}
          </p>
          <button type="button" onClick={openBooking} className="btn btn-primary mt-6">
            {t('预约诊断会', 'Book a diagnosis call')}
          </button>
        </section>
      </div>
    </div>
  );
};
