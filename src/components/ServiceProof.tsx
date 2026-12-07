import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import type { Proof } from '../data/servicesData';
import { CiteStats, Milestones, SourceNotes, shortDate } from './CaseData';

/**
 * 服务页与案例页里的案例数据：数字来自客户后台截图（docs/fact-check.md 已核实），带引用角标，
 * 口径说明、截图与来源放在同一块里。外层用 SectionRow 时，这里的标题是 h3。
 * 案例页自己已经交代了背景，并且截图的公开展示还没有得到客户确认，所以在案例页关掉导语、截图与「完整案例」链接。
 */
export const ServiceProof: React.FC<{ proof: Proof; showImages?: boolean; showIntro?: boolean; showCaseLink?: boolean }> = ({
  proof,
  showImages = true,
  showIntro = true,
  showCaseLink = true,
}) => {
  const { t, tb, lang, path } = useLang();
  const columns = proof.stats.length >= 4 ? 4 : proof.stats.length === 2 ? 2 : 3;

  return (
    <div>
      <h3 className="text-title-2">{tb(proof.title)}</h3>
      {showIntro && <p className="mt-3 text-body text-label-secondary">{tb(proof.intro)}</p>}
      <p className={`${showIntro ? 'mt-2' : 'mt-3'} text-caption text-label-secondary`}>{tb(proof.period)}</p>

      {proof.stats.length > 0 && (
        <div className="mt-8">
          <CiteStats columns={columns} items={proof.stats.map((s) => ({ value: s.value, label: tb(s.label), cite: 1 }))} />
        </div>
      )}

      {proof.milestonesTitle && proof.milestones && (
        <div className="mt-10">
          <Milestones
            title={tb(proof.milestonesTitle)}
            cite={1}
            items={proof.milestones.map((m) => ({ value: m.value, date: m.date, label: shortDate(m.date, lang) }))}
          />
        </div>
      )}

      {proof.pagespeed && (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-left text-body">
            <caption className="pb-3 text-left text-caption text-label-secondary">
              {tb(proof.pagespeed.title)}
              <span className="cite">1</span>
            </caption>
            <thead>
              <tr className="text-caption text-label-secondary">
                <th scope="col" className="py-2 pr-4 font-normal">
                  <span className="sr-only">{t('项目', 'Item')}</span>
                </th>
                <th scope="col" className="px-4 py-2 font-normal">{tb(proof.pagespeed.columns.mobile)}</th>
                <th scope="col" className="px-4 py-2 font-normal">{tb(proof.pagespeed.columns.desktop)}</th>
              </tr>
            </thead>
            <tbody>
              {proof.pagespeed.rows.map((row) => (
                <tr key={row.label.zh} className="border-t border-separator">
                  <th scope="row" className="py-3 pr-4 font-normal">{tb(row.label)}</th>
                  <td className="px-4 py-3 text-title-3 tabular-nums">{row.mobile}</td>
                  <td className="px-4 py-3 text-title-3 tabular-nums">{row.desktop}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-caption text-label-secondary">{tb(proof.pagespeed.note)}</p>
        </div>
      )}

      <ul className="mt-8 space-y-3 text-body text-label-secondary">
        {proof.notes.map((note) => (
          <li key={note.zh}>{tb(note)}</li>
        ))}
      </ul>

      {showImages && proof.images && (
        <div className="mt-8 grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          {proof.images.map((img) => (
            <a key={img.src} href={img.src} target="_blank" rel="noopener" className="block overflow-hidden rounded-card border border-hairline">
              <img src={img.src} width={img.width} height={img.height} alt={tb(img.alt)} loading="lazy" className="h-auto w-full" />
            </a>
          ))}
        </div>
      )}

      <SourceNotes className="mt-8" items={[{ cite: 1, text: tb(proof.source) }]} />

      {showCaseLink && (
        <Link href={path(proof.caseHref)} className="link mt-6 text-body">
          {t('查看爱康医疗完整案例', 'Read the full Aikang Medical case')}
          <ChevronRight />
        </Link>
      )}
    </div>
  );
};
