/**
 * /api/public/audits：提交 AI 可见性测评申请（不是即时测评）。
 * 客户提交后只入库并通知销售，不发起测评、不返回报告；顾问在后台「测评申请」里手动发起，
 * 测评完成后下载 PDF 联系客户交付。真正的测评由 /api/admin/audit-requests/{id}/run 触发。
 */
import { after } from 'next/server';
import { notifyNewLead } from '../leadNotify';
import { parseAuditInput } from '../auditSite';
import type { AuditJob } from '../auditStore';
import { apiError, clientIP, clip, json, readJSON, route, str, userAgent } from '../http';
import { db, queryOne, tx } from '../db';
import { parseContact } from '../../lib/contact';
import { parseAuditPlatforms } from '../../lib/auditPlatforms';
import { AUDIT_LIMITS, findAuditBlock, recentSubmissions, recordSubmission } from '../auditGuards';
import { ANALYTICS_SITE_KEY } from '../../lib/site';
import { findOpenAuditRequest } from '../auditRequests';
import { limits } from '../ratelimit';

/** 客户备注：只给顾问参考，不参与测评问题生成 */
const CUSTOMER_NOTE_MAX = 500;

/** 测评是从哪个页面提交的（首页 # 区块或 /audit），取 Referer 的路径写进线索的来源页面 */
function sourcePageOf(req: Request): string {
  try {
    return clip(new URL(req.headers.get('referer') ?? '').pathname, 512);
  } catch {
    return '';
  }
}

export const jobJSON = (j: AuditJob) => ({
  id: j.id,
  status: j.status,
  step: j.step,
  done: j.done,
  total: j.total,
  engines: j.engines,
  log: j.log,
  error: j.error,
  report: j.report,
});

export const createAudit = route(async (req) => {
  const body = await readJSON(req);
  // 蜜罐字段，真人看不到
  if (str(body.website)) return apiError(400, 'bad_request', '请求无效');
  const input = parseAuditInput(str(body.target));
  if (!input) return apiError(400, 'bad_target', '请输入官网域名或品牌名称，例如 www.example.com 或 爱康医疗');
  const contact = parseContact(str(body.contactName), str(body.contactPhone));
  if (!contact.ok) return apiError(400, 'bad_contact', contact.message);
  if (!db()) return apiError(503, 'db_unavailable', '测评申请暂未开放，请稍后再试，或直接预约诊断会');

  const ip = clientIP(req);
  const { domain, brand } = input;
  const domainKey = domain ? domain.replace(/^www\./, '') : '';
  const targetKey = domainKey || 'brand:' + brand.toLowerCase();
  if (!(await limits.audit(ip))) return apiError(429, 'rate_limited', '提交次数过多，请一小时后再试');
  // 防滥用：管理员限制名单 + 同一手机号/IP 的 24 小时提交上限
  if (await findAuditBlock(contact.phone, ip, domainKey)) {
    return apiError(403, 'blocked', '当前无法受理新的测评申请，请预约诊断会沟通');
  }
  if ((await recentSubmissions('phone', contact.phone)) >= AUDIT_LIMITS.phonePerDay) {
    return apiError(429, 'phone_limit', `该手机号 24 小时内最多提交 ${AUDIT_LIMITS.phonePerDay} 次测评申请`);
  }
  if ((await recentSubmissions('ip', ip)) >= AUDIT_LIMITS.ipPerDay) {
    return apiError(429, 'ip_limit', '当前网络的提交次数已达上限，请明天再试，或预约诊断会');
  }
  // 记录每一次提交（包括重复提交），用于限额与后台排查滥用
  await recordSubmission(contact.phone, ip, domain || brand);

  // 同一手机号 24 小时内对同一目标还有未交付的申请时，直接返回已有申请，避免重复通知销售
  const existing = await findOpenAuditRequest(contact.phone, targetKey);
  if (existing) return json({ id: existing.id, duplicate: true });

  const target = clip(str(body.target), 255) || domain || brand;
  const customerNote = clip(str(body.note), CUSTOMER_NOTE_MAX);
  const platforms = parseAuditPlatforms(body.platforms).join('、');
  const sourcePage = sourcePageOf(req);
  const official = await queryOne<{ id: number }>(`SELECT id FROM sites WHERE site_key = $1`, [ANALYTICS_SITE_KEY]);

  let requestId = 0;
  let leadId: number | null = null;
  await tx(async (client) => {
    const request = await client.query<{ id: number }>(
      `INSERT INTO audit_requests
         (target_key, target, domain, brand, contact_name, contact_phone, customer_note, ip, source_page, platforms)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING id`,
      [targetKey, target, domain || '', brand || '', contact.name, contact.phone, customerNote, clip(ip, 64), sourcePage, platforms],
    );
    requestId = request.rows[0].id;
    // 同时进入官网的线索管理。官网站点未登记时不写入（申请照常进后台）
    if (official) {
      const lead = await client.query<{ id: number }>(
        `INSERT INTO leads
           (site_id, name, phone, message, source_page, ip, user_agent, audit_request_id, extra)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb)
         RETURNING id`,
        [
          official.id,
          contact.name,
          contact.phone,
          clip(`AI 可见性测评：${domainKey || brand}`, 2000),
          sourcePage,
          clip(ip, 64),
          clip(userAgent(req), 255),
          requestId,
          JSON.stringify({
            ...(platforms ? { 关注平台: platforms } : {}),
            ...(customerNote ? { 客户备注: customerNote } : {}),
          }),
        ],
      );
      leadId = lead.rows[0].id;
      await client.query(`UPDATE audit_requests SET lead_id = $2 WHERE id = $1`, [requestId, leadId]);
    }
  });

  // 新线索短信提醒（响应之后执行）；重复申请不重复发
  const newLeadId = leadId;
  if (newLeadId) after(() => notifyNewLead(newLeadId));
  return json({ id: requestId }, 201);
});
