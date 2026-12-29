/**
 * /api/admin/audit-requests（仅管理员）：AI 可见性测评申请、发起测评与交付管理。
 * 客户在 /audit 提交申请；顾问在这里点「开始测评」，再用 /api/admin/audits/{id}/download 下载 PDF 交付。
 */
import { after } from 'next/server';
import { authed, adminOnly, randomHex } from '../auth';
import { auditProbeCount, runAudit } from '../audit';
import { auditStore } from '../auditStore';
import {
  cancelAuditRequest,
  deliverAuditRequest,
  getAuditRequest,
  linkLeadAudit,
  listAuditRequests,
  markAuditRequestRunning,
  reopenAuditRequest,
  setAuditRequestNote,
  syncAuditRequests,
  type AuditRequestRow,
} from '../auditRequests';
import { parseAuditInput } from '../auditSite';
import { config } from '../config';
import { apiError, clip, json, pathID, readJSON, str } from '../http';
import { activeEngines } from '../engines';
import { hit } from '../ratelimit';

const requestJSON = (r: AuditRequestRow) => ({
  id: r.id,
  target: r.target,
  targetKey: r.target_key,
  domain: r.domain,
  brand: r.brand,
  contactName: r.contact_name,
  contactPhone: r.contact_phone,
  customerNote: r.customer_note,
  platforms: r.platforms,
  adminNote: r.admin_note,
  status: r.status,
  auditId: r.audit_id,
  leadId: r.lead_id,
  auditStatus: r.audit_status,
  auditMode: r.audit_mode,
  score: r.total_score,
  level: r.level ?? '',
  auditError: r.audit_error ?? '',
  reportBrand: r.report_brand ?? '',
  createdAt: r.created_at,
  updatedAt: r.updated_at,
  deliveredAt: r.delivered_at,
});

export const listAuditRequestsAdmin = authed(adminOnly, async (req) => {
  const sp = new URL(req.url).searchParams;
  const status = (sp.get('status') ?? 'open').slice(0, 16);
  const page = Math.max(1, Number(sp.get('page')) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(sp.get('pageSize')) || 20));
  const q = clip(sp.get('q') ?? '', 100);
  const result = await listAuditRequests({ status, q, page, pageSize });
  return json({
    requests: result.rows.map(requestJSON),
    total: result.total,
    page,
    pageSize,
    counts: result.counts,
  });
});

/** 发起测评：创建（或复用同目标的进行中任务），把申请改成测评中，并在响应后执行测评 */
export const runAuditRequest = authed(adminOnly, async (_req, _u, params) => {
  const id = pathID(params.id);
  if (!id) return apiError(404, 'not_found', '申请不存在');
  await syncAuditRequests();
  const request = await getAuditRequest(id);
  if (!request) return apiError(404, 'not_found', '申请不存在');
  if (request.status === 'delivered') {
    return apiError(409, 'delivered', '这份申请已标记为已交付；如需重新测评，请先恢复为待处理');
  }
  if (request.status === 'running') return apiError(409, 'running', '测评正在进行中');
  if (request.status === 'cancelled') {
    return apiError(409, 'cancelled', '这份申请已取消，请先恢复为待处理');
  }

  const input = request.domain
    ? { domain: request.domain }
    : request.brand
      ? { brand: request.brand }
      : parseAuditInput(request.target);
  if (!input) return apiError(400, 'bad_target', '申请中的测评对象无效');

  const engines = activeEngines();
  if (engines.length === 0) {
    return apiError(503, 'no_engines', '未配置 AI 探测平台（OPENAI / PERPLEXITY / GEMINI），无法发起测评');
  }
  const day = new Date().toISOString().slice(0, 10);
  if ((await hit(`audit_budget:${day}`, 86_400, auditProbeCount(engines.length))) > config().auditDailyLimit) {
    return apiError(429, 'budget_exhausted', '今日测评额度已用完，请明天再试，或调整 GEMINI_AUDIT_DAILY_LIMIT');
  }

  const auditId = randomHex(16);
  const res = await auditStore().create(auditId, request.target_key);
  if (!(await markAuditRequestRunning(id, res.id))) {
    return apiError(409, 'not_runnable', '这份申请当前不能发起测评，请刷新后重试');
  }
  await linkLeadAudit(id, res.id);

  // 同一目标已有进行中的任务时直接复用它，不重复调用模型
  if (res.created) {
    const domain: string = input.domain ?? '';
    const brand: string = input.brand ?? '';
    after(() => runAudit(res.id, domain, brand, engines));
  }
  return json({ id: res.id, created: res.created, engines: engines.map((e) => e.name) }, 202);
});

/** 更新交付状态与内部备注：only pending / delivered / cancelled 三个可手动设置的状态 */
export const updateAuditRequest = authed(adminOnly, async (req, _u, params) => {
  const id = pathID(params.id);
  if (!id) return apiError(404, 'not_found', '申请不存在');
  await syncAuditRequests();
  const request = await getAuditRequest(id);
  if (!request) return apiError(404, 'not_found', '申请不存在');

  const body = await readJSON(req);
  const status = str(body.status);
  const hasNote = body.adminNote !== undefined;
  if (!status && !hasNote) return apiError(400, 'bad_request', '请提供要更新的状态或备注');

  if (status && !['pending', 'delivered', 'cancelled'].includes(status)) {
    return apiError(400, 'bad_status', '状态只能是待处理、已交付或已取消');
  }
  if (hasNote) await setAuditRequestNote(id, clip(str(body.adminNote), 2000));

  if (status) {
    if (status === 'delivered') {
      if (!(await deliverAuditRequest(id))) {
        return apiError(409, 'not_deliverable', '只有真实探测完成（live）的申请才能标记为已交付；示例数据或仅官网结果请重新测评');
      }
    } else if (status === 'cancelled') {
      if (request.status === 'running') return apiError(409, 'running', '测评进行中，完成后再取消');
      if (!(await cancelAuditRequest(id))) return apiError(409, 'not_cancellable', '已交付的申请不能取消');
    } else {
      if (request.status === 'running') return apiError(409, 'running', '测评进行中，完成后再恢复为待处理');
      await reopenAuditRequest(id);
    }
  }
  const updated = await getAuditRequest(id);
  if (!updated) return apiError(404, 'not_found', '申请不存在');
  return json({ request: requestJSON(updated) });
});
