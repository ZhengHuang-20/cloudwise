import React from 'react';
import { Check } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import type { Proof, Service } from '../data/servicesData';
import { SourceNotes } from './CaseData';

/**
 * 一组客户数据的首屏数字（带角标与一行出处）：有统计数字时取第一个（Search Console），
 * 否则取 PageSpeed Insights 单次测试的第一行。服务页与案例页的首屏共用；没有可展示的数字时返回 null。
 */
export const ProofFact: React.FC<{ proof: Proof }> = ({ proof }) => {
  const { t, tb } = useLang();

  if (proof.stats.length > 0) {
    const stat = proof.stats[0];
    return (
      <figure className="tile">
        <p className="text-caption text-label-secondary">
          {tb(stat.label)}
          <span className="cite">1</span>
        </p>
        <p className="mt-2 text-display tabular-nums">{stat.value}</p>
        <figcaption>
          <SourceNotes className="mt-6" items={[{ cite: 1, text: tb(proof.short) }]} />
        </figcaption>
      </figure>
    );
  }

  if (proof.pagespeed) {
    const row = proof.pagespeed.rows[0];
    return (
      <figure className="tile">
        <p className="text-caption text-label-secondary">
          {t(`PageSpeed ${tb(row.label)}`, `PageSpeed ${tb(row.label).toLowerCase()}`)}
          <span className="cite">1</span>
        </p>
        <dl className="mt-2 grid grid-cols-2 gap-6">
          {[
            { label: tb(proof.pagespeed.columns.mobile), value: row.mobile },
            { label: tb(proof.pagespeed.columns.desktop), value: row.desktop },
          ].map((cell) => (
            <div key={cell.label} className="flex flex-col-reverse">
              <dt className="text-caption text-label-secondary">{cell.label}</dt>
              <dd className="text-display tabular-nums">{cell.value}</dd>
            </div>
          ))}
        </dl>
        <figcaption>
          <SourceNotes className="mt-6" items={[{ cite: 1, text: tb(proof.short) }]} />
        </figcaption>
      </figure>
    );
  }

  return null;
};

/**
 * 服务页首屏右侧的一块事实（DESIGN.md §4.1.1）。只用这项服务已有的数据，按顺序取第一种：
 * 1. 案例数字（Search Console）或 PageSpeed Insights 单次测试分数，带角标与一行出处（ProofFact）；
 * 2. 付费方式（只写方式，不写金额）；
 * 3. 标明「示例」的流程（不是真实记录）。
 * 文字保持很少：首屏连同标题、导语与按钮控制在 120 字以内。
 */
export const ServiceHeroFact: React.FC<{ svc: Service }> = ({ svc }) => {
  const { t, tb } = useLang();
  const { proof, engagement, example } = svc;

  if (proof && (proof.stats.length > 0 || proof.pagespeed)) return <ProofFact proof={proof} />;

  if (engagement) {
    return (
      <figure className="tile">
        <figcaption className="text-caption text-label-secondary">{t('付费方式，任选其一', 'Payment, choose one')}</figcaption>
        <ul className="mt-4 space-y-3">
          {engagement.options.map((option) => (
            <li key={option.title.zh} className="flex items-center gap-3 text-title-2">
              <Check className="h-6 w-6 shrink-0 text-success" aria-hidden="true" />
              {tb(option.title)}
            </li>
          ))}
        </ul>
        <p className="mt-6 border-t border-separator pt-4 text-body text-label-secondary">
          {t('KPI 在合作前双方商定', 'KPIs agreed before we start')}
        </p>
      </figure>
    );
  }

  if (example) {
    return (
      <figure className="tile">
        <figcaption className="flex items-center justify-between gap-3">
          <span className="text-caption text-label-secondary">{tb(example.title)}</span>
          <span className="badge">{t('示例', 'Example')}</span>
        </figcaption>
        <ol className="mt-5 space-y-4">
          {example.steps.map((step) => (
            <li key={step.text.zh} className="flex items-baseline gap-4">
              <span className="w-14 shrink-0 text-title-3 tabular-nums">{step.time}</span>
              <span className="text-body">{tb(step.text)}</span>
            </li>
          ))}
        </ol>
      </figure>
    );
  }

  return null;
};
