/** /api/health：运行状态（不含敏感信息），部署后用于确认 key 与数据库是否生效 */
import { db, dbStatus } from '../db';
import { activeEngines } from '../engines';
import { gemini } from '../gemini';
import { textModel } from '../llm';
import { json, route } from '../http';
import { smsConfigured } from '../sms';
import { config } from '../config';

export const health = route(async () => {
  const { status, issue } = await dbStatus();
  return json({
    status: 'ok',
    hasGeminiKey: gemini() !== null,
    // 文本模型（品牌识别、出题、事实抽取、AI 顾问）：OpenRouter 上的 Claude，未配置时为 Gemini
    textModel: textModel()?.id ?? null,
    auditEngines: activeEngines().map((e) => e.id),
    // Gemini 探测当前走哪条通道：直连 Google Gemini API / 经 OpenRouter / 未启用
    geminiProbeVia: !config().auditGeminiVia || config().auditGeminiVia === 'auto'
      ? gemini() !== null ? 'direct' : config().openrouterKey ? 'openrouter' : 'none'
      : config().auditGeminiVia === 'direct' ? 'direct' : config().openrouterKey ? 'openrouter' : 'none',
    hasDatabase: db() !== null,
    dbStatus: status,
    dbIssue: issue,
    // 是否读到了 VERCEL_API_TOKEN（数据概览读取 Vercel Web Analytics 用；只返回是否配置，不含令牌）
    hasVercelToken: !!config().vercelToken,
    // 新线索短信（阿里云）的 AccessKey、签名、模板是否配齐
    hasSms: smsConfigured(),
    // 是否单独配置了「线索分配」短信模板（不配置则复用新线索模板）
    hasSmsAssignTemplate: !!(config().smsTemplateLead && config().smsTemplateAssign),
    timestamp: new Date().toISOString(),
  });
});

/** 未定义的 /api/* 路径统一返回 JSON 404 */
export const notFound = async () => json({ error: '接口不存在', code: 'not_found' }, 404);
