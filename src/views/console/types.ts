export interface Site {
  id: number;
  orgId: number;
  name: string;
  domain: string;
  hosting: string;
  siteKey: string;
  createdAt: string;
  /** 仅管理接口 /api/admin/sites 返回：已授权的客户账号 */
  memberIds?: number[];
  /** 仅管理接口返回：关联的 Vercel 团队 / 项目 ID（留空表示未关联） */
  vercelTeamId?: string;
  vercelProjectId?: string;
  /** 仅管理接口返回：表单字段映射「字段名 → name|phone|email|company|message|ignore|extra」 */
  fieldMap?: Record<string, string>;
}

export interface Org {
  id: number;
  name: string;
  createdAt: string;
  /** 企业联系人数，以及其中打开了新线索短信的人数 */
  contacts: number;
  notifyContacts: number;
}

export interface OrgContact {
  id: number;
  orgId: number;
  name: string;
  title: string;
  phone: string;
  notifyLeads: boolean;
  createdAt: string;
}

export interface SmsLog {
  id: number;
  contactName: string;
  phone: string;
  kind: 'lead' | 'test';
  status: 'sent' | 'failed' | 'skipped';
  error: string;
  leadName: string;
  createdAt: string;
}

export interface AdminUser {
  id: number;
  email: string;
  role: 'admin' | 'customer';
  displayName: string;
  orgId?: number;
  mustChangePassword: boolean;
  disabled: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export interface Lead {
  id: number;
  name: string;
  phone: string;
  email: string;
  company: string;
  message: string;
  sourcePage: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed' | 'invalid';
  note: string;
  createdAt: string;
  /** 来源归因（提交时快照）：渠道、来源名、UTM 活动、落地页、国家代码；升级前的线索为空 */
  channel: string;
  source: string;
  utmCampaign: string;
  landingPath: string;
  country: string;
  /** 表单里除标准字段之外的填写内容（字段名 → 值） */
  extra: Record<string, string>;
  /** 这条线索来自 AI 可见性测评，可以查看对应报告 */
  hasAudit: boolean;
  /** 这条线索提交了测评申请（报告可能还没生成） */
  hasAuditRequest: boolean;
  /** 已分配的销售代表（姓名/手机号），未分配为空 */
  assigneeName: string;
  assigneePhone: string;
  assignedAt: string | null;
}

export const LEAD_STATUS: Record<Lead['status'], string> = {
  new: '新线索',
  contacted: '已联系',
  qualified: '有意向',
  closed: '已成交',
  invalid: '无效',
};

/** 线索状态的提示色（antd Badge status），状态始终同时显示文字 */
export const LEAD_BADGE: Record<Lead['status'], 'processing' | 'warning' | 'success' | 'default' | 'error'> = {
  new: 'processing',
  contacted: 'warning',
  qualified: 'success',
  closed: 'success',
  invalid: 'default',
};

export const LEAD_STATUSES = Object.keys(LEAD_STATUS) as Lead['status'][];

export const HOSTING: Record<string, string> = {
  script: '嵌入脚本',
  vercel: '我方托管（Vercel）',
  self_hosted: '客户自有服务器',
};
