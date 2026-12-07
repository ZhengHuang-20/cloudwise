/**
 * 服务端配置：全部来自环境变量（Vercel 项目的 Environment Variables，本地用 .env.local）。
 * 缺省值保证「不配 key、不配数据库」也能运行：AI 接口走确定性 fallback，账号/后台接口返回 503。
 */
import { SHOW_FDE } from '../lib/features';

const env = (key: string, def = '') => {
  const v = process.env[key];
  return v && v.trim() !== '' ? v.trim() : def;
};

/** 与 env 不同：显式设为空字符串时返回空（用于关闭某个可选参数） */
const envAllowEmpty = (key: string, def: string) => {
  const v = process.env[key];
  return v === undefined ? def : v.trim();
};

const envInt = (key: string, def: number) => {
  const n = Number.parseInt(process.env[key] ?? '', 10);
  return Number.isFinite(n) && n >= 0 ? n : def;
};

/** 第一个名字匹配 re 且有值的环境变量 */
function envMatching(re: RegExp): string {
  for (const [k, v] of Object.entries(process.env)) {
    if (re.test(k) && v && v.trim()) return v.trim();
  }
  return '';
}

/**
 * Neon 连接串。Vercel × Neon 集成默认注入 DATABASE_URL / DATABASE_URL_UNPOOLED（同时还有 POSTGRES_URL 等），
 * 连接时若设置了变量前缀，名字会变成 <前缀>_DATABASE_URL，这里一并识别。
 * pooled 用于运行时；direct（unpooled）用于迁移，没有时退回 pooled。
 */
export function databaseUrls(): { pooled: string; direct: string } {
  const pooled =
    env('DATABASE_URL') || env('POSTGRES_URL') || envMatching(/^[A-Z0-9_]+_(DATABASE_URL|POSTGRES_URL)$/);
  const direct =
    env('DATABASE_URL_UNPOOLED') ||
    env('POSTGRES_URL_NON_POOLING') ||
    envMatching(/^[A-Z0-9_]+_(DATABASE_URL_UNPOOLED|POSTGRES_URL_NON_POOLING)$/) ||
    pooled;
  return { pooled, direct };
}

function geminiKey() {
  const key = env('GEMINI_API_KEY');
  return key === 'MY_GEMINI_API_KEY' ? '' : key;
}

/** SHOW_FDE 环境变量优先，否则用前端 src/lib/features.ts 的开关（单一事实来源） */
function showFDE() {
  const v = env('SHOW_FDE');
  if (v) return v === 'true' || v === '1';
  return SHOW_FDE;
}

export interface Config {
  geminiKey: string;
  geminiModel: string;
  /** 文本模型（品牌识别、出题、事实抽取、AI 顾问）在 OpenRouter 上的模型名；配了 OPENROUTER_API_KEY 时使用 */
  openrouterTextModel: string;
  /** 运行时连接串（Neon 的 pooled 地址）；为空表示未配置数据库 */
  databaseUrl: string;
  cookieSecure: boolean;
  showFDE: boolean;
  /** AI 可见性测评每日真实探测次数上限（控制模型费用） */
  /** 每日（UTC）测评探测次数上限，按「平台 × 问题 × 采样」计，不是按测评次数计 */
  auditDailyLimit: number;
  /** 每个问题问几次 */
  auditSamples: number;
  /** Gemini 探测走哪条通道：auto（有 Gemini key 就直连，否则 OpenRouter）/ direct / openrouter */
  auditGeminiVia: string;
  /** 只启用部分探测平台（如 openai,perplexity），留空表示全部启用 */
  auditEngines: string[];
  /** Vercel 访问令牌（只在服务端读取，用于查询 Web Analytics）；为空时不显示 Vercel 数据 */
  vercelToken: string;
  /** Vercel Web Analytics 能查询的天数（Hobby 1 个月，Pro 12 个月，Web Analytics Plus / Enterprise 24 个月）；超出的时间段不向 Vercel 查询 */
  vercelWindowDays: number;

  openaiKey: string;
  openaiModel: string;
  openaiEffort: string;
  openaiBase: string;
  perplexityKey: string;
  perplexityModel: string;
  perplexityBase: string;

  openrouterKey: string;
  openrouterBase: string;
  openrouterChatGPT: string;
  openrouterPerplexity: string;
  openrouterGemini: string;
  openrouterEffort: string;

  /** 阿里云短信（新线索提醒）。实例角色或静态 AK + 签名 + 模板，配齐才会发送 */
  aliyunAccessKeyId: string;
  aliyunAccessKeySecret: string;
  /** ECS 实例绑定的 RAM 角色名：优先走元数据服务取 STS 临时凭证，不落长期 AK */
  aliyunSmsRole: string;
  /** 短信 RPC 的 RegionId，默认取本机元数据里的地域 */
  aliyunRegionId: string;
  smsSignName: string;
  smsTemplateLead: string;
  /** 可选：线索分配短信专用模板（含 ${sitename} ${customer} ${target} 三个变量）；未配置时复用新线索模板 */
  smsTemplateAssign: string;
  smsEndpoint: string;
  /** 每个号码每天（北京时间）最多收到几条新线索短信，超出的只记日志不发送 */
  smsDailyLimit: number;

  /** Vercel Cron 的密钥：Vercel 调用定时任务时带 Authorization: Bearer <CRON_SECRET>；为空时定时接口拒绝执行 */
  cronSecret: string;
  /** 定期自测的目标（域名或品牌名，逗号分隔）。官网自己的域名总会被测，这里填额外的目标，如案例客户的官网 */
  monitorTargets: string[];
  /** 同一目标两次自测的最短间隔（天） */
  monitorIntervalDays: number;
}

let cached: Config | null = null;

export function config(): Config {
  if (cached) return cached;
  cached = {
    geminiKey: geminiKey(),
    geminiModel: env('GEMINI_MODEL', 'gemini-3.1-flash-lite'),
    openrouterTextModel: env('OPENROUTER_TEXT_MODEL', 'anthropic/claude-haiku-5.5'),
    databaseUrl: databaseUrls().pooled,
    cookieSecure: env('COOKIE_SECURE') === 'true',
    showFDE: showFDE(),
    auditDailyLimit: envInt('GEMINI_AUDIT_DAILY_LIMIT', 24),
    auditSamples: envInt('AUDIT_SAMPLES', 1),
    auditGeminiVia: env('AUDIT_GEMINI_VIA', 'auto').toLowerCase(),
    auditEngines: env('AUDIT_ENGINES')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => ['openai', 'perplexity', 'gemini'].includes(s)),
    vercelToken: env('VERCEL_API_TOKEN'),
    vercelWindowDays: envInt('VERCEL_ANALYTICS_DAYS', 30),

    openaiKey: env('OPENAI_API_KEY'),
    openaiModel: env('OPENAI_MODEL', 'gpt-6-luna'),
    openaiEffort: envAllowEmpty('OPENAI_REASONING_EFFORT', 'low'),
    openaiBase: env('OPENAI_BASE_URL', 'https://api.openai.com'),
    perplexityKey: env('PERPLEXITY_API_KEY'),
    perplexityModel: env('PERPLEXITY_MODEL', 'sonar'),
    perplexityBase: env('PERPLEXITY_BASE_URL', 'https://api.perplexity.ai'),

    openrouterKey: env('OPENROUTER_API_KEY'),
    openrouterBase: env('OPENROUTER_BASE_URL', 'https://openrouter.ai/api/v1'),
    openrouterChatGPT: env('OPENROUTER_CHATGPT_MODEL', 'openai/gpt-6-luna'),
    openrouterPerplexity: env('OPENROUTER_PERPLEXITY_MODEL', 'perplexity/sonar'),
    openrouterGemini: env('OPENROUTER_GEMINI_MODEL', 'google/gemini-3.1-flash-lite'),
    openrouterEffort: envAllowEmpty('OPENROUTER_REASONING_EFFORT', 'low'),

    aliyunAccessKeyId: env('ALIYUN_ACCESS_KEY_ID'),
    aliyunAccessKeySecret: env('ALIYUN_ACCESS_KEY_SECRET'),
    aliyunSmsRole: env('ALIYUN_SMS_ROLE'),
    aliyunRegionId: env('ALIYUN_REGION_ID', 'cn-hangzhou'),
    smsSignName: env('ALIYUN_SMS_SIGN_NAME'),
    smsTemplateLead: env('ALIYUN_SMS_TEMPLATE_LEAD'),
    smsTemplateAssign: env('ALIYUN_SMS_TEMPLATE_ASSIGN'),
    smsEndpoint: env('ALIYUN_SMS_ENDPOINT', 'dysmsapi.aliyuncs.com'),
    smsDailyLimit: envInt('SMS_DAILY_LIMIT', 30),

    cronSecret: env('CRON_SECRET'),
    monitorTargets: env('MONITOR_TARGETS')
      .split(/[,，\n]/)
      .map((s) => s.trim())
      .filter(Boolean),
    monitorIntervalDays: envInt('MONITOR_INTERVAL_DAYS', 7),
  };
  return cached;
}
