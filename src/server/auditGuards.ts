/**
 * 免费测评的防滥用：提交记录（按手机号/IP 限额）与限制名单（管理员封禁手机号、IP、域名）。
 * 所有状态都写在数据库里（Serverless 实例之间不共享内存），接口见 `/api/admin/audits/blocks`。
 */
import { exec, query, queryOne } from './db';

export type BlockKind = 'phone' | 'ip' | 'domain';

export const BLOCK_KINDS: BlockKind[] = ['phone', 'ip', 'domain'];

const BLOCK_LABEL: Record<BlockKind, string> = { phone: '手机号', ip: 'IP', domain: '域名' };
export const blockKindLabel = (k: BlockKind) => BLOCK_LABEL[k];

/** 每 24 小时的提交上限（未登录的访客）。登录客户不受限制。 */
export const AUDIT_LIMITS = { phonePerDay: 2, ipPerDay: 5 };

export function normalizeBlockValue(kind: BlockKind, raw: string): string {
  const s = raw.trim().slice(0, 200);
  if (kind === 'phone') return s.replace(/[^\d]/g, '').slice(0, 11);
  if (kind === 'domain') return s.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
  return s;
}

export async function findAuditBlock(phone: string, ip: string, domain: string): Promise<{ kind: BlockKind; value: string } | null> {
  const row = await queryOne<{ kind: BlockKind; value: string }>(
    `SELECT kind, value FROM audit_blocks
      WHERE (kind = 'phone' AND value = $1)
         OR (kind = 'ip' AND value = $2)
         OR (kind = 'domain' AND value = $3 AND $3 <> '')
      LIMIT 1`,
    [phone, ip, domain],
  );
  return row ?? null;
}

/** 当前窗口内该手机号/IP 的提交次数（含复用缓存报告的提交） */
export async function recentSubmissions(kind: 'phone' | 'ip', value: string, hours = 24): Promise<number> {
  const col = kind === 'phone' ? 'phone' : 'ip';
  const row = await queryOne<{ n: number }>(
    `SELECT count(*)::int AS n FROM audit_submissions WHERE ${col} = $1 AND created_at > now() - make_interval(hours => $2)`,
    [value, hours],
  );
  return row?.n ?? 0;
}

export async function recordSubmission(phone: string, ip: string, target: string): Promise<void> {
  await exec('INSERT INTO audit_submissions (phone, ip, target) VALUES ($1, $2, $3)', [phone, ip, target]);
}

export async function listAuditBlocks(limit = 200) {
  return query(
    `SELECT id, kind, value, reason, created_at AS "createdAt" FROM audit_blocks ORDER BY created_at DESC LIMIT ${Number(limit) || 200}`,
  );
}

export async function addAuditBlock(kind: BlockKind, value: string, reason: string) {
  const row = await queryOne(
    `INSERT INTO audit_blocks (kind, value, reason) VALUES ($1, $2, $3)
     ON CONFLICT (kind, value) DO UPDATE SET reason = EXCLUDED.reason
     RETURNING id, kind, value, reason, created_at AS "createdAt"`,
    [kind, value, reason.slice(0, 300)],
  );
  return row;
}

export async function removeAuditBlock(id: number): Promise<boolean> {
  const rows = await query('DELETE FROM audit_blocks WHERE id = $1 RETURNING id', [id]);
  return rows.length > 0;
}

/** 最近 7 天提交最频繁的手机号/IP，供管理员发现滥用（默认 50 行） */
export async function recentAuditSubmissions(limit = 50) {
  return query(
    `SELECT phone, ip, count(*)::int AS n, max(created_at) AS "lastAt"
       FROM audit_submissions
      WHERE created_at > now() - interval '7 days'
      GROUP BY phone, ip
      ORDER BY n DESC, "lastAt" DESC
      LIMIT ${Number(limit) || 50}`,
  );
}
