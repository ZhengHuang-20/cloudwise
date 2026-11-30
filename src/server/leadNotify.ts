/**
 * 新线索短信提醒：线索入库后（公开线索接口与测评提交），给站点所属公司里打开了「新线索短信」的联系人各发一条。
 * 由调用方用 next/server 的 after() 在响应之后执行，不拖慢提交；每次发送（含失败与跳过）都写入 sms_logs。
 */
import { clip } from './http';
import { config } from './config';
import { exec, query, queryOne } from './db';
import { sendSms, smsConfigured, type SmsResult } from './sms';

interface Recipient {
  id: number;
  org_id: number;
  phone: string;
}

/**
 * 模板变量：${sitename} 站点名、${customer} 称呼，属性都选「其他」，单个不超过 35 个字符。
 * 变量名不能用 email、mobile、nick、id、site（阿里云保留）。
 * 不把线索的手机号放进短信：变量属性为「电话号码」时阿里云要求逐个报备号码（引流信息），
 * 而线索号码每条都不同，无法报备；联系方式请到后台「线索管理」查看。
 */
export function leadSmsParams(site: string, name: string) {
  return {
    sitename: clip(site, 20) || '官网',
    customer: smsPersonName(name),
  };
}

/**
 * ${customer} 在阿里云模板里的变量属性是「个人姓名」，服务商会校验内容是否符合姓名格式：
 * 英文名、带数字或特殊字符、只有称谓等都会返回 isv.TEMPLATE_PARAMS_ILLEGAL。
 * 这里只保留能确定是姓名的值（中文姓名，或「中文名 + 先生/女士/总/经理/总监」），
 * 其余统一换成「客户」——短信内容仍然是「x 收到新线索：客户请尽快跟进」，不会少发。
 */
function smsPersonName(name: string): string {
  const s = String(name ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, 20);
  if (/^[\u4e00-\u9fa5·]{2,10}$/.test(s)) return s;
  if (/^[\u4e00-\u9fa5]{1,4}(先生|女士|小姐|总|经理|总监)$/.test(s)) return s;
  return '客户';
}

async function log(r: Recipient, kind: 'lead' | 'test', leadId: number | null, res: SmsResult | { skipped: string }) {
  const status = 'skipped' in res ? 'skipped' : res.ok ? 'sent' : 'failed';
  await exec(
    `INSERT INTO sms_logs (org_id, contact_id, lead_id, phone, kind, status, biz_id, error) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      r.org_id,
      r.id,
      leadId,
      r.phone,
      kind,
      status,
      'skipped' in res ? '' : res.ok ? res.bizId : '',
      'skipped' in res ? res.skipped : res.ok ? '' : res.error,
    ],
  );
}

/** 该号码今天（北京时间）已经成功发出的新线索短信条数 */
async function sentToday(phone: string): Promise<number> {
  const row = await queryOne<{ n: number }>(
    `SELECT COUNT(*) AS n FROM sms_logs
     WHERE phone = $1 AND kind = 'lead' AND status = 'sent'
       AND created_at >= (date_trunc('day', now() AT TIME ZONE 'Asia/Shanghai') AT TIME ZONE 'Asia/Shanghai')`,
    [phone],
  );
  return row?.n ?? 0;
}

/** 给线索所在站点的公司联系人发提醒。不抛异常（在 after() 里执行，失败只记日志）。 */
export async function notifyNewLead(leadId: number): Promise<void> {
  try {
    const lead = await queryOne(
      `SELECT l.name, s.name AS site_name, s.org_id
       FROM leads l JOIN sites s ON s.id = l.site_id WHERE l.id = $1`,
      [leadId],
    );
    if (!lead) return;
    const recipients = await query<Recipient>(
      `SELECT id, org_id, phone FROM org_contacts WHERE org_id = $1 AND notify_leads ORDER BY id`,
      [lead.org_id],
    );
    if (recipients.length === 0) return;
    const params = leadSmsParams(lead.site_name, lead.name);
    const limit = config().smsDailyLimit;
    await Promise.all(
      recipients.map(async (r) => {
        if (!smsConfigured()) return log(r, 'lead', leadId, { skipped: '短信服务未配置（ALIYUN_* 环境变量）' });
        if ((await sentToday(r.phone)) >= limit) {
          return log(r, 'lead', leadId, { skipped: `该号码今天已收到 ${limit} 条，超出每日上限（SMS_DAILY_LIMIT）` });
        }
        return log(r, 'lead', leadId, await sendSms(r.phone, params));
      }),
    );
  } catch (err) {
    console.error(`新线索短信提醒失败（lead ${leadId}）:`, err);
  }
}

/** 管理员手动给某个联系人发一条测试短信（同一个模板，内容为示例），返回发送结果 */
export async function sendTestSms(r: Recipient, siteName: string): Promise<SmsResult> {
  const res = await sendSms(r.phone, leadSmsParams(siteName, '测试线索'));
  await log(r, 'test', null, res);
  return res;
}

/**
 * 管理员把线索分配给某个销售代表后，把该线索提醒短信发到代表手机。
 * 复用新线索模板（${sitename} 站点名、${customer} 线索称呼）；发送结果同样写入 sms_logs（kind = 'lead'）。
 * 说明：短信模板只有两个变量，短信里不放线索手机号与留言，联系方式请到后台查看。
 */
export async function sendLeadSmsTo(leadId: number, phone: string): Promise<{ ok: boolean; error: string }> {
  const lead = await queryOne<{ name: string; site_name: string; org_id: number; message: string }>(
    `SELECT l.name, l.message, s.name AS site_name, s.org_id FROM leads l JOIN sites s ON s.id = l.site_id WHERE l.id = $1`,
    [leadId],
  );
  if (!lead) return { ok: false, error: '线索不存在' };
  const logRow = async (status: 'sent' | 'failed' | 'skipped', bizId: string, error: string) =>
    exec(
      `INSERT INTO sms_logs (org_id, contact_id, lead_id, phone, kind, status, biz_id, error) VALUES ($1, NULL, $2, $3, 'lead', $4, $5, $6)`,
      [lead.org_id, leadId, phone, status, bizId, error.slice(0, 255)],
    );
  if (!smsConfigured()) {
    await logRow('skipped', '', '短信服务未配置（ALIYUN_* 环境变量）');
    return { ok: false, error: '短信服务未配置，请先配置阿里云短信' };
  }
  const limit = config().smsDailyLimit;
  if ((await sentToday(phone)) >= limit) {
    await logRow('skipped', '', `该号码今天已收到 ${limit} 条，超出每日上限（SMS_DAILY_LIMIT）`);
    return { ok: false, error: `该销售代表今天已收到 ${limit} 条短信，超出每日上限` };
  }
  // 配置了专用模板时多带一个 ${target}（线索关注的目标，如官网域名/品牌）；
  // 没配置就复用新线索模板（只有 ${sitename} ${customer} 两个变量）。
  const assignTemplate = config().smsTemplateAssign;
  const params = assignTemplate
    ? { ...leadSmsParams(lead.site_name, lead.name), target: clip(String(lead.message || '').replace(/^AI 可见性测评：/, ''), 20) || lead.site_name }
    : leadSmsParams(lead.site_name, lead.name);
  const res = await sendSms(phone, params, assignTemplate || undefined);
  if (res.ok) await logRow('sent', res.bizId, '');
  else await logRow('failed', '', res.error);
  return { ok: res.ok, error: res.ok ? '' : res.error };
}
