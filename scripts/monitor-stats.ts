/**
 * AI 可见性监测统计：读取手工填写的监测表（long 格式，一行 = 一个问题 × 一个平台），
 * 统计各平台的提及率、推荐率，以及每个问题的提及情况，并列出被引用 URL。
 *
 *   npx tsx scripts/monitor-stats.ts
 *   npx tsx scripts/monitor-stats.ts --file=docs/research-2026-11/baseline-run-sheet-2026-11.csv
 *   npx tsx scripts/monitor-stats.ts --file=... --json
 *
 * 表格模板由 docs/research-2026-11/baseline-run-sheet-2026-11.csv 生成（24 题 × 8 平台）。
 * 只读，不写文件；用于每月复测后快速汇总，结果可贴进 GEO 月报。
 */

import { readFileSync } from 'node:fs';

const argv = process.argv.slice(2);
const arg = (name: string, fallback: string) => {
  const hit = argv.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  return hit ? (hit.includes('=') ? hit.slice(hit.indexOf('=') + 1) : 'true') : fallback;
};
const file = arg('file', 'docs/research-2026-11/baseline-run-sheet-2026-11.csv');
const asJson = argv.includes('--json');

/** 简化 CSV 解析：支持双引号包裹与转义双引号 */
const parseCsv = (text: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (ch !== '\r') {
      cell += ch;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
};

const main = () => {
  const rows = parseCsv(readFileSync(file, 'utf8'));
  if (rows.length < 2) throw new Error(`文件只有 ${rows.length} 行，无法统计`);
  const head = rows[0].map((h) => h.trim());
  const index = (name: string) => head.findIndex((h) => h.startsWith(name));
  const iPlatform = index('平台');
  const iMention = index('是否提及');
  const iRecommend = index('是否推荐');
  const iQuestion = index('问题');
  const iId = index('编号');
  const iUrl = index('引用URL');
  const iPosition = index('位置');
  if (iPlatform < 0 || iMention < 0 || iRecommend < 0 || iQuestion < 0) {
    throw new Error('表头缺少「平台 / 是否提及 / 是否推荐 / 问题」列');
  }

  const records = rows.slice(1).map((r) => ({
    id: (iId >= 0 ? r[iId] : '').trim(),
    question: (iQuestion >= 0 ? r[iQuestion] : '').trim(),
    platform: (iPlatform >= 0 ? r[iPlatform] : '').trim(),
    mention: (r[iMention] ?? '').trim(),
    recommend: (r[iRecommend] ?? '').trim(),
    position: (iPosition >= 0 ? r[iPosition] : '').trim(),
    url: (iUrl >= 0 ? r[iUrl] : '').trim(),
  }));

  const filled = records.filter((r) => r.mention !== '');
  const yes = (v: string) => /^(是|y|yes|true|1)/i.test(v);
  const byPlatform = new Map<string, { total: number; mentioned: number; recommended: number; urls: Set<string> }>();
  const byQuestion = new Map<string, { total: number; mentioned: number; recommended: number }>();

  for (const r of filled) {
    if (!r.platform) continue;
    const p = byPlatform.get(r.platform) ?? { total: 0, mentioned: 0, recommended: 0, urls: new Set<string>() };
    p.total += 1;
    if (yes(r.mention)) p.mentioned += 1;
    if (yes(r.recommend)) p.recommended += 1;
    if (r.url) p.urls.add(r.url);
    byPlatform.set(r.platform, p);

    const q = byQuestion.get(r.question) ?? { total: 0, mentioned: 0, recommended: 0 };
    q.total += 1;
    if (yes(r.mention)) q.mentioned += 1;
    if (yes(r.recommend)) q.recommended += 1;
    byQuestion.set(r.question, q);
  }

  const platforms = [...byPlatform.entries()]
    .map(([name, v]) => ({
      platform: name,
      total: v.total,
      mentioned: v.mentioned,
      recommended: v.recommended,
      mentionRate: Number(((v.mentioned / v.total) * 100).toFixed(1)),
      recommendRate: Number(((v.recommended / v.total) * 100).toFixed(1)),
      citedUrls: [...v.urls],
    }))
    .sort((a, b) => b.total - a.total);

  const questions = [...byQuestion.entries()]
    .map(([question, v]) => ({
      question,
      total: v.total,
      mentioned: v.mentioned,
      recommended: v.recommended,
      mentionRate: Number(((v.mentioned / v.total) * 100).toFixed(1)),
    }))
    .sort((a, b) => b.mentioned - a.mentioned);

  const summary = {
    file,
    filledRows: filled.length,
    emptyRows: records.length - filled.length,
    platforms,
    topQuestions: questions.filter((q) => q.mentioned > 0).slice(0, 10),
    questionsWithNoMention: questions.filter((q) => q.mentioned === 0).map((q) => q.question),
  };

  if (asJson) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  console.log(`监测表：${file}（已填 ${filled.length} 行，未填 ${summary.emptyRows} 行）`);
  if (!filled.length) {
    console.log('还没有数据：按 docs/research-2026-11/ai-monitoring-sop.md 跑一遍后，把结果填进表里再统计。');
    return;
  }
  console.log('\n各平台提及 / 推荐率：');
  for (const p of platforms) {
    console.log(`· ${p.platform}：提及 ${p.mentioned}/${p.total}（${p.mentionRate}%），推荐 ${p.recommended}/${p.total}（${p.recommendRate}%）`);
  }
  console.log('\n被提及最多的问题：');
  for (const q of summary.topQuestions) console.log(`· [${q.mentionRate}%] ${q.question}`);
  if (summary.questionsWithNoMention.length) {
    console.log('\n零提及问题：');
    for (const q of summary.questionsWithNoMention.slice(0, 12)) console.log(`· ${q}`);
  }
};

try {
  main();
} catch (e) {
  console.error(`统计失败：${String((e as Error)?.message ?? e)}`);
  process.exitCode = 1;
}
