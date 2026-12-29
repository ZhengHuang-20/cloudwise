/**
 * AI 可见性测评申请：客户在 /audit 提交，后台顾问手动发起测评，完成后下载 PDF 联系交付。
 * 测评任务与报告仍在 audits 表；这里只存申请、交付状态与后台备注。
 */
import { exec, query, queryOne, tx } from './db';
import { AUDIT_STALE_MS } from './auditStore';

export type AuditRequestStatus = 'pending' | 'running' | 'done' | 'failed' | 'delivered' | 'cancelled';

export const AUDIT_REQUEST_STATUSES: AuditRequestStatus[] = [
  'pending',
  'running',
  'done',
  'failed',
  'delivered',
  'cancelled',
];

/** 申请 + 对应测评任务的当前状态（列表页与详情共用） */
export interface AuditRequestRow {
  id: number;
  target_key: string;
  target: string;
  domain: string;
  brand: string;
  contact_name: string;
  contact_phone: string;
  customer_note: string;
  platforms: string;
  admin_note: string;
  status: AuditRequestStatus;
  audit_id: string | null;
  lead_id: number | null;
  created_at: Date;
  updated_at: Date;
  delivered_at: Date | null;
  audit_status: 'queued' | 'running' | 'done' | 'failed' | null;
  audit_mode: 'live' | 'sample' | 'site_only' | null;
  total_score: number | null;
  audit_error: string | null;
  report_brand: string | null;
  level: string | null;
}

/**
 * 把已结束的测评同步回申请状态，并把超过 6 分钟没有进度的任务按失败处理。
 * 由后台列表 / 发起测评 / 修改状态的接口调用，不需要数据库触发器。
 */
export async function syncAuditRequests(): Promise<void> {
  await exec(
    `UPDATE audits SET status = 'failed', error = $1, updated_at = now()
     WHERE status IN ('queued', 'running') AND updated_at < now() - make_interval(secs => $2)`,
    ['测评超时，请重新发起', Math.round(AUDIT_STALE_MS / 1000)],
  );
  await exec(
    `UPDATE audit_requests r SET status = a.status, updated_at = now()
     FROM audits a
     WHERE r.audit_id = a.id AND r.status = 'running' AND a.status IN ('done', 'failed')`,
  );
}

const SELECT = `
  SELECT r.id, r.target_key, r.target, r.domain, r.brand, r.contact_name, r.contact_phone,
         r.customer_note, r.platforms, r.admin_note, r.status, r.audit_id, r.lead_id,
         r.created_at, r.updated_at, r.delivered_at,
         a.status AS audit_status, a.mode AS audit_mode, a.total_score, a.error AS audit_error,
         a.report->'entity'->>'brand' AS report_brand, a.report->>'level' AS level
    FROM audit_requests r
    LEFT JOIN audits a ON a.id = r.audit_id`;

export async function getAuditRequest(id: number): Promise<AuditRequestRow | null> {
  return queryOne<AuditRequestRow>(`${SELECT} WHERE r.id = $1`, [id]);
}

/** 同一手机号 24 小时内对同一目标还有未交付的申请时，返回它，避免重复堆单 */
export async function findOpenAuditRequest(phone: string, targetKey: string): Promise<{ id: number } | null> {
  return queryOne<{ id: number }>(
    `SELECT id FROM audit_requests
      WHERE contact_phone = $1 AND target_key = $2
        AND status IN ('pending', 'running', 'done')
        AND created_at > now() - interval '24 hours'
      ORDER BY id DESC LIMIT 1`,
    [phone, targetKey],
  );
}

export interface AuditRequestFilters {
  /** 'open' = 待处理（pending + failed）；不传或 'all' = 全部 */
  status?: string;
  q?: string;
  page?: number;
  pageSize?: number;
}

export async function listAuditRequests({
  status = 'open',
  q = '',
  page = 1,
  pageSize = 20,
}: AuditRequestFilters): Promise<{ rows: AuditRequestRow[]; total: number; counts: Record<string, number> }> {
  await syncAuditRequests();

  const where: string[] = [];
  const args: unknown[] = [];
  if (status === 'open') {
    where.push(`r.status IN ('pending', 'failed')`);
  } else if (AUDIT_REQUEST_STATUSES.includes(status as AuditRequestStatus)) {
    args.push(status);
    where.push(`r.status = $${args.length}`);
  }
  if (q) {
    args.push(`%${q.replace(/[%_\\]/g, '\\$&')}%`);
    const p = `$${args.length}`;
    where.push(
      `(r.target ILIKE ${p} OR r.contact_name ILIKE ${p} OR r.contact_phone ILIKE ${p}
        OR r.customer_note ILIKE ${p} OR r.admin_note ILIKE ${p}
        OR COALESCE(a.report->'entity'->>'brand', '') ILIKE ${p})`,
    );
  }
  const whereSql = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';
  const total = await queryOne<{ n: number }>(
    `SELECT count(*)::int AS n FROM audit_requests r LEFT JOIN audits a ON a.id = r.audit_id ${whereSql}`,
    args,
  );
  const size = Math.min(100, Math.max(1, Number(pageSize) || 20));
  const offset = (Math.max(1, Number(page) || 1) - 1) * size;
  const rows = await query<AuditRequestRow>(
    `${SELECT} ${whereSql}
      ORDER BY CASE r.status
        WHEN 'pending' THEN 0 WHEN 'failed' THEN 1 WHEN 'running' THEN 2
        WHEN 'done' THEN 3 WHEN 'delivered' THEN 4 ELSE 5 END,
        r.created_at DESC
      LIMIT ${size} OFFSET ${offset}`,
    args,
  );

  const grouped = await query<{ status: AuditRequestStatus; n: number }>(
    `SELECT status, count(*)::int AS n FROM audit_requests GROUP BY status`,
  );
  const counts: Record<string, number> = { all: 0, open: 0, pending: 0, running: 0, done: 0, failed: 0, delivered: 0, cancelled: 0 };
  for (const row of grouped) {
    counts[row.status] = row.n;
    counts.all += row.n;
    if (row.status === 'pending' || row.status === 'failed') counts.open += row.n;
  }
  return { rows, total: total?.n ?? 0, counts };
}

/** 发起测评：把申请改成测评中并挂上任务 id；只允许待处理 / 失败 / 待交付（重新测评） */
export async function markAuditRequestRunning(id: number, auditId: string): Promise<boolean> {
  const n = await exec(
    `UPDATE audit_requests SET status = 'running', audit_id = $2, updated_at = now()
      WHERE id = $1 AND status IN ('pending', 'failed', 'done')`,
    [id, auditId],
  );
  return n > 0;
}

/** 线索详情里的「查看测评报告」用 audit_id；发起测评后把申请对应的线索接上 */
export async function linkLeadAudit(requestId: number, auditId: string): Promise<void> {
  await exec(`UPDATE leads SET audit_id = $2, updated_at = now() WHERE audit_request_id = $1`, [
    requestId,
    auditId,
  ]);
}

export async function deliverAuditRequest(id: number): Promise<boolean> {
  // 只允许交付真实探测（live）的报告；示例数据或只有官网检查的结果需要重新测评
  const n = await exec(
    `UPDATE audit_requests SET status = 'delivered', delivered_at = now(), updated_at = now()
      WHERE id = $1 AND status = 'done'
        AND audit_id IN (SELECT id FROM audits WHERE mode = 'live')`,
    [id],
  );
  return n > 0;
}

export async function cancelAuditRequest(id: number): Promise<boolean> {
  const n = await exec(
    `UPDATE audit_requests SET status = 'cancelled', updated_at = now()
      WHERE id = $1 AND status <> 'delivered'`,
    [id],
  );
  return n > 0;
}

/** 恢复为待处理（已交付后想重测也走这里）：清掉旧的测评关联，允许重新发起 */
export async function reopenAuditRequest(id: number): Promise<void> {
  await tx(async (client) => {
    await client.query(
      `UPDATE audit_requests SET status = 'pending', audit_id = NULL, delivered_at = NULL, updated_at = now() WHERE id = $1`,
      [id],
    );
    await client.query(`UPDATE leads SET audit_id = NULL, updated_at = now() WHERE audit_request_id = $1`, [id]);
  });
}

export async function setAuditRequestNote(id: number, note: string): Promise<void> {
  await exec(`UPDATE audit_requests SET admin_note = $2, updated_at = now() WHERE id = $1`, [id, note]);
}
