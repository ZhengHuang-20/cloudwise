/**
 * 测评申请表单里「关注哪些 AI 平台」的选项。只列测评实际会测的平台（与 src/server/engines.ts 一致），
 * 前端表单与服务端 /api/public/audits 共用。选填，只给顾问参考，不改变测评方法与平台范围。
 */
export const AUDIT_PLATFORMS = ['ChatGPT', 'Gemini', 'Perplexity'] as const;

export type AuditPlatform = (typeof AUDIT_PLATFORMS)[number];

/** 只保留名单内的平台，去重并按固定顺序返回；不是数组时返回空 */
export const parseAuditPlatforms = (raw: unknown): AuditPlatform[] =>
  Array.isArray(raw) ? AUDIT_PLATFORMS.filter((p) => raw.includes(p)) : [];
