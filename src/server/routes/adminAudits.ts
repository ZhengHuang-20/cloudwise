/** /api/admin/audits（仅管理员）：全部 AI 可见性测评项目，可查看并下载每份报告。 */
import { authed, adminOnly } from '../auth';
import { query, queryOne } from '../db';
import { apiError, json, str } from '../http';
import { auditStore, withStale } from '../auditStore';
import {
  BLOCK_KINDS,
  addAuditBlock,
  listAuditBlocks,
  normalizeBlockValue,
  recentAuditSubmissions,
  removeAuditBlock,
  type BlockKind,
} from '../auditGuards';
import { jobJSON } from './audits';
import type { AuditReport } from '../audit';
import { searchQueriesByEngine } from '../../lib/auditQueries';
import { auditPdfName, renderAuditPdf } from '../auditPdf';

const AUDIT_ID_RE = /^[0-9a-f]{32}$/;

export const listAudits = authed(adminOnly, async (req) => {
  const q = new URL(req.url).searchParams;
  const page = Math.max(1, Number(q.get('page')) || 1);
  const size = Math.min(100, Math.max(1, Number(q.get('pageSize')) || 20));
  const kw = (q.get('q') ?? '').trim().slice(0, 100);
  const where = kw ? `WHERE a.target_key ILIKE $1 OR a.report->'entity'->>'brand' ILIKE $1` : '';
  const args: unknown[] = kw ? [`%${kw.replace(/[%_\\]/g, '\\$&')}%`] : [];
  const total = await queryOne(`SELECT count(*)::int AS n FROM audits a ${where}`, args);
  const rows = await query(
    `SELECT a.id, a.target_key, a.status, a.mode, a.total_score, a.error, a.created_at, a.updated_at,
            a.report->'entity'->>'brand' AS brand, a.report->>'level' AS level,
            (SELECT l.name FROM leads l WHERE l.audit_id = a.id ORDER BY l.id DESC LIMIT 1) AS contact_name,
            (SELECT l.phone FROM leads l WHERE l.audit_id = a.id ORDER BY l.id DESC LIMIT 1) AS contact_phone
     FROM audits a ${where} ORDER BY a.created_at DESC LIMIT ${size} OFFSET ${(page - 1) * size}`,
    args,
  );
  return json({
    audits: rows.map((r) => ({
      id: r.id,
      target: r.target_key.startsWith('brand:') ? r.target_key.slice(6) : r.target_key,
      brand: r.brand ?? '',
      status: r.status,
      mode: r.mode,
      score: r.total_score,
      level: r.level ?? '',
      error: r.error,
      contactName: r.contact_name ?? '',
      contactPhone: r.contact_phone ?? '',
      createdAt: r.created_at,
    })),
    total: total?.n ?? 0,
    page,
    pageSize: size,
  });
});

export const getAdminAudit = authed(adminOnly, async (_req, _u, params) => {
  if (!AUDIT_ID_RE.test(params.id ?? '')) return apiError(404, 'not_found', '测评不存在');
  const job = await auditStore().get(params.id);
  if (!job) return apiError(404, 'not_found', '测评不存在');
  return json(jobJSON(withStale(job)));
});

const pct = (v: number) => `${Math.round(v)}%`;

function toMarkdown(r: AuditReport): string {
  const L: string[] = [];
  L.push(`# AI 可见性测评报告：${r.entity?.brand || r.target || r.domain}`, '');
  L.push(`- 目标：${r.target || r.domain || '-'}`, `- 官网：${r.domain || '未找到'}`, `- 测评时间：${r.createdAt}`);
  L.push(`- 综合得分：${r.totalScore}（${r.level}）`, `- 探测平台：${r.engine}`, `- 问题数 ${r.questions}，回答数 ${r.answers}`, '');
  L.push('## 核心指标', '');
  L.push(`- 提及率：${pct(r.metrics.mentionRate)}`, `- 引用率：${pct(r.metrics.citationRate)}`);
  L.push(`- 品牌认知：${pct(r.metrics.brandKnowledge)}`, `- 可读性：${pct(r.metrics.readability)}`, `- 平均排位：${r.metrics.avgPosition}`, '');
  if (r.engines?.length) {
    L.push('## 分平台结果', '');
    for (const e of r.engines) L.push(`- ${(e as any).name ?? (e as any).engine ?? ''}：${JSON.stringify(e)}`);
    L.push('');
  }
  if (r.shareOfVoice?.length) {
    L.push('## 声量占比', '');
    for (const s of r.shareOfVoice) L.push(`- ${s.name}${s.isSelf ? '（本品牌）' : ''}：${s.mentions} 次`);
    L.push('');
  }
  if (r.findings?.length) L.push('## 核心发现', '', ...r.findings.map((f) => `- ${f}`), '');
  if (r.recommendation) L.push('## 建议', '', r.recommendation, '');
  const byEngine = searchQueriesByEngine(r.probeLog);
  if (byEngine.length) {
    L.push('## AI 实际搜索的词', '', '平台联网检索时实际发出的搜索词，不是我们提问的原文。Perplexity 等平台不返回搜索词，没有列出不代表它没有搜索。', '');
    for (const e of byEngine) L.push(`- ${e.engine}：${e.queries.map((q) => (q.count > 1 ? `${q.text}（${q.count} 次）` : q.text)).join('；')}`);
    L.push('');
  }
  return L.join('\n');
}

export const downloadAudit = authed(adminOnly, async (req, _u, params) => {
  if (!AUDIT_ID_RE.test(params.id ?? '')) return apiError(404, 'not_found', '测评不存在');
  const job = await auditStore().get(params.id);
  if (!job?.report) return apiError(404, 'not_found', '这份测评没有可下载的报告');
  const f = new URL(req.url).searchParams.get('format');
  const format = f === 'json' ? 'json' : f === 'md' ? 'md' : 'pdf';
  const headers = (type: string, name: string) => ({
    'Content-Type': type,
    'Content-Disposition': `attachment; filename="${name}"`,
    'Cache-Control': 'no-store',
  });
  if (format === 'pdf') {
    // PDF 依赖随函数部署的中文字体（见 next.config.mjs 的 outputFileTracingIncludes）；
    // 生成失败时给管理员明确提示，并让其它格式仍然可用，不要整页 500。
    try {
      const pdf = await renderAuditPdf(job.report);
      return new Response(new Uint8Array(pdf), { headers: headers('application/pdf', auditPdfName(job.report, params.id)) });
    } catch (e) {
      console.error('audit pdf failed', e);
      return apiError(500, 'pdf_failed', 'PDF 生成失败，请改用 Markdown 或 JSON 下载；如果持续失败请联系技术同事');
    }
  }
  const name = `audit-${(job.report.domain || job.key).replace(/[^\w.-]+/g, '_').slice(0, 60)}-${params.id.slice(0, 8)}.${format}`;
  const body = format === 'json' ? JSON.stringify(job.report, null, 2) : toMarkdown(job.report);
  return new Response(body, { headers: headers(format === 'json' ? 'application/json; charset=utf-8' : 'text/markdown; charset=utf-8', name) });
});


/** 限制名单与最近提交：管理员用来看谁在滥用、并封禁手机号 / IP / 域名 */
export const getAuditGuards = authed(adminOnly, async () => {
  const [blocks, recent] = await Promise.all([listAuditBlocks(), recentAuditSubmissions()]);
  return json({ blocks, recent });
});

export const createAuditBlock = authed(adminOnly, async (req) => {
  const body = await req.json().catch(() => null);
  const kind = str(body?.kind) as BlockKind;
  if (!BLOCK_KINDS.includes(kind)) return apiError(400, 'bad_kind', '请选择要限制的类型：手机号、IP 或域名');
  const value = normalizeBlockValue(kind, str(body?.value));
  if (!value) return apiError(400, 'bad_value', '请填写要限制的手机号 / IP / 域名');
  if (kind === 'phone' && !/^1\d{10}$/.test(value)) return apiError(400, 'bad_value', '手机号需要是 11 位大陆号码');
  if (kind === 'domain' && !value.includes('.')) return apiError(400, 'bad_value', '域名格式不正确，例如 example.com');
  if (kind === 'ip' && value.length > 60) return apiError(400, 'bad_value', 'IP 格式不正确');
  const block = await addAuditBlock(kind, value, str(body?.reason));
  return json({ block }, 201);
});

export const deleteAuditBlock = authed(adminOnly, async (_req, _u, params) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) return apiError(400, 'bad_request', '参数不正确');
  const ok = await removeAuditBlock(id);
  if (!ok) return apiError(404, 'not_found', '记录不存在');
  return json({ ok: true });
});
