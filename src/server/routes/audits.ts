/**
 * /api/public/audits：AI 可见性测评（首页）。POST 创建异步任务，GET 轮询进度与报告。
 * 测评必须填写联系人姓名与手机号，每次提交都写入 audit_contacts 与官网的线索（leads），因此依赖数据库。
 */
import { after } from 'next/server';
import { notifyNewLead } from '../leadNotify';
import { auditProbeCount, runAudit } from '../audit';
import { parseAuditInput } from '../auditSite';
import { auditStore, withStale, type AuditJob } from '../auditStore';
import { config } from '../config';
import { activeEngines, engineSignature } from '../engines';
import { apiError, clientIP, clip, json, readJSON, route, str, userAgent } from '../http';
import { currentUser, randomHex } from '../auth';
import { hit, limits } from '../ratelimit';
import { db, exec, queryOne } from '../db';
import { parseContact } from '../../lib/contact';
import { AUDIT_LIMITS, findAuditBlock, recentSubmissions, recordSubmission } from '../auditGuards';
import { ANALYTICS_SITE_KEY } from '../../lib/site';

const AUDIT_ID_RE = /^[0-9a-f]{32}$/;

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
  if (!db()) return apiError(503, 'db_unavailable', '测评服务暂未开放，请稍后再试，或直接预约诊断会');
  // 登录的客户不受每小时次数、当日名额与 24 小时复用的限制，每次都重新测评
  const unlimited = (await currentUser(req)) !== null;
  const ip = clientIP(req);
  const { domain, brand } = input;
  const domainKey = domain ? domain.replace(/^www\./, '') : '';
  if (!unlimited) {
    if (!(await limits.audit(ip))) return apiError(429, 'rate_limited', '测评次数过多，请一小时后再试');
    // 防滥用：管理员限制名单 + 同一手机号/IP 的 24 小时提交上限（同行反复测无关网站时会被挡住）
    if (await findAuditBlock(contact.phone, ip, domainKey)) {
      return apiError(403, 'blocked', '当前无法提供免费测评，请预约诊断会沟通');
    }
    if ((await recentSubmissions('phone', contact.phone)) >= AUDIT_LIMITS.phonePerDay) {
      return apiError(429, 'phone_limit', `该手机号 24 小时内最多提交 ${AUDIT_LIMITS.phonePerDay} 次测评`);
    }
    if ((await recentSubmissions('ip', ip)) >= AUDIT_LIMITS.ipPerDay) {
      return apiError(429, 'ip_limit', '当前网络的测评次数已达上限，请明天再试，或预约诊断会');
    }
  }
  // 记录每一次提交（包括复用缓存报告的提交），用于限额与后台排查滥用
  await recordSubmission(contact.phone, ip, domain || brand);
  // 联系方式每次提交都入库，包括复用已有报告的提交
  await exec('INSERT INTO audit_contacts (target, contact_name, contact_phone) VALUES ($1, $2, $3)', [
    domain || brand,
    contact.name,
    contact.phone,
  ]);
  // 同时进入官网的线索管理。官网站点未登记时不写入（测评照常进行）
  const official = await queryOne(`SELECT id FROM sites WHERE site_key = $1`, [ANALYTICS_SITE_KEY]);
  let leadId: number | null = null;
  if (official) {
    // 同一手机号 24 小时内测同一个目标（www 与不带 www 视为同一目标）时复用已有线索，
    // 避免一次提交产生一条新线索（包括命中 24 小时缓存、直接返回报告的情况）。
    const auditMessage = clip(`AI 可见性测评：${domainKey || brand}`, 2000);
    const existing = await queryOne<{ id: number }>(
      `SELECT id FROM leads WHERE site_id = $1 AND phone = $2 AND message = $3 AND created_at > now() - interval '24 hours' ORDER BY id DESC LIMIT 1`,
      [official.id, contact.phone, auditMessage],
    );
    if (existing) {
      leadId = existing.id;
    } else {
      const lead = await queryOne(
        `INSERT INTO leads (site_id, name, phone, message, source_page, ip, user_agent)
         VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
        [official.id, contact.name, contact.phone, auditMessage, sourcePageOf(req), ip, clip(userAgent(req), 255)],
      );
      leadId = lead?.id ?? null;
      // 给官网所属公司的联系人发新线索短信（响应之后执行）；复用线索时不重复发
      if (lead) after(() => notifyNewLead(lead.id));
    }
  }
  // 线索关联到本次提交对应的测评任务，客户后台的线索详情据此展示报告
  const link = async (auditId: string) => {
    if (leadId) await exec(`UPDATE leads SET audit_id = $2 WHERE id = $1`, [leadId, auditId]);
  };

  const key = domain ? domain.replace(/^www\./, '') : 'brand:' + brand.toLowerCase();
  const engines = activeEngines();
  const store = auditStore();

  // 24 小时内测过的目标直接读库返回（登录的客户跳过，每次都重新测）
  const cached = unlimited ? null : await store.findCached(key, engineSignature(engines));
  if (cached) {
    await link(cached);
    return json({ id: cached, cached: true });
  }

  // 同一目标正在测评时，合并到同一个任务；否则按本次要发出的探测数占用当日（UTC）额度后创建
  const id = randomHex(16);
  const res = await store.create(id, key);
  await link(res.id);
  if (!res.created) return json({ id: res.id }, 202);
  if (!unlimited && engines.length > 0) {
    const day = new Date().toISOString().slice(0, 10);
    if ((await hit(`audit_budget:${day}`, 86_400, auditProbeCount(engines.length))) > config().auditDailyLimit) {
      await store.fail(id, '今日免费测评名额已用完');
      return apiError(429, 'budget_exhausted', '今日免费测评名额已用完，请明天再试，或预约诊断会');
    }
  }

  // 响应先返回，测评在同一次函数调用里继续执行（Vercel 上由 waitUntil 托管，受 maxDuration 限制）
  after(() => runAudit(id, domain, brand, engines));
  return json({ id }, 202);
});

export const getAudit = route(async (_req, ctx) => {
  const { id } = await ctx.params;
  if (!AUDIT_ID_RE.test(id ?? '')) return apiError(404, 'not_found', '测评不存在或已过期');
  const found = await auditStore().get(id);
  if (!found) return apiError(404, 'not_found', '测评不存在或已过期');
  return json(jobJSON(withStale(found)));
});
